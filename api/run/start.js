import crypto from 'node:crypto';
import { metric } from '@vercel/functions';
import { getSql } from '../../lib/db.js';
import { getOrCreateSession, jsonResponse } from '../../lib/auth.js';
import { getStageById, isStageUnlocked } from '../../lib/stages.js';

export async function POST(request) {
    const startedAt = performance.now();
    try {
        const { user, setCookie } = await getOrCreateSession(request);
        const body = await request.json().catch(() => ({}));
        const requestedStageId = typeof body.stageId === 'string' ? body.stageId : 'ehz-1';
        const character = body.character === 'tails' ? 'tails' : 'sonic';
        const stage = getStageById(requestedStageId);
        if (!stage) {
            return jsonResponse({ error: 'Unknown stage' }, 400, setCookie);
        }

        const sql = getSql();
        const clearedRows = await sql`
            SELECT DISTINCT stage_id FROM stage_character_progress
            WHERE user_id = ${user.id} AND cleared = TRUE
        `;
        const clearedSet = new Set(clearedRows.map((r) => r.stage_id));
        if (!isStageUnlocked(stage.id, clearedSet)) {
            return jsonResponse({ error: 'Stage is locked — clear previous act first' }, 403, setCookie);
        }

        const runId = `run_${crypto.randomBytes(10).toString('hex')}`;
        await sql`
            INSERT INTO game_runs (id, user_id, stage_id, character)
            VALUES (${runId}, ${user.id}, ${stage.id}, ${character})
        `;

        metric('game.run_started', 1, { outcome: 'success', stage_id: stage.id, character });
        return jsonResponse({ runId, stageId: stage.id, character, rings: user.rings }, 200, setCookie);
    } catch (err) {
        console.error('POST /api/run/start error:', err);
        metric('game.run_started', 1, { outcome: 'error' });
        return jsonResponse({ error: 'Failed to start run' }, 500);
    } finally {
        metric('game.run_start_duration_ms', performance.now() - startedAt);
    }
}
