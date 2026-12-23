import { metric } from '@vercel/functions';
import { getSql } from '../../lib/db.js';
import { requireSession, loadFullState, jsonResponse } from '../../lib/auth.js';
import { CATALOG_BY_ID } from '../../lib/catalog.js';

const EVOLUTION_STAT_THRESHOLD = 42; // Sum of Swim+Fly+Run+Power+Stamina to trigger Cocoon Evolution

export async function POST(request) {
    const startedAt = performance.now();
    let action = 'unknown';
    try {
        const user = await requireSession(request);
        if (!user) {
            return jsonResponse({ error: 'Unauthorized session' }, 401);
        }

        const body = await request.json().catch(() => ({}));
        action = typeof body.action === 'string' ? body.action : '';
        const chaoId = typeof body.chaoId === 'string' ? body.chaoId : '';

        if (!/^chao_[a-f0-9]{16}$/.test(chaoId)) {
            return jsonResponse({ error: 'Invalid Chao ID' }, 400);
        }

        const sql = getSql();
        const rows = await sql`
            SELECT id, name, variant, stage, alignment, swim, fly, run, power, stamina, happiness, hunger, hat
            FROM chao
            WHERE id = ${chaoId} AND user_id = ${user.id}
            LIMIT 1
        `;
        if (rows.length === 0) {
            return jsonResponse({ error: 'Chao not found' }, 404);
        }
        const c = rows[0];
        let evolved = false;
        let message = '';

        if (action === 'hatch') {
            if (c.stage !== 'egg') {
                return jsonResponse({ error: 'This Chao has already hatched!' }, 400);
            }
            await sql`
                UPDATE chao
                SET stage = 'child', happiness = GREATEST(happiness, 65), updated_at = NOW()
                WHERE id = ${chaoId} AND user_id = ${user.id}
            `;
            message = `${c.name} hatched!`;
        } else if (action === 'pet') {
            if (c.stage === 'egg') {
                // Petting an egg hatches it!
                await sql`
                    UPDATE chao
                    SET stage = 'child', happiness = LEAST(100, happiness + 10), updated_at = NOW()
                    WHERE id = ${chaoId} AND user_id = ${user.id}
                `;
                message = `${c.name} hatched from your petting!`;
            } else {
                // Classic Sonic (Hero) petting boosts happiness & nudges slightly toward Hero!
                await sql`
                    UPDATE chao
                    SET happiness = LEAST(100, happiness + 8),
                        alignment = LEAST(100, alignment + 3),
                        updated_at = NOW()
                    WHERE id = ${chaoId} AND user_id = ${user.id}
                `;
                message = `${c.name} loves being petted!`;
            }
        } else if (action === 'feed') {
            if (c.stage === 'egg') {
                return jsonResponse({ error: 'Hatch this egg before feeding it!' }, 400);
            }
            const itemId = typeof body.itemId === 'string' ? body.itemId : '';
            const item = CATALOG_BY_ID[itemId];
            if (!item || item.category !== 'fruit') {
                return jsonResponse({ error: 'Invalid food item' }, 400);
            }

            // Atomically consume 1 from user_inventory
            const consumed = await sql`
                UPDATE user_inventory
                SET quantity = quantity - 1
                WHERE user_id = ${user.id} AND item_id = ${itemId} AND quantity >= 1
                RETURNING quantity
            `;
            if (consumed.length === 0) {
                return jsonResponse({ error: `You don't have any ${item.name} left!` }, 409);
            }

            const fx = item.effects || {};
            const nextSwim = Math.min(99, c.swim + (fx.swim || 0));
            const nextFly = Math.min(99, c.fly + (fx.fly || 0));
            const nextRun = Math.min(99, c.run + (fx.run || 0));
            const nextPower = Math.min(99, c.power + (fx.power || 0));
            const nextStamina = Math.min(99, c.stamina + (fx.stamina || 0));
            const nextAlign = Math.max(-100, Math.min(100, c.alignment + (fx.alignment || 0)));
            const nextHappy = Math.min(100, c.happiness + (fx.happiness || 0));
            const nextHunger = Math.min(100, c.hunger + (fx.hunger || 0));

            const totalStats = nextSwim + nextFly + nextRun + nextPower + nextStamina;
            let nextStage = c.stage;
            if (c.stage === 'child' && totalStats >= EVOLUTION_STAT_THRESHOLD) {
                nextStage = 'adult';
                evolved = true;
            }

            await sql`
                UPDATE chao
                SET swim = ${nextSwim},
                    fly = ${nextFly},
                    run = ${nextRun},
                    power = ${nextPower},
                    stamina = ${nextStamina},
                    alignment = ${nextAlign},
                    happiness = ${nextHappy},
                    hunger = ${nextHunger},
                    stage = ${nextStage},
                    updated_at = NOW()
                WHERE id = ${chaoId} AND user_id = ${user.id}
            `;
            message = evolved
                ? `${c.name} evolved into an Adult Chao!`
                : `${c.name} munched the ${item.name}!`;
        } else if (action === 'equip_hat') {
            if (c.stage === 'egg') {
                return jsonResponse({ error: 'Hatch this egg before putting on a hat!' }, 400);
            }
            const hatItemId = body.itemId === null ? null : String(body.itemId || '');
            let hatKey = null;
            if (hatItemId) {
                const item = CATALOG_BY_ID[hatItemId];
                if (!item || item.category !== 'hat') {
                    return jsonResponse({ error: 'Invalid hat item' }, 400);
                }
                const owned = await sql`
                    SELECT quantity FROM user_inventory
                    WHERE user_id = ${user.id} AND item_id = ${hatItemId} AND quantity >= 1
                    LIMIT 1
                `;
                if (owned.length === 0) {
                    return jsonResponse({ error: 'You do not own this hat yet!' }, 403);
                }
                hatKey = item.hatKey;
            }
            await sql`
                UPDATE chao SET hat = ${hatKey}, updated_at = NOW()
                WHERE id = ${chaoId} AND user_id = ${user.id}
            `;
            message = hatKey ? `${c.name} put on a new hat!` : `Removed ${c.name}'s hat.`;
        } else if (action === 'rename') {
            const rawName = typeof body.name === 'string' ? body.name.trim() : '';
            const cleanName = rawName.replace(/[^a-zA-Z0-9 _-]/g, '').slice(0, 14).trim();
            if (!cleanName) {
                return jsonResponse({ error: 'Please enter a valid name (1-14 letters/numbers)' }, 400);
            }
            await sql`
                UPDATE chao SET name = ${cleanName}, updated_at = NOW()
                WHERE id = ${chaoId} AND user_id = ${user.id}
            `;
            message = `Renamed to ${cleanName}!`;
        } else {
            return jsonResponse({ error: 'Unsupported Chao action' }, 400);
        }

        const state = await loadFullState(user.id);
        metric('chao.interact', 1, { outcome: 'success', action, evolved: String(evolved) });
        return jsonResponse({ ...state, evolved, message });
    } catch (err) {
        console.error('POST /api/chao/interact error:', err);
        metric('chao.interact', 1, { outcome: 'error', action });
        return jsonResponse({ error: 'Chao interaction failed' }, 500);
    } finally {
        metric('chao.interact_duration_ms', performance.now() - startedAt);
    }
}
