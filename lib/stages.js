// Shared server-side stage catalog & authoritative F-to-S ranking formula

export const STAGES = [
    {
        id: 'ehz-1',
        zone: 'EMERALD HILL',
        act: 1,
        theme: 'emerald',
        parTimeSec: 52,
        parRings: 55,
        maxRings: 190
    },
    {
        id: 'ehz-2',
        zone: 'EMERALD HILL',
        act: 2,
        theme: 'emerald',
        parTimeSec: 58,
        parRings: 60,
        maxRings: 210
    },
    {
        id: 'ifz-1',
        zone: 'IRON FACTORY',
        act: 1,
        theme: 'factory',
        parTimeSec: 60,
        parRings: 55,
        maxRings: 205
    },
    {
        id: 'ifz-2',
        zone: 'IRON FACTORY',
        act: 2,
        theme: 'factory',
        parTimeSec: 65,
        parRings: 62,
        maxRings: 220
    },
    {
        id: 'lcz-1',
        zone: 'LAVA CAVERN',
        act: 1,
        theme: 'lava',
        parTimeSec: 62,
        parRings: 55,
        maxRings: 205
    },
    {
        id: 'lcz-2',
        zone: 'LAVA CAVERN',
        act: 2,
        theme: 'lava',
        parTimeSec: 68,
        parRings: 64,
        maxRings: 220
    },
    {
        id: 'bjz-1',
        zone: 'BLAZING JUNGLE',
        act: 1,
        theme: 'jungle_fire',
        parTimeSec: 64,
        parRings: 60,
        maxRings: 215
    },
    {
        id: 'bjz-2',
        zone: 'BLAZING JUNGLE',
        act: 2,
        theme: 'jungle_fire',
        parTimeSec: 72,
        parRings: 70,
        maxRings: 240
    }
];

export const STAGE_MAP = Object.fromEntries(STAGES.map((s) => [s.id, s]));

export const RANK_ORDER = { F: 1, E: 2, D: 3, C: 4, B: 5, A: 6, S: 7 };

export function getStageById(stageId) {
    return STAGE_MAP[stageId] || null;
}

export function getStageIndex(stageId) {
    return STAGES.findIndex((s) => s.id === stageId);
}

export function getNextStageId(stageId) {
    const idx = getStageIndex(stageId);
    if (idx < 0 || idx >= STAGES.length - 1) return null;
    return STAGES[idx + 1].id;
}

export function isStageUnlocked(stageId, clearedSet) {
    const idx = getStageIndex(stageId);
    if (idx < 0) return false;
    if (idx === 0) return true;
    return clearedSet.has(STAGES[idx - 1].id);
}

export function getFrontierStageId(clearedSet) {
    for (const s of STAGES) {
        if (!clearedSet.has(s.id)) return s.id;
    }
    return STAGES[STAGES.length - 1].id;
}

export function betterRank(a, b) {
    const ra = RANK_ORDER[a] || 0;
    const rb = RANK_ORDER[b] || 0;
    return ra >= rb ? (a || 'F') : (b || 'F');
}

/**
 * Reasonable F-to-S ranking formula combining speed, finishing rings, combat score, and deathless bonus.
 * - Speed (0-55 pts): full 55 at/under parTimeSec, -1.15 pts per second over par
 * - Ending Rings (0-35 pts): scales up to parRings
 * - Score / Badniks (0-15 pts): scales up to 3000 pts
 * - Death Penalty: -12 pts per life lost
 * Thresholds: S >= 88, A >= 74, B >= 60, C >= 46, D >= 32, E >= 18, F < 18
 */
export function computeStageRank(stageId, { timeMs, rings, score, deaths = 0 }) {
    const stage = getStageById(stageId) || STAGES[0];
    const timeSec = Math.max(1, Number(timeMs || 0) / 1000);
    const safeRings = Math.max(0, Number(rings || 0));
    const safeScore = Math.max(0, Number(score || 0));
    const safeDeaths = Math.max(0, Math.min(10, Math.floor(Number(deaths || 0))));

    const timePts = timeSec <= stage.parTimeSec
        ? 55
        : Math.max(0, 55 - (timeSec - stage.parTimeSec) * 1.15);
    const ringPts = Math.min(35, (safeRings / stage.parRings) * 35);
    const scorePts = Math.min(15, (safeScore / 3000) * 15);
    const deathPenalty = safeDeaths * 12;

    const points = Math.max(0, Math.round(timePts + ringPts + scorePts - deathPenalty));
    let rank = 'F';
    if (points >= 88) rank = 'S';
    else if (points >= 74) rank = 'A';
    else if (points >= 60) rank = 'B';
    else if (points >= 46) rank = 'C';
    else if (points >= 32) rank = 'D';
    else if (points >= 18) rank = 'E';

    return { rank, points };
}
