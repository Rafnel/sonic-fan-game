import crypto from 'node:crypto';
import { metric } from '@vercel/functions';
import { getSql } from '../../lib/db.js';
import { requireSession, loadFullState, randomChaoName, jsonResponse } from '../../lib/auth.js';
import { CATALOG_BY_ID, MAX_CHAO_PER_GARDEN } from '../../lib/catalog.js';

export async function POST(request) {
    const startedAt = performance.now();
    let itemCategory = 'unknown';
    try {
        const user = await requireSession(request);
        if (!user) {
            return jsonResponse({ error: 'Unauthorized session' }, 401);
        }

        const body = await request.json().catch(() => ({}));
        const itemId = typeof body.itemId === 'string' ? body.itemId : '';
        const item = CATALOG_BY_ID[itemId];
        if (!item) {
            return jsonResponse({ error: 'Unknown Black Market item' }, 400);
        }
        itemCategory = item.category;

        const sql = getSql();

        // Pre-checks before deducting rings
        if (item.category === 'egg') {
            const countRows = await sql`SELECT COUNT(*)::int AS cnt FROM chao WHERE user_id = ${user.id}`;
            if (countRows[0].cnt >= MAX_CHAO_PER_GARDEN) {
                return jsonResponse({ error: `Your Chao Garden is full (max ${MAX_CHAO_PER_GARDEN} Chao)!` }, 409);
            }
        } else if (item.category === 'toy') {
            const existing = await sql`SELECT toy_id FROM garden_toys WHERE user_id = ${user.id} AND toy_id = ${item.toyKey} LIMIT 1`;
            if (existing.length > 0) {
                return jsonResponse({ error: 'You already placed this toy in your Chao Garden!' }, 409);
            }
        }

        // Atomic ring deduction in Postgres (prevents double-spend or negative balance)
        const deducted = await sql`
            UPDATE users
            SET rings = rings - ${item.price}, updated_at = NOW()
            WHERE id = ${user.id} AND rings >= ${item.price}
            RETURNING rings
        `;
        if (deducted.length === 0) {
            metric('chao.purchase', 1, { outcome: 'insufficient_rings', category: itemCategory });
            return jsonResponse({ error: `Not enough rings! Need ${item.price} rings.` }, 402);
        }

        // Fulfill purchase
        let createdChao = null;
        if (item.category === 'egg') {
            const chaoId = `chao_${crypto.randomBytes(8).toString('hex')}`;
            const spawnX = 160 + crypto.randomInt(420);
            const rows = await sql`
                INSERT INTO chao (id, user_id, name, variant, stage, pos_x)
                VALUES (${chaoId}, ${user.id}, ${randomChaoName()}, ${item.variant}, 'egg', ${spawnX})
                RETURNING id, name, variant, stage, pos_x
            `;
            createdChao = rows[0];
        } else if (item.category === 'toy') {
            await sql`
                INSERT INTO garden_toys (user_id, toy_id)
                VALUES (${user.id}, ${item.toyKey})
                ON CONFLICT (user_id, toy_id) DO NOTHING
            `;
        } else {
            // Fruits & Hats go into persistent user inventory
            await sql`
                INSERT INTO user_inventory (user_id, item_id, quantity)
                VALUES (${user.id}, ${item.id}, 1)
                ON CONFLICT (user_id, item_id) DO UPDATE SET quantity = user_inventory.quantity + 1
            `;
        }

        const state = await loadFullState(user.id);
        metric('chao.purchase', 1, { outcome: 'success', category: itemCategory });
        return jsonResponse({ ...state, purchased: item, createdChao });
    } catch (err) {
        console.error('POST /api/chao/buy error:', err);
        metric('chao.purchase', 1, { outcome: 'error', category: itemCategory });
        return jsonResponse({ error: 'Purchase failed' }, 500);
    } finally {
        metric('chao.buy_duration_ms', performance.now() - startedAt);
    }
}
