import { metric } from '@vercel/functions';
import { getOrCreateSession, loadFullState, jsonResponse } from '../lib/auth.js';

export async function GET(request) {
    const startedAt = performance.now();
    try {
        const { user, isNew, setCookie } = await getOrCreateSession(request);
        const state = await loadFullState(user.id);
        metric('account.loaded', 1, { outcome: 'success', is_new: String(isNew) });
        return jsonResponse(state, 200, setCookie);
    } catch (err) {
        console.error('GET /api/me error:', err);
        metric('account.loaded', 1, { outcome: 'error' });
        return jsonResponse({ error: 'Failed to load player account' }, 500);
    } finally {
        metric('account.duration_ms', performance.now() - startedAt);
    }
}
