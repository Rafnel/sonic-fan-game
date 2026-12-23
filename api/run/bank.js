import { metric } from '@vercel/functions';
import { getSql } from '../../lib/db.js';
import { requireSession, jsonResponse } from '../../lib/auth.js';
import { MAX_RINGS_PER_RUN } from '../../lib/catalog.js';

export async function POST(request) {
    const startedAt = performance.now();
    try {
        const user = await requireSession(request);
        if (!user) {
            return jsonResponse({ error: 'Unauthorized session' }, 401);
        }

        const body = await request.json().catch(() => ({}));
        const runId = typeof body.runId === 'string' ? body.runId : '';
        const rawRings = Number(body.rings);
        const rawScore = Number(body.score || 0);
        const completed = Boolean(body.completed);

        if (!/^run_[a-f0-9]{20}$/.test(runId) || !Number.isFinite(rawRings) || rawRings < 0) {
            return jsonResponse({ error: 'Invalid run payload' }, 400);
        }
        if (!completed) {
            return jsonResponse({ error: 'Rings can only be banked upon finishing the stage' }, 400);
        }

        const sql = getSql();
        const runRows = await sql`
            SELECT id, user_id, started_at, banked_rings, completed
            FROM game_runs
            WHERE id = ${runId} AND user_id = ${user.id}
            LIMIT 1
        `;
        if (runRows.length === 0) {
            return jsonResponse({ error: 'Run not found' }, 404);
        }

        const run = runRows[0];
        if (run.completed) {
            return jsonResponse({ user, credited: 0 });
        }

        const elapsedSec = Math.max(0, (Date.now() - new Date(run.started_at).getTime()) / 1000);
        if (elapsedSec < 5) {
            return jsonResponse({ error: 'Stage completed too quickly' }, 400);
        }

        // Server-side anti-cheat: clamp finishing rings against Emerald Hill max & realistic collection rate
        const timeAllowedMax = Math.floor(elapsedSec * 18) + 20;
        const safeRings = Math.max(0, Math.min(Math.floor(rawRings), MAX_RINGS_PER_RUN, timeAllowedMax));
        const safeScore = Math.max(0, Math.min(250000, Math.floor(Number.isFinite(rawScore) ? rawScore : 0)));

        // Atomically mark run completed once so duplicate/replayed completion requests cannot double-credit
        const updatedRun = await sql`
            UPDATE game_runs
            SET banked_rings = ${safeRings},
                completed = TRUE,
                best_score = GREATEST(best_score, ${safeScore})
            WHERE id = ${runId} AND user_id = ${user.id} AND completed = FALSE
            RETURNING banked_rings, completed
        `;

        if (updatedRun.length === 0) {
            const fresh = await sql`SELECT id, player_tag, rings, total_rings_earned, best_score, runs_completed FROM users WHERE id = ${user.id} LIMIT 1`;
            return jsonResponse({ user: fresh[0], credited: 0 });
        }

        const updatedUsers = await sql`
            UPDATE users
            SET rings = rings + ${safeRings},
                total_rings_earned = total_rings_earned + ${safeRings},
                best_score = GREATEST(best_score, ${safeScore}),
                runs_completed = runs_completed + 1,
                updated_at = NOW()
            WHERE id = ${user.id}
            RETURNING id, player_tag, rings, total_rings_earned, best_score, runs_completed
        `;

        metric('game.rings_banked', safeRings, { outcome: 'success', completed: 'true' });
        return jsonResponse({ user: updatedUsers[0], credited: safeRings });
    } catch (err) {
        console.error('POST /api/run/bank error:', err);
        metric('game.rings_banked', 0, { outcome: 'error' });
        return jsonResponse({ error: 'Failed to bank rings' }, 500);
    } finally {
        metric('game.bank_duration_ms', performance.now() - startedAt);
    }
}
