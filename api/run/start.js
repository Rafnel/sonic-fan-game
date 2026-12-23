import crypto from 'node:crypto';
import { metric } from '@vercel/functions';
import { getSql } from '../../lib/db.js';
import { getOrCreateSession, jsonResponse } from '../../lib/auth.js';

export async function POST(request) {
    const startedAt = performance.now();
    try {
        const { user, setCookie } = await getOrCreateSession(request);
        const sql = getSql();
        const runId = `run_${crypto.randomBytes(10).toString('hex')}`;

        await sql`
            INSERT INTO game_runs (id, user_id)
            VALUES (${runId}, ${user.id})
        `;

        metric('game.run_started', 1, { outcome: 'success' });
        return jsonResponse({ runId, rings: user.rings }, 200, setCookie);
    } catch (err) {
        console.error('POST /api/run/start error:', err);
        metric('game.run_started', 1, { outcome: 'error' });
        return jsonResponse({ error: 'Failed to start run' }, 500);
    } finally {
        metric('game.run_start_duration_ms', performance.now() - startedAt);
    }
}
