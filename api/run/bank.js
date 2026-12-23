import { metric } from '@vercel/functions';
import { getSql } from '../../lib/db.js';
import { requireSession, jsonResponse } from '../../lib/auth.js';
import { MAX_RINGS_PER_RUN } from '../../lib/catalog.js';
import {
    getStageById,
    computeStageRank,
    betterRank,
    getFrontierStageId,
    getNextStageId,
    RANK_ORDER
} from '../../lib/stages.js';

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
        const rawTimeMs = Number(body.timeMs || 0);
        const rawDeaths = Number(body.deaths || 0);
        const completed = Boolean(body.completed);

        if (!/^run_[a-f0-9]{20}$/.test(runId) || !Number.isFinite(rawRings) || rawRings < 0) {
            return jsonResponse({ error: 'Invalid run payload' }, 400);
        }
        if (!completed) {
            return jsonResponse({ error: 'Rings can only be banked upon finishing the stage' }, 400);
        }

        const sql = getSql();
        const runRows = await sql`
            SELECT id, user_id, stage_id, character, started_at, banked_rings, completed
            FROM game_runs
            WHERE id = ${runId} AND user_id = ${user.id}
            LIMIT 1
        `;
        if (runRows.length === 0) {
            return jsonResponse({ error: 'Run not found' }, 404);
        }

        const run = runRows[0];
        const stageId = run.stage_id || 'ehz-1';
        const character = run.character === 'tails' ? 'tails' : 'sonic';
        const stage = getStageById(stageId);
        const maxRings = stage ? stage.maxRings : MAX_RINGS_PER_RUN;

        if (run.completed) {
            return jsonResponse({ user, credited: 0, stageId, character });
        }

        const elapsedSec = Math.max(0, (Date.now() - new Date(run.started_at).getTime()) / 1000);
        if (elapsedSec < 5) {
            return jsonResponse({ error: 'Stage completed too quickly' }, 400);
        }

        const timeAllowedMax = Math.floor(elapsedSec * 18) + 20;
        const safeRings = Math.max(0, Math.min(Math.floor(rawRings), maxRings, timeAllowedMax));
        const safeScore = Math.max(0, Math.min(250000, Math.floor(Number.isFinite(rawScore) ? rawScore : 0)));
        const safeDeaths = Math.max(0, Math.min(10, Math.floor(Number.isFinite(rawDeaths) ? rawDeaths : 0)));
        const clientTimeMs = Number.isFinite(rawTimeMs) && rawTimeMs >= 5000 ? Math.round(rawTimeMs) : Math.round(elapsedSec * 1000);
        const minServerTimeMs = Math.max(5000, Math.round((elapsedSec - 3) * 1000));
        const safeTimeMs = Math.max(clientTimeMs, minServerTimeMs);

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
            return jsonResponse({ user: fresh[0], credited: 0, stageId, character });
        }

        const { rank, points } = computeStageRank(stageId, {
            timeMs: safeTimeMs,
            rings: safeRings,
            score: safeScore,
            deaths: safeDeaths
        });

        // Per-character record lookup & upsert
        const prevRows = await sql`
            SELECT best_time_ms, best_rings, best_score, best_rank
            FROM stage_character_progress
            WHERE user_id = ${user.id} AND stage_id = ${stageId} AND character = ${character}
            LIMIT 1
        `;
        const prev = prevRows[0] || null;
        const nextBestTimeMs = prev ? Math.min(Number(prev.best_time_ms), safeTimeMs) : safeTimeMs;
        const nextBestRings = prev ? Math.max(Number(prev.best_rings), safeRings) : safeRings;
        const nextBestScore = prev ? Math.max(Number(prev.best_score), safeScore) : safeScore;
        const nextBestRank = prev ? betterRank(prev.best_rank, rank) : rank;

        const isNewBestTime = !prev || safeTimeMs < Number(prev.best_time_ms);
        const isNewBestRings = !prev || safeRings > Number(prev.best_rings);
        const isNewBestRank = !prev || (RANK_ORDER[rank] || 0) > (RANK_ORDER[prev.best_rank] || 0);

        await Promise.all([
            sql`
                INSERT INTO stage_character_progress (
                    user_id, stage_id, character, cleared, best_time_ms, best_rings, best_score, best_rank, clears_count, updated_at
                )
                VALUES (
                    ${user.id}, ${stageId}, ${character}, TRUE, ${nextBestTimeMs}, ${nextBestRings}, ${nextBestScore}, ${nextBestRank}, 1, NOW()
                )
                ON CONFLICT (user_id, stage_id, character) DO UPDATE SET
                    cleared = TRUE,
                    best_time_ms = LEAST(stage_character_progress.best_time_ms, EXCLUDED.best_time_ms),
                    best_rings = GREATEST(stage_character_progress.best_rings, EXCLUDED.best_rings),
                    best_score = GREATEST(stage_character_progress.best_score, EXCLUDED.best_score),
                    best_rank = ${nextBestRank},
                    clears_count = stage_character_progress.clears_count + 1,
                    updated_at = NOW()
            `,
            sql`
                INSERT INTO stage_progress (
                    user_id, stage_id, cleared, best_time_ms, best_rings, best_score, best_rank, clears_count, updated_at
                )
                VALUES (
                    ${user.id}, ${stageId}, TRUE, ${nextBestTimeMs}, ${nextBestRings}, ${nextBestScore}, ${nextBestRank}, 1, NOW()
                )
                ON CONFLICT (user_id, stage_id) DO UPDATE SET
                    cleared = TRUE,
                    best_time_ms = LEAST(stage_progress.best_time_ms, EXCLUDED.best_time_ms),
                    best_rings = GREATEST(stage_progress.best_rings, EXCLUDED.best_rings),
                    best_score = GREATEST(stage_progress.best_score, EXCLUDED.best_score),
                    best_rank = ${nextBestRank},
                    clears_count = stage_progress.clears_count + 1,
                    updated_at = NOW()
            `
        ]);

        const [updatedUsers, allCharRows] = await Promise.all([
            sql`
                UPDATE users
                SET rings = rings + ${safeRings},
                    total_rings_earned = total_rings_earned + ${safeRings},
                    best_score = GREATEST(best_score, ${safeScore}),
                    runs_completed = runs_completed + 1,
                    updated_at = NOW()
                WHERE id = ${user.id}
                RETURNING id, player_tag, rings, total_rings_earned, best_score, runs_completed
            `,
            sql`
                SELECT stage_id, character, cleared, best_time_ms, best_rings, best_score, best_rank, clears_count
                FROM stage_character_progress
                WHERE user_id = ${user.id}
            `
        ]);

        const stageProgress = {};
        const clearedSet = new Set();
        for (const row of allCharRows) {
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

        metric('game.rings_banked', safeRings, { outcome: 'success', completed: 'true', stage_id: stageId, character, rank });
        return jsonResponse({
            user: updatedUsers[0],
            credited: safeRings,
            stageId,
            character,
            rank,
            points,
            timeMs: safeTimeMs,
            rings: safeRings,
            isNewBestTime,
            isNewBestRings,
            isNewBestRank,
            unlockedNextStageId: getNextStageId(stageId),
            nextStageId: getFrontierStageId(clearedSet),
            stageProgress
        });
    } catch (err) {
        console.error('POST /api/run/bank error:', err);
        metric('game.rings_banked', 0, { outcome: 'error' });
        return jsonResponse({ error: 'Failed to bank rings' }, 500);
    } finally {
        metric('game.bank_duration_ms', performance.now() - startedAt);
    }
}
