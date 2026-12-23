import crypto from 'node:crypto';
import { getSql, ensureSchema } from './db.js';
import { CATALOG } from './catalog.js';
import { getFrontierStageId } from './stages.js';

const COOKIE_NAME = 's2da_session';

function getSigningSecret() {
    if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
    const fallback = process.env.DATABASE_URL || process.env.POSTGRES_URL || 'local-dev-secret';
    return crypto.createHash('sha256').update(`s2da:${fallback}`).digest('hex');
}

function signUserId(userId) {
    const mac = crypto
        .createHmac('sha256', getSigningSecret())
        .update(userId)
        .digest('base64url');
    return `${userId}.${mac}`;
}

function verifyToken(token) {
    if (!token || typeof token !== 'string') return null;
    const dot = token.lastIndexOf('.');
    if (dot <= 0) return null;
    const userId = token.slice(0, dot);
    const sig = token.slice(dot + 1);
    if (!/^usr_[a-f0-9]{20}$/.test(userId)) return null;
    const expected = crypto
        .createHmac('sha256', getSigningSecret())
        .update(userId)
        .digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    return userId;
}

function parseCookies(header) {
    const out = {};
    if (!header) return out;
    for (const part of header.split(';')) {
        const eq = part.indexOf('=');
        if (eq > 0) {
            const k = part.slice(0, eq).trim();
            const v = part.slice(eq + 1).trim();
            out[k] = decodeURIComponent(v);
        }
    }
    return out;
}

export function makeSessionCookie(userId, request) {
    const token = signUserId(userId);
    const isHttps =
        request?.headers?.get?.('x-forwarded-proto') === 'https' ||
        (request?.url || '').startsWith('https://') ||
        Boolean(process.env.VERCEL);
    const parts = [
        `${COOKIE_NAME}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Lax',
        'Max-Age=31536000'
    ];
    if (isHttps) parts.push('Secure');
    return parts.join('; ');
}

function generatePlayerTag() {
    const hex = crypto.randomBytes(4).toString('hex').toUpperCase();
    return `SONIC-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}

const STARTER_NAMES = ['Cheese', 'Chocola', 'Mochi', 'Pip', 'Lulu', 'Kiki', 'Pebble', 'Bubu'];

export function randomChaoName() {
    return STARTER_NAMES[crypto.randomInt(STARTER_NAMES.length)];
}

export async function getOrCreateSession(request) {
    await ensureSchema();
    const sql = getSql();
    const cookies = parseCookies(request.headers.get('cookie'));
    const existingId = verifyToken(cookies[COOKIE_NAME]);

    if (existingId) {
        const rows = await sql`SELECT id, player_tag, rings, total_rings_earned, best_score, runs_completed, created_at FROM users WHERE id = ${existingId} LIMIT 1`;
        if (rows.length > 0) {
            return { user: rows[0], isNew: false, setCookie: null };
        }
    }

    // Automatically create a brand-new server-authoritative player account + 1 starter Chao Egg!
    const userId = `usr_${crypto.randomBytes(10).toString('hex')}`;
    const playerTag = generatePlayerTag();

    const created = await sql`
        INSERT INTO users (id, player_tag, rings, total_rings_earned)
        VALUES (${userId}, ${playerTag}, 20, 20)
        RETURNING id, player_tag, rings, total_rings_earned, best_score, runs_completed, created_at
    `;

    // Give every new player 1 starter Neutral Chao Egg & 2 free Garden Fruits (classic SA1/SA2B!)
    const eggId = `chao_${crypto.randomBytes(8).toString('hex')}`;
    await sql`
        INSERT INTO chao (id, user_id, name, variant, stage, pos_x)
        VALUES (${eggId}, ${userId}, ${randomChaoName()}, 'normal', 'egg', 260)
    `;
    await sql`
        INSERT INTO user_inventory (user_id, item_id, quantity)
        VALUES (${userId}, 'fruit_garden', 2)
        ON CONFLICT (user_id, item_id) DO UPDATE SET quantity = user_inventory.quantity + 2
    `;

    return {
        user: created[0],
        isNew: true,
        setCookie: makeSessionCookie(userId, request)
    };
}

export async function requireSession(request) {
    await ensureSchema();
    const sql = getSql();
    const cookies = parseCookies(request.headers.get('cookie'));
    const userId = verifyToken(cookies[COOKIE_NAME]);
    if (!userId) return null;
    const rows = await sql`SELECT id, player_tag, rings, total_rings_earned, best_score, runs_completed, created_at FROM users WHERE id = ${userId} LIMIT 1`;
    return rows[0] || null;
}

export async function loadFullState(userId) {
    const sql = getSql();
    const [users, chaoRows, invRows, toyRows, charProgressRows] = await Promise.all([
        sql`SELECT id, player_tag, rings, total_rings_earned, best_score, runs_completed, created_at FROM users WHERE id = ${userId} LIMIT 1`,
        sql`SELECT id, name, variant, stage, alignment, swim, fly, run, power, stamina, happiness, hunger, hat, pos_x, created_at FROM chao WHERE user_id = ${userId} ORDER BY created_at ASC`,
        sql`SELECT item_id, quantity FROM user_inventory WHERE user_id = ${userId} AND quantity > 0 ORDER BY item_id ASC`,
        sql`SELECT toy_id FROM garden_toys WHERE user_id = ${userId} ORDER BY toy_id ASC`,
        sql`SELECT stage_id, character, cleared, best_time_ms, best_rings, best_score, best_rank, clears_count FROM stage_character_progress WHERE user_id = ${userId}`
    ]);

    const inventory = {};
    for (const row of invRows) {
        inventory[row.item_id] = row.quantity;
    }

    const stageProgress = {};
    const clearedSet = new Set();
    for (const row of charProgressRows) {
        const sid = row.stage_id;
        const ch = row.character === 'tails' ? 'tails' : 'sonic';
        if (!stageProgress[sid]) {
            stageProgress[sid] = {
                stageId: sid,
                cleared: false,
                bestTimeMs: Number(row.best_time_ms),
                bestRings: Number(row.best_rings),
                bestScore: Number(row.best_score),
                bestRank: row.best_rank || 'F',
                byCharacter: { sonic: null, tails: null }
            };
        }
        const entry = {
            character: ch,
            cleared: Boolean(row.cleared),
            bestTimeMs: Number(row.best_time_ms),
            bestRings: Number(row.best_rings),
            bestScore: Number(row.best_score),
            bestRank: row.best_rank || 'F',
            clearsCount: Number(row.clears_count || 1)
        };
        stageProgress[sid].byCharacter[ch] = entry;
        if (entry.cleared) {
            stageProgress[sid].cleared = true;
            clearedSet.add(sid);
        }
        stageProgress[sid].bestTimeMs = Math.min(stageProgress[sid].bestTimeMs, entry.bestTimeMs);
        stageProgress[sid].bestRings = Math.max(stageProgress[sid].bestRings, entry.bestRings);
        stageProgress[sid].bestScore = Math.max(stageProgress[sid].bestScore, entry.bestScore);
    }

    return {
        user: users[0],
        chao: chaoRows,
        inventory,
        toys: toyRows.map(r => r.toy_id),
        stageProgress,
        nextStageId: getFrontierStageId(clearedSet),
        catalog: CATALOG
    };
}

export function jsonResponse(body, status = 200, setCookie = null) {
    const headers = {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
    };
    if (setCookie) headers['Set-Cookie'] = setCookie;
    return new Response(JSON.stringify(body), { status, headers });
}
