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
        const elapsedSec = Math.max(0, (Date.now() - new Date(run.started_at).getTime()) / 1000);

        // Server-side anti-cheat: clamp reported rings against Emerald Hill max & realistic collection rate
        const timeAllowedMax = Math.floor(elapsedSec * 18) + 20;
        const safeReportedRings = Math.min(Math.floor(rawRings), MAX_RINGS_PER_RUN, timeAllowedMax);
        const delta = Math.max(0, safeReportedRings - run.banked_rings);
        const safeScore = Math.max(0, Math.min(250000, Math.floor(Number.isFinite(rawScore) ? rawScore : 0)));
        const firstCompletion = completed && !run.completed && elapsedSec >= 5;

        // Atomically update run ledger first using optimistic guard on banked_rings to block duplicate replays
        if (delta > 0 || firstCompletion) {
            const updatedRun = await sql`
                UPDATE game_runs
                SET banked_rings = ${run.banked_rings + delta},
                    completed = completed OR ${firstCompletion},
                    best_score = GREATEST(best_score, ${safeScore})
                WHERE id = ${runId} AND user_id = ${user.id} AND banked_rings = ${run.banked_rings}
                RETURNING banked_rings, completed
            `;

            if (updatedRun.length === 0) {
                // Concurrent bank request already processed this delta
                const fresh = await sql`SELECT id, player_tag, rings, total_rings_earned, best_score, runs_completed FROM users WHERE id = ${user.id} LIMIT 1`;
                return jsonResponse({ user: fresh[0], credited: 0 });
            }

            const updatedUsers = await sql`
                UPDATE users
                SET rings = rings + ${delta},
                    total_rings_earned = total_rings_earned + ${delta},
                    best_score = GREATEST(best_score, ${safeScore}),
                    runs_completed = runs_completed + ${firstCompletion ? 1 : 0},
                    updated_at = NOW()
                WHERE id = ${user.id}
                RETURNING id, player_tag, rings, total_rings_earned, best_score, runs_completed
            `;

            metric('game.rings_banked', delta, { outcome: 'success', completed: String(firstCompletion) });
            return jsonResponse({ user: updatedUsers[0], credited: delta });
        }

        return jsonResponse({ user, credited: 0 });
    } catch (err) {
        console.error('POST /api/run/bank error:', err);
        metric('game.rings_banked', 0, { outcome: 'error' });
        return jsonResponse({ error: 'Failed to bank rings' }, 500);
    } finally {
        metric('game.bank_duration_ms', performance.now() - startedAt);
    }
}
