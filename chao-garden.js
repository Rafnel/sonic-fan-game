(() => {
    'use strict';

    // =========================================================================
    // 1. 16-BIT PIXEL-ART CHAO PALETTES & SPRITES (SA1 & SA2B INSPIRED)
    // =========================================================================
    const CHAO_PALETTES = {
        normal: {
            O: '#183868', B: '#B8ECFF', b: '#74C4F0', T: '#FFE858', t: '#D8A418',
            W: '#FFFFFF', K: '#101830', P: '#FF90B0', E: '#FCE020', e: '#FFF8B0',
            H: '#FF5888', F: '#FF7040', f: '#38C848'
        },
        twotone_blue: {
            O: '#102C68', B: '#A0E4FF', b: '#58B0F0', T: '#2878F8', t: '#1448B8',
            W: '#FFFFFF', K: '#101830', P: '#FF90B0', E: '#68E0FF', e: '#FFFFFF',
            H: '#FF5888', F: '#FF7040', f: '#38C848'
        },
        twotone_pink: {
            O: '#582048', B: '#FFD4EA', b: '#F498C8', T: '#FF5898', t: '#C83070',
            W: '#FFFFFF', K: '#281028', P: '#FF6898', E: '#FF98D0', e: '#FFFFFF',
            H: '#FF4880', F: '#FF7040', f: '#38C848'
        },
        shiny_gold: {
            O: '#604008', B: '#FFF088', b: '#F0C030', T: '#FFFFFF', t: '#D89810',
            W: '#FFFFFF', K: '#281808', P: '#FF9888', E: '#FFF8B8', e: '#FFFFFF',
            H: '#FF5888', F: '#FF7040', f: '#38C848'
        },
        jewel_emerald: {
            O: '#0C4830', B: '#78F8B8', b: '#30C878', T: '#C8FFE0', t: '#189050',
            W: '#FFFFFF', K: '#082818', P: '#FF98B0', E: '#80FFB8', e: '#FFFFFF',
            H: '#FF5888', F: '#FF7040', f: '#38C848'
        },
        hero: {
            O: '#284880', B: '#F4FAFF', b: '#C4DCF8', T: '#58C4FF', t: '#2888E0',
            W: '#FFFFFF', K: '#182850', P: '#FF98B8', E: '#FFE848', e: '#FFFFFF',
            H: '#FF6098', F: '#FF7040', f: '#38C848'
        },
        dark: {
            O: '#140820', B: '#3E3258', b: '#261C3C', T: '#FF3868', t: '#A81438',
            W: '#FFE8F0', K: '#080410', P: '#D84070', E: '#FF3060', e: '#FFB0C8',
            H: '#FF4078', F: '#FF7040', f: '#38C848'
        }
    };

    const HAT_PAL = {
        O: '#181828', W: '#FFFFFF', g: '#C8D4E8',
        R: '#E82028', r: '#FF5858', M: '#881018',
        Y: '#FCE020', y: '#D09810', C: '#48D8FF',
        P: '#FF68A8', p: '#D83878',
        N: '#F88818', n: '#C05008', G: '#38B838'
    };

    const CHAO_ROWS = {
        egg: [
            "......................", "......................", "......................",
            "......................", "......................", "......................",
            "......................", "......................", "......................",
            "........OOOOOO........", "......OOWWWWWWOO......", ".....OWWWBBBBWWWO.....",
            "....OWWWBWWWWBWWWO....", "....OWWWWWWWWWWbWO....", "...OWWBBWWWWWWBBWWO...",
            "...OWWBBWWWWWWBBWWO...", "...OWWWWWWWWWWWWWbO...", "...OTTTWWWWWWTTTWbO...",
            "...OTTTWWBBWWTTTWbO...", "...ObbTWWBBWWTbbtbO...", "....ObbbWWWWbbbbbO....",
            "....ObbbbbbbbbbbbO....", ".....OObbbbbbbbOO.....", ".......OObbbbOO.......",
            ".........OOOO.........", "......................"
        ],
        eggWiggle: [
            "......................", "......................", "......................",
            "......................", "......................", "......................",
            "......................", "......................", ".........OOOOOO.......",
            ".......OOWWWWWWOO.....", "......OWWWBBBBWWWO....", ".....OWWWBWWWWBWWWO...",
            ".....OWWWWWWWWWWbWO...", "....OWWBBWWWWWWBBWWO..", "....OWWBBWWWWWWBBWWO..",
            "....OWWWWWWWWWWWWWbO..", "....OTTTWWWWWWTTTWbO..", "....OTTTWWBBWWTTTWbO..",
            "....ObbTWWBBWWTbbtbO..", ".....ObbbWWWWbbbbbO...", ".....ObbbbbbbbbbbbO...",
            "......OObbbbbbbbOO....", "........OObbbbOO......", "..........OOOO........",
            "......................", "......................"
        ],
        crawl0: [
            "......................", "......................", "............OO........",
            "...........OeEO.......", "...........OEEO.......", "............OO........",
            "......................", "..........OO..........", ".........OTTO.........",
            "........OOBBOO........", ".......OBBBBBBO.......", "......OBBBBBBBBO......",
            "......OBBBWKWKBO......", "......OBBBKKWKKO......", "......OBBPPBBPPO......",
            ".......ObbbbbbO.......", "....OO..OOBBOO........", "...OWWOOBBBBBBO.......",
            "..OOWWOBBBBBBBBO......", "...OOOBBBBBBBBBO......", "....ObbbbbbbbbBO......",
            "...OTTOOOOOOOTTO......", "..OTtO......OTtO......", "...OO........OO.......",
            "......................", "......................"
        ],
        crawl1: [
            "......................", "......................", "......................",
            "............OO........", "...........OeEO.......", "...........OEEO.......",
            "............OO........", "......................", "..........OO..........",
            ".........OTTO.........", "........OOBBOO........", ".......OBBBBBBO.......",
            "......OBBBBBBBBO......", "......OBBBWKWKBO......", "......OBBBKKWKKO......",
            "......OBBPPBBPPO......", "....OO.ObbbbbbO.......", "...OWWOOBBBBBBO.......",
            "..OOWWOBBBBBBBBO......", "...OOOBBBBBBBBBO......", ".....ObbbbbbbbBO......",
            ".....OTTOOOOTTO.......", ".....OTtO..OTtO.......", "......OO....OO........",
            "......................", "......................"
        ],
        walk0: [
            "......................", "..........OO..........", ".........OeEO.........",
            ".........OEEO.........", "..........OO..........", "......................",
            ".........OO...........", "........OTTO..........", ".......OOBBOO.........",
            "......OBBBBBBO........", ".....OBBBBBBBBO.......", ".....OBBBWKWKBO.......",
            ".....OBBBKKWKKO.......", ".....OBBPPBBPPO.......", "......ObbbbbbO........",
            "....OO.OOBBOO.........", "...OWWOBBBBBBO........", "...OOOBBBBBBTTO.......",
            "....OTBBBBBBBTO.......", ".....OBBBBBbBO........", "......ObbbbbbO........",
            ".....OTTO..OTTO.......", "....OTtO....OTtO......", ".....OO......OO.......",
            "......................", "......................"
        ],
        walk1: [
            "......................", "......................", "..........OO..........",
            ".........OeEO.........", ".........OEEO.........", "..........OO..........",
            "......................", ".........OO...........", "........OTTO..........",
            ".......OOBBOO.........", "......OBBBBBBO........", ".....OBBBBBBBBO.......",
            ".....OBBBWKWKBO.......", ".....OBBBKKWKKO.......", ".....OBBPPBBPPO.......",
            "....OO.ObbbbbbO.......", "...OWWOBBBBBBO........", "...OOOBBBBBBBO........",
            ".....OBBTTBBBO........", ".....OBBBBBbBO........", "......ObbbbbbO........",
            ".......OTTOOO.........", ".......OTtO...........", "........OO............",
            "......................", "......................"
        ],
        sit: [
            "......................", "......................", "..........OO..........",
            ".........OeEO.........", ".........OEEO.........", "..........OO..........",
            "......................", ".........OO...........", "........OTTO..........",
            ".......OOBBOO.........", "......OBBBBBBO........", ".....OBBBBBBBBO.......",
            ".....OBBBWKWKBO.......", ".....OBBBKKWKKO.......", ".....OBBPPBBPPO.......",
            "......ObbbbbbO........", "....OO.OOBBOO.........", "...OWWOBBBBBBO........",
            "...OOOBBBBBBBO........", ".....OBBBBBBBO........", ".....ObbbbbbbOO.......",
            "....ObbbbbbTTTO.......", ".....OOOOOOTtTO.......", "...........OOO........",
            "......................", "......................"
        ],
        happy: [
            "........OO..OO........", ".......OHHOOHHO.......", ".......OHHHHHHO.......",
            "........OHHHHO........", ".........OHHO.........", "..........OO..........",
            ".........OO...........", "........OTTO..........", ".......OOBBOO.........",
            "......OBBBBBBO........", ".....OBBBBBBBBO.......", ".....OBBKKBKKBO.......",
            ".....OBKBBKBKBO.......", ".....OBBPPBBPPO.......", "......ObbbbbbO..OO....",
            "...OO..OOBBOO..OTTO...", "..OTTOOBBBBBBOOTtO....", "...OOTBBBBBBBBOO......",
            ".....OBBBBBbBO........", "......ObbbbbbO........", ".....OTTO..OTTO.......",
            ".....OTtO..OTtO.......", "......OO....OO........", "......................",
            "......................", "......................"
        ],
        sleep0: [
            "......................", "......................", "......................",
            "......................", "......................", "......................",
            "......................", "......................", "......................",
            "......................", "............OO........", "...........OEEO.......",
            "............OO........", "......................", ".......OOOOOO.........",
            ".....OOBBBBBBOO.......", "....OBBBBBBBBBBO......", "...OTBBBBBBBBBBBO.....",
            "...OTOBBKKBBKKBBO.....", "...OOBBPPBBBBPPBO.....", "....ObbbbbbbbbbbO.....",
            ".....ObbbbbbTbbO......", "......OObbbbTOO.......", "........OOOOO.........",
            "......................", "......................"
        ],
        sleep1: [
            "......................", "......................", "......................",
            "......................", "......................", "......................",
            "......................", "......................", "......................",
            "......................", "......................", "............OO........",
            "...........OEEO.......", "............OO........", "......................",
            "......OOOOOOOO........", "....OOBBBBBBBBOO......", "...OTBBBBBBBBBBBO.....",
            "...OTOBBKKBBKKBBO.....", "...OOBBPPBBBBPPBO.....", "....ObbbbbbbbbbbO.....",
            ".....ObbbbbbTbbO......", "......OObbbbTOO.......", "........OOOOO.........",
            "......................", "......................"
        ],
        swim0: [
            "......................", "......................", "......................",
            "..........OO..........", ".........OeEO.........", ".........OEEO.........",
            "..........OO..........", "......................", ".........OO...........",
            "........OTTO..........", ".......OOBBOO.........", "......OBBBBBBO........",
            ".....OBBBBBBBBO.......", ".....OBBBWKWKBO.......", ".....OBBBKKWKKO.......",
            ".....OBBPPBBPPO.......", "......ObbbbbbO........", "...OO..OOBBO..OO......",
            "..OTTOOBBBBBOOTTO.....", "...WWOWWWWWWWOWW......", "......................",
            "......................", "......................", "......................",
            "......................", "......................"
        ],
        swim1: [
            "......................", "......................", "......................",
            "......................", "..........OO..........", ".........OeEO.........",
            ".........OEEO.........", "..........OO..........", "......................",
            ".........OO...........", "........OTTO..........", ".......OOBBOO.........",
            "......OBBBBBBO........", ".....OBBBBBBBBO.......", ".....OBBBWKWKBO.......",
            ".....OBBBKKWKKO.......", ".....OBBPPBBPPO.......", "......ObbbbbbO........",
            "....OOOBBBBBBOO.......", "..WW..OWWWWWWO..WW....", "......................",
            "......................", "......................", "......................",
            "......................", "......................"
        ],
        fly0: [
            "..........OO..........", ".........OeEO.........", ".........OEEO.........",
            "..........OO..........", "......................", ".........OO...........",
            "........OTTO..........", ".......OOBBOO.........", "......OBBBBBBO........",
            ".....OBBBBBBBBO.......", "..OO.OBBBWKWKBO.......", ".OWWOOBBBKKWKKO.......",
            ".OWWWOBBPPBBPPO.......", "..OOOWObbbbbbO........", "....OO.OOBBOO.........",
            "......OBBBBBBO........", ".....OTBBBBBBTO.......", "......ObbbbbbO........",
            ".....OTTO..OTTO.......", "......OO....OO........", "......................",
            "......................", "......................", "......................",
            "......................", "......................"
        ],
        fly1: [
            "......................", "..........OO..........", ".........OeEO.........",
            ".........OEEO.........", "..........OO..........", "......................",
            ".........OO...........", "........OTTO..........", ".......OOBBOO.........",
            "......OBBBBBBO........", ".....OBBBBBBBBO.......", ".....OBBBWKWKBO.......",
            ".....OBBBKKWKKO.......", ".....OBBPPBBPPO.......", "......ObbbbbbO........",
            "...OO..OOBBOO.........", "..OWWOOBBBBBBO........", ".OWWWOBBBBBBBTO.......",
            "..OOO..ObbbbbbO.......", "......OTTO.OTTO.......", ".......OO...OO........",
            "......................", "......................", "......................",
            "......................", "......................"
        ],
        eat0: [
            "......................", "......................", "..........OO..........",
            ".........OeEO.........", ".........OEEO.........", "..........OO..........",
            "......................", ".........OO...........", "........OTTO..........",
            ".......OOBBOO.........", "......OBBBBBBO........", ".....OBBBBBBBBO.......",
            ".....OBBKKBKKBO.......", ".....OBKBBKBKBO.......", ".....OBBPPBBPPO.......",
            "......ObbbbbbO.OfO....", "....OO.OOBBOO.OFFFO...", "...OWWOBBBBBBOTFFFO...",
            "...OOOBBBBBBBOOTFO....", ".....OBBBBBbBO..O.....", ".....ObbbbbbbOO.......",
            "....ObbbbbbTTTO.......", ".....OOOOOOTtTO.......", "...........OOO........",
            "......................", "......................"
        ],
        eat1: [
            "......................", "......................", "......................",
            "..........OO..........", ".........OeEO.........", ".........OEEO.........",
            "..........OO..........", "......................", ".........OO...........",
            "........OTTO..........", ".......OOBBOO.........", "......OBBBBBBO........",
            ".....OBBBBBBBBO.......", ".....OBBBWKWKBO.......", ".....OBBBKKWKKO.......",
            ".....OBBPPBBPPO.......", "......ObbbbbbO........", "....OO.OOBBOOOfO......",
            "...OWWOBBBBBBTFFO.....", "...OOOBBBBBBBTFO......", ".....OBBBBBbBOO.......",
            ".....ObbbbbbbOO.......", "....ObbbbbbTTTO.......", ".....OOOOOOTtTO.......",
            "...........OOO........", "......................"
        ]
    };

    const HAT_ROWS = {
        eggshell: [
            "....OOOOOO....", "..OOWWWWWWO...", ".OWWWWWWWWWgO.", "OWWWgWWWWgWWgO",
            "OWgWWOWgWWOWgO", ".OO..OO..OO...", "..............", ".............."
        ],
        cap: [
            "....OOOOOO....", "..OORrRRRRRO..", ".ORrRRRRRRRRO.", ".ORRRWWRRRRRO.",
            "OMMMMMMMMMMMOO", "..OOOOOOOOOOOO", "..............", ".............."
        ],
        bow: [
            ".OOO......OOO.", "OPPPO.OO.OPPPO", "OPPPPOYYOPPPPO", ".OpppOYYOpppO.",
            "..OOO.OO.OOO..", "..............", "..............", ".............."
        ],
        pumpkin: [
            "......OG......", "...OOONNOOO...", "..ONNnnnnNNO..", ".ONOYNOOYNONO.",
            ".ONNnnnnnnNNO.", "..ONOYOOYONNO.", "...OOOOOOOOO..", ".............."
        ],
        crown: [
            ".O....OO....O.", "OYO..OYYO..OYO", "OYYOOYYYYOOYYO", "OYCYYYRRYCYYYO",
            "OyyyyyyyyyyyyO", ".OOOOOOOOOOOO.", "..............", ".............."
        ]
    };

    const bakedChao = {};
    const bakedHats = {};

    function bakeMatrix(rows, pal) {
        const h = rows.length;
        const w = rows[0].length;
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const octx = off.getContext('2d');
        octx.imageSmoothingEnabled = false;
        for (let y = 0; y < h; y++) {
            const row = rows[y];
            for (let x = 0; x < w; x++) {
                const col = pal[row[x]];
                if (col) {
                    octx.fillStyle = col;
                    octx.fillRect(x, y, 1, 1);
                }
            }
        }
        return off;
    }

    function ensureChaoSpritesBaked() {
        if (bakedHats.crown) return;
        for (const [hk, rows] of Object.entries(HAT_ROWS)) {
            bakedHats[hk] = bakeMatrix(rows, HAT_PAL);
        }
        for (const [pk, pal] of Object.entries(CHAO_PALETTES)) {
            bakedChao[pk] = {};
            for (const [pose, rows] of Object.entries(CHAO_ROWS)) {
                bakedChao[pk][pose] = bakeMatrix(rows, pal);
            }
        }
    }

    function getPaletteKey(chao) {
        if (chao.stage === 'adult') {
            if (chao.alignment >= 35) return 'hero';
            if (chao.alignment <= -35) return 'dark';
        }
        return CHAO_PALETTES[chao.variant] ? chao.variant : 'normal';
    }

    function getAlignmentLabel(chao) {
        if (chao.alignment >= 35) return 'HERO';
        if (chao.alignment <= -35) return 'DARK';
        return 'NEUTRAL';
    }

    // =========================================================================
    // 2. SERVER-AUTHORITATIVE POSTGRES ACCOUNT & CHAO API CLIENT
    // =========================================================================
    const state = {
        loaded: false,
        offline: false,
        user: null,
        chao: [],
        inventory: {},
        toys: [],
        catalog: [],
        activeRunId: null,
        lastBankedInRun: 0,
        busy: false
    };

    const listeners = new Set();
    function emitChange() {
        for (const fn of listeners) {
            try { fn(state); } catch (e) {}
        }
    }

    async function apiFetch(url, options = {}) {
        const res = await fetch(url, {
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
            ...options
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            const err = new Error(data.error || `HTTP ${res.status}`);
            err.status = res.status;
            throw err;
        }
        return data;
    }

    function applyFullState(data) {
        if (data.user) state.user = data.user;
        if (Array.isArray(data.chao)) {
            state.chao = data.chao;
            syncGardenEntities(data.chao);
        }
        if (data.inventory) state.inventory = data.inventory;
        if (Array.isArray(data.toys)) state.toys = data.toys;
        if (Array.isArray(data.catalog)) state.catalog = data.catalog;
        if (data.stageProgress && typeof data.stageProgress === 'object') {
            state.stageProgress = data.stageProgress;
        }
        if (typeof data.nextStageId === 'string') {
            state.nextStageId = data.nextStageId;
        }
        state.loaded = true;
        state.offline = false;
        emitChange();
    }

    async function loadAccount() {
        try {
            const data = await apiFetch('/api/me');
            applyFullState(data);
            return data;
        } catch (err) {
            console.warn('Account API unavailable (running offline preview?):', err.message);
            state.loaded = true;
            state.offline = true;
            emitChange();
            return null;
        }
    }

    async function startRun(stageId = 'ehz-1', character = 'sonic') {
        state.activeRunId = null;
        state.lastBankedInRun = 0;
        if (state.offline) return null;
        try {
            const data = await apiFetch('/api/run/start', {
                method: 'POST',
                body: JSON.stringify({ stageId, character })
            });
            state.activeRunId = data.runId;
            return data.runId;
        } catch (err) {
            console.warn('Failed to start server run:', err.message);
            return null;
        }
    }

    async function bankRings(finishingRings, score, timeMs = 0, deaths = 0) {
        if (state.offline || !state.activeRunId) return { credited: 0 };
        const runId = state.activeRunId;
        state.activeRunId = null;
        const safeRings = Math.max(0, Math.floor(finishingRings || 0));
        try {
            const data = await apiFetch('/api/run/bank', {
                method: 'POST',
                body: JSON.stringify({
                    runId,
                    rings: safeRings,
                    score: Math.floor(score || 0),
                    timeMs: Math.floor(timeMs || 0),
                    deaths: Math.floor(deaths || 0),
                    completed: true
                })
            });
            if (data.user) {
                state.user = data.user;
                state.lastBankedInRun = safeRings;
            }
            if (data.stageProgress && typeof data.stageProgress === 'object') {
                state.stageProgress = data.stageProgress;
            }
            if (typeof data.nextStageId === 'string') {
                state.nextStageId = data.nextStageId;
            }
            emitChange();
            if (data.credited > 0) {
                showToast(`+${data.credited} RINGS BANKED! RANK ${data.rank || 'C'} (TOTAL: ${state.user.rings})`);
            } else if (data.rank) {
                showToast(`STAGE CLEAR! RANK ${data.rank}`);
            }
            return data;
        } catch (err) {
            console.warn('Ring banking error:', err.message);
            return { credited: 0 };
        }
    }

    async function buyItem(itemId) {
        if (state.offline) {
            showToast('Connect to live server to buy items!');
            return null;
        }
        const data = await apiFetch('/api/chao/buy', {
            method: 'POST',
            body: JSON.stringify({ itemId })
        });
        applyFullState(data);
        if (data.purchased) {
            showToast(`BOUGHT ${data.purchased.name.toUpperCase()}!`);
        }
        return data;
    }

    async function interactChao(chaoId, action, extra = {}) {
        if (state.offline) return null;
        const { silentFX, ...apiExtra } = extra;
        const data = await apiFetch('/api/chao/interact', {
            method: 'POST',
            body: JSON.stringify({ chaoId, action, ...apiExtra })
        });
        applyFullState(data);

        // Trigger joyful visual animations in the live 2D garden!
        const ent = gardenChao.find(e => e.id === chaoId);
        if (ent && !silentFX) {
            if (action === 'pet' || action === 'hatch') {
                ent.aiState = 'happy';
                ent.aiTimer = 100;
                ent.heartTimer = 105;
                if (ent.y >= GROUND_Y - 1) ent.y -= 6;
                spawnGardenFX(ent.x, ent.y - 18, 'heart', 5);
            } else if (action === 'feed') {
                if (data.evolved) {
                    ent.aiState = 'cocoon';
                    ent.aiTimer = 150;
                    spawnGardenFX(ent.x, ent.y - 12, 'star', 14);
                } else {
                    ent.aiState = 'eat';
                    ent.aiTimer = 120;
                    spawnGardenFX(ent.x, ent.y - 14, 'sparkle', 6);
                }
            }
        }
        if (data.message) showToast(data.message);
        return data;
    }

    // =========================================================================
    // 3. 2D WALKABLE CHAO GARDEN WORLD & AUTONOMOUS CHAO AI
    // =========================================================================
    const GARDEN_W = 820;
    const GROUND_Y = 176;
    const POND_X1 = 460;
    const POND_X2 = 626;
    const POND_SURFACE_Y = 181;
    const MARKET_X = 160;
    const WARP_X = 64;

    const gardenChao = [];
    const gardenFX = [];
    const gardenSonic = {
        x: 240, y: GROUND_Y - 16, vx: 0, vy: 0,
        facing: 1, grounded: true, crouching: false,
        animFrame: 0, idleTimer: 0, petTimer: 0
    };
    const gardenBall = { x: 350, y: GROUND_Y - 8, vx: 0.6, vy: 0 };
    let gardenCamX = 40;
    let gardenFrame = 0;
    let selectedChaoId = null;
    let nearestPrompt = null; // { type: 'chao'|'market'|'warp', target, x, y, label }

    function syncGardenEntities(chaoList) {
        const byId = new Map(gardenChao.map(e => [e.id, e]));
        const next = [];
        for (const c of chaoList) {
            const existing = byId.get(c.id);
            if (existing) {
                existing.data = c;
                if (c.stage === 'egg') existing.aiState = 'egg';
                else if (existing.aiState === 'egg') {
                    existing.aiState = 'happy';
                    existing.aiTimer = 95;
                    existing.heartTimer = 105;
                    spawnGardenFX(existing.x, existing.y - 14, 'star', 10);
                }
                next.push(existing);
            } else {
                const startX = Math.max(120, Math.min(GARDEN_W - 60, c.pos_x || (220 + next.length * 55)));
                const inPond = startX > POND_X1 + 10 && startX < POND_X2 - 10;
                next.push({
                    id: c.id,
                    data: c,
                    x: startX,
                    y: inPond ? POND_SURFACE_Y : GROUND_Y,
                    vx: 0,
                    vy: 0,
                    facing: Math.random() < 0.5 ? 1 : -1,
                    aiState: c.stage === 'egg' ? 'egg' : 'sit',
                    aiTimer: 50 + Math.floor(Math.random() * 100),
                    animTick: Math.floor(Math.random() * 100),
                    flyTargetY: 132,
                    heartTimer: 0,
                    lastPetApiAt: 0
                });
            }
        }
        gardenChao.length = 0;
        gardenChao.push(...next);
    }

    function spawnGardenFX(x, y, kind, count = 5) {
        for (let i = 0; i < count; i++) {
            gardenFX.push({
                x: x + (Math.random() - 0.5) * 14,
                y: y + (Math.random() - 0.5) * 8,
                vx: (Math.random() - 0.5) * 0.9,
                vy: -0.5 - Math.random() * 0.9,
                life: 36 + Math.floor(Math.random() * 24),
                kind
            });
        }
    }

    function updateGarden(keys, audio, viewW = 400) {
        gardenFrame++;
        const modalOpen = isAnyModalOpen();

        // --- 1. SONIC MOVEMENT IN CHAO GARDEN ---
        if (gardenSonic.petTimer > 0) gardenSonic.petTimer--;
        if (!modalOpen) {
            if (keys.left) {
                gardenSonic.facing = -1;
                gardenSonic.vx = Math.max(-3.6, gardenSonic.vx - 0.25);
            } else if (keys.right) {
                gardenSonic.facing = 1;
                gardenSonic.vx = Math.min(3.6, gardenSonic.vx + 0.25);
            } else {
                gardenSonic.vx *= 0.78;
                if (Math.abs(gardenSonic.vx) < 0.12) gardenSonic.vx = 0;
            }
            gardenSonic.crouching = Boolean((keys.down || gardenSonic.petTimer > 0) && Math.abs(gardenSonic.vx) < 0.4 && gardenSonic.grounded);

            if (keys.jumpPressed && gardenSonic.grounded) {
                gardenSonic.vy = -5.6;
                gardenSonic.grounded = false;
                if (audio) audio.sfxJump();
            }
        } else {
            gardenSonic.vx *= 0.75;
            if (Math.abs(gardenSonic.vx) < 0.1) gardenSonic.vx = 0;
        }

        gardenSonic.vy = Math.min(8, gardenSonic.vy + 0.24);
        gardenSonic.x += gardenSonic.vx;
        gardenSonic.y += gardenSonic.vy;
        gardenSonic.x = Math.max(24, Math.min(GARDEN_W - 24, gardenSonic.x));

        const sonicInPond = gardenSonic.x > POND_X1 + 4 && gardenSonic.x < POND_X2 - 4;
        const floorY = sonicInPond ? POND_SURFACE_Y + 4 : GROUND_Y;
        if (gardenSonic.y + 16 >= floorY) {
            gardenSonic.y = floorY - 16;
            gardenSonic.vy = 0;
            gardenSonic.grounded = true;
        }

        if (Math.abs(gardenSonic.vx) > 0.2) {
            gardenSonic.animFrame += 0.12 + Math.abs(gardenSonic.vx) * 0.06;
            gardenSonic.idleTimer = 0;
        } else {
            gardenSonic.idleTimer++;
        }

        // Smooth camera adapting to dynamic widescreen viewport width
        const maxCam = Math.max(0, GARDEN_W - viewW);
        const targetCam = Math.max(0, Math.min(maxCam, gardenSonic.x - viewW * 0.48));
        gardenCamX += (targetCam - gardenCamX) * 0.12;

        // --- 2. BEACH BALL TOY PHYSICS (if owned!) ---
        if (state.toys.includes('ball')) {
            gardenBall.vy += 0.18;
            gardenBall.x += gardenBall.vx;
            gardenBall.y += gardenBall.vy;
            gardenBall.vx *= 0.992;
            const bFloor = (gardenBall.x > POND_X1 && gardenBall.x < POND_X2) ? POND_SURFACE_Y : GROUND_Y;
            if (gardenBall.y + 7 >= bFloor) {
                gardenBall.y = bFloor - 7;
                if (Math.abs(gardenBall.vy) > 1.2) gardenBall.vy = -gardenBall.vy * 0.65;
                else gardenBall.vy = 0;
            }
            if (gardenBall.x < 120) { gardenBall.x = 120; gardenBall.vx = Math.abs(gardenBall.vx) + 0.8; }
            if (gardenBall.x > GARDEN_W - 30) { gardenBall.x = GARDEN_W - 30; gardenBall.vx = -Math.abs(gardenBall.vx) - 0.8; }
            if (Math.hypot(gardenSonic.x - gardenBall.x, (gardenSonic.y + 8) - gardenBall.y) < 18) {
                gardenBall.vx = (gardenSonic.vx || gardenSonic.facing * 2.0) * 1.15;
                gardenBall.vy = -3.4;
                if (audio) audio.sfxPop();
            }
        }

        // --- 3. AUTONOMOUS CHAO AI ---
        const hasRadio = state.toys.includes('radio');
        const hasTV = state.toys.includes('tv');

        for (const ent of gardenChao) {
            ent.animTick++;
            if (ent.heartTimer > 0) ent.heartTimer--;
            const c = ent.data;

            if (c.stage === 'egg') {
                ent.aiState = 'egg';
                ent.y = GROUND_Y;
                continue;
            }

            ent.aiTimer--;

            if (ent.aiState === 'cocoon') {
                ent.vx = 0;
                if (gardenFrame % 12 === 0) spawnGardenFX(ent.x, ent.y - 12, 'star', 2);
                if (ent.aiTimer <= 0) {
                    ent.aiState = 'happy';
                    ent.aiTimer = 110;
                    spawnGardenFX(ent.x, ent.y - 16, 'heart', 8);
                }
                continue;
            }

            if (ent.aiState === 'happy' || ent.aiState === 'eat') {
                ent.vx = 0;
                if (ent.aiState === 'happy' && ent.y < GROUND_Y) {
                    ent.vy += 0.18;
                    ent.y = Math.min(GROUND_Y, ent.y + ent.vy);
                }
                if (ent.aiTimer <= 0) {
                    ent.aiState = 'sit';
                    ent.aiTimer = 60 + Math.floor(Math.random() * 80);
                }
                continue;
            }

            // Pick a new autonomous cute behavior when timer expires!
            if (ent.aiTimer <= 0) {
                const roll = Math.random();
                const inPond = ent.x > POND_X1 + 8 && ent.x < POND_X2 - 8;
                if (inPond && roll < 0.55) {
                    ent.aiState = 'swim';
                    ent.facing = ent.x > (POND_X1 + POND_X2) / 2 ? -1 : 1;
                    ent.vx = ent.facing * (c.swim >= 10 ? 0.58 : 0.30);
                    ent.aiTimer = 90 + Math.floor(Math.random() * 90);
                } else if (c.fly >= 8 && roll < 0.22) {
                    ent.aiState = 'fly';
                    ent.facing = ent.x > GARDEN_W - 140 ? -1 : (ent.x < 160 ? 1 : (Math.random() < 0.5 ? 1 : -1));
                    ent.vx = ent.facing * 0.72;
                    ent.flyTargetY = 120 + Math.random() * 26;
                    ent.aiTimer = 110 + Math.floor(Math.random() * 90);
                } else if (roll < 0.56) {
                    ent.aiState = c.run >= 8 ? 'walk' : 'crawl';
                    // Occasionally wander toward pond, radio, TV, or Sonic!
                    let targetX = 140 + Math.random() * (GARDEN_W - 200);
                    if (hasRadio && Math.random() < 0.22) targetX = 655 + (Math.random() - 0.5) * 35;
                    else if (hasTV && Math.random() < 0.22) targetX = 702 + (Math.random() - 0.5) * 30;
                    else if (Math.random() < 0.28) targetX = gardenSonic.x + (Math.random() - 0.5) * 45;
                    ent.facing = targetX >= ent.x ? 1 : -1;
                    const baseSpd = c.run >= 8 ? (0.48 + Math.min(0.45, c.run * 0.01)) : 0.34;
                    ent.vx = ent.facing * baseSpd;
                    ent.aiTimer = 85 + Math.floor(Math.random() * 120);
                } else if (roll < 0.80) {
                    ent.aiState = 'sit';
                    ent.vx = 0;
                    ent.aiTimer = 90 + Math.floor(Math.random() * 110);
                } else {
                    ent.aiState = 'sleep';
                    ent.vx = 0;
                    ent.aiTimer = 160 + Math.floor(Math.random() * 140);
                }
            }

            // Apply motion per state
            if (ent.aiState === 'fly') {
                ent.x += ent.vx;
                ent.y += (ent.flyTargetY - ent.y) * 0.06 + Math.sin(ent.animTick * 0.14) * 0.4;
                if (ent.aiTimer < 25) ent.flyTargetY = GROUND_Y;
            } else {
                ent.x += ent.vx;
                const inPond = ent.x > POND_X1 + 6 && ent.x < POND_X2 - 6;
                if (inPond) {
                    ent.aiState = 'swim';
                    ent.y += (POND_SURFACE_Y - ent.y) * 0.18;
                    if (Math.abs(ent.vx) < 0.2) ent.vx = ent.facing * 0.35;
                } else {
                    if (ent.aiState === 'swim') ent.aiState = c.run >= 8 ? 'walk' : 'crawl';
                    ent.y += (GROUND_Y - ent.y) * 0.22;
                }
            }

            // Keep inside walkable garden bounds
            if (ent.x < 125) { ent.x = 125; ent.facing = 1; ent.vx = Math.abs(ent.vx); }
            if (ent.x > GARDEN_W - 32) { ent.x = GARDEN_W - 32; ent.facing = -1; ent.vx = -Math.abs(ent.vx); }

            // Cute sleepy Zzzs & boombox dance notes!
            if (ent.aiState === 'sleep' && ent.animTick % 55 === 0) {
                spawnGardenFX(ent.x + 4, ent.y - 14, 'zzz', 1);
            } else if (hasRadio && Math.abs(ent.x - 658) < 55 && ent.aiState === 'sit' && ent.animTick % 50 === 0) {
                spawnGardenFX(ent.x, ent.y - 18, 'note', 1);
            }

            // Bounce Beach Ball when Chao crawl/walk into it!
            if (state.toys.includes('ball') && Math.hypot(ent.x - gardenBall.x, (ent.y - 8) - gardenBall.y) < 15) {
                gardenBall.vx = (ent.facing || 1) * 1.8;
                gardenBall.vy = -2.4;
            }
        }

        // --- 4. UPDATE GARDEN FX ---
        for (let i = gardenFX.length - 1; i >= 0; i--) {
            const p = gardenFX[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life--;
            if (p.life <= 0) gardenFX.splice(i, 1);
        }

        // --- 5. FIND NEAREST INTERACTABLE FOR SONIC ---
        nearestPrompt = null;
        let bestDist = 36;
        for (const ent of gardenChao) {
            const d = Math.abs(gardenSonic.x - ent.x);
            if (d < bestDist) {
                bestDist = d;
                nearestPrompt = {
                    type: 'chao',
                    target: ent,
                    x: ent.x,
                    y: ent.y - 28,
                    label: ent.data.stage === 'egg' ? '[P/E] HATCH EGG' : '[P] PET  [E] CARE'
                };
            }
        }
        if (!nearestPrompt && Math.abs(gardenSonic.x - MARKET_X) < 42) {
            nearestPrompt = { type: 'market', x: MARKET_X, y: GROUND_Y - 76, label: '[E] BLACK MARKET' };
        } else if (!nearestPrompt && Math.abs(gardenSonic.x - WARP_X) < 36) {
            nearestPrompt = { type: 'warp', x: WARP_X, y: GROUND_Y - 70, label: '[E] PLAY EMERALD HILL' };
        }
    }

    // =========================================================================
    // 3B. PRE-BAKED 16-BIT PIXEL ART SCENERY FOR CHAO GARDEN (SA2B / GBA STYLE)
    // =========================================================================
    const bakedScenery = {};
    const gardenButterflies = [
        { x: 255, y: 122, col: '#FFE858', wing: '#FFF8B8', phase: 0.0, speed: 0.35, homeX: 280 },
        { x: 385, y: 130, col: '#FF88C8', wing: '#FFD8EC', phase: 2.1, speed: 0.28, homeX: 390 },
        { x: 525, y: 142, col: '#78E8FF', wing: '#D8F8FF', phase: 4.0, speed: 0.32, homeX: 540 },
        { x: 675, y: 126, col: '#C8A0FF', wing: '#F0E4FF', phase: 1.3, speed: 0.30, homeX: 670 }
    ];

    function makeOff(w, h) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const g = c.getContext('2d');
        g.imageSmoothingEnabled = false;
        return [c, g];
    }

    function pxDot(g, cx, cy, r, col) {
        g.fillStyle = col;
        const r2 = r * r;
        const x0 = Math.floor(cx - r), x1 = Math.ceil(cx + r);
        const y0 = Math.floor(cy - r), y1 = Math.ceil(cy + r);
        for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
                const dx = x - cx, dy = y - cy;
                if (dx * dx + dy * dy <= r2) g.fillRect(x, y, 1, 1);
            }
        }
    }

    function pxEllipse(g, cx, cy, rx, ry, col) {
        g.fillStyle = col;
        const x0 = Math.floor(cx - rx), x1 = Math.ceil(cx + rx);
        const y0 = Math.floor(cy - ry), y1 = Math.ceil(cy + ry);
        for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
                const nx = (x - cx) / rx, ny = (y - cy) / ry;
                if (nx * nx + ny * ny <= 1) g.fillRect(x, y, 1, 1);
            }
        }
    }

    function ensureGardenSceneryBaked() {
        if (bakedScenery.ready) return;
        bakedScenery.ready = true;

        // 1. FLUFFY PIXEL-ART CUMULUS CLOUDS
        {
            const [c, g] = makeOff(66, 26);
            pxEllipse(g, 33, 18, 28, 7, '#B8E0FA');
            pxDot(g, 16, 15, 9, '#D8F2FF');
            pxDot(g, 31, 11, 12, '#D8F2FF');
            pxDot(g, 47, 14, 10, '#D8F2FF');
            pxEllipse(g, 33, 16, 26, 6, '#FFFFFF');
            pxDot(g, 17, 13, 8, '#FFFFFF');
            pxDot(g, 31, 9, 10, '#FFFFFF');
            pxDot(g, 46, 12, 8, '#FFFFFF');
            // Crisp flat cloud base with soft blue shadow
            g.fillStyle = '#B8E0FA';
            g.fillRect(10, 21, 46, 2);
            g.fillStyle = '#D8F2FF';
            g.fillRect(8, 19, 50, 2);
            bakedScenery.cloudBig = c;
        }
        {
            const [c, g] = makeOff(44, 18);
            pxEllipse(g, 22, 12, 18, 5, '#C0E4FA');
            pxDot(g, 13, 10, 6, '#FFFFFF');
            pxDot(g, 22, 7, 7, '#FFFFFF');
            pxDot(g, 31, 10, 6, '#FFFFFF');
            g.fillStyle = '#D8F2FF';
            g.fillRect(7, 13, 30, 2);
            bakedScenery.cloudSmall = c;
        }

        // 2. DISTANT SA2B MARBLE RUIN COLONNADE & CHAO PAVILION GAZEBO
        {
            const [c, g] = makeOff(64, 58);
            // Stepped marble plinth
            g.fillStyle = '#8FAAC8'; g.fillRect(4, 50, 56, 8);
            g.fillStyle = '#C4D8EC'; g.fillRect(6, 48, 52, 4);
            g.fillStyle = '#E8F2FC'; g.fillRect(8, 46, 48, 3);
            // Three fluted columns (right one gracefully broken!)
            const cols = [{ x: 10, h: 34 }, { x: 28, h: 34 }, { x: 46, h: 20 }];
            for (const col of cols) {
                const topY = 46 - col.h;
                g.fillStyle = '#7894B4'; g.fillRect(col.x, topY, 9, col.h);
                g.fillStyle = '#B4CCE4'; g.fillRect(col.x + 1, topY, 7, col.h);
                g.fillStyle = '#E4F0FC'; g.fillRect(col.x + 2, topY, 2, col.h);
                g.fillStyle = '#92AECB'; g.fillRect(col.x + 5, topY, 1, col.h);
                g.fillStyle = '#FFFFFF'; g.fillRect(col.x + 1, topY, 1, col.h);
                // Base & capital
                g.fillStyle = '#DCEAF8'; g.fillRect(col.x - 1, 44, 11, 2);
                if (col.h > 24) {
                    g.fillStyle = '#EBF5FF'; g.fillRect(col.x - 2, topY - 2, 13, 3);
                    g.fillStyle = '#98B2CE'; g.fillRect(col.x - 1, topY + 1, 11, 1);
                }
            }
            // Carved architrave spanning left two columns
            g.fillStyle = '#8AA4C2'; g.fillRect(6, 8, 38, 5);
            g.fillStyle = '#DCEAF8'; g.fillRect(5, 6, 40, 4);
            g.fillStyle = '#FFFFFF'; g.fillRect(5, 6, 40, 1);
            // Draped emerald moss & ivy vines
            g.fillStyle = '#2E8C4C';
            g.fillRect(10, 10, 6, 4); g.fillRect(12, 14, 3, 6); g.fillRect(14, 20, 2, 5);
            g.fillRect(34, 9, 7, 3); g.fillRect(36, 12, 3, 7);
            g.fillRect(47, 25, 6, 3); g.fillRect(50, 28, 3, 5);
            g.fillStyle = '#60C468';
            g.fillRect(11, 10, 4, 2); g.fillRect(35, 9, 4, 2); g.fillRect(48, 25, 3, 2);
            bakedScenery.marbleRuin = c;
        }
        {
            // Distant SA2B Chao Kindergarten Gazebo Dome
            const [c, g] = makeOff(52, 52);
            // Soft white & gold dome
            pxEllipse(g, 26, 20, 18, 12, '#A4C4E4');
            pxEllipse(g, 25, 19, 16, 11, '#E4F2FF');
            pxEllipse(g, 23, 17, 11, 7, '#FFFFFF');
            // Golden finial spire (Chao ball style)
            g.fillStyle = '#C89418'; g.fillRect(25, 4, 2, 6);
            pxDot(g, 25.5, 4, 2.5, '#FCE020');
            g.fillStyle = '#FFF8B0'; g.fillRect(25, 3, 1, 1);
            // Roof rim
            g.fillStyle = '#4888D0'; g.fillRect(6, 20, 40, 3);
            g.fillStyle = '#88C0F8'; g.fillRect(7, 19, 38, 2);
            // Columns
            for (const x of [11, 21, 31, 39]) {
                g.fillStyle = '#8BA8C6'; g.fillRect(x, 23, 3, 22);
                g.fillStyle = '#E8F4FF'; g.fillRect(x, 23, 2, 22);
            }
            g.fillStyle = '#A0BCD8'; g.fillRect(6, 44, 40, 6);
            g.fillStyle = '#DCECF8'; g.fillRect(8, 43, 36, 3);
            bakedScenery.gazebo = c;
        }

        // 3. LUSH 16-BIT HAND-SHADED CHAO FRUIT TREES (2 VARIATIONS!)
        const bakeTree = (fruitPalA, fruitPalB, lean) => {
            const [c, g] = makeOff(80, 92);
            // Curved gnarled trunk with flared roots & 4-tone bark shading
            for (let y = 34; y < 90; y++) {
                const t = (y - 34) / 56;
                const sway = Math.round(Math.sin(t * 2.2) * 2.5 * lean);
                const flare = y > 78 ? Math.floor((y - 78) * 0.85) : 0;
                const halfW = Math.round(5 + t * 2.4) + flare;
                const cx = 40 + sway;
                g.fillStyle = '#3E1E0C'; g.fillRect(cx - halfW - 1, y, halfW * 2 + 2, 1);
                g.fillStyle = '#6A3618'; g.fillRect(cx - halfW, y, halfW * 2, 1);
                g.fillStyle = '#9C5628'; g.fillRect(cx - halfW + 1, y, Math.max(2, halfW * 2 - 4), 1);
                g.fillStyle = '#C87C40'; g.fillRect(cx - halfW + 2, y, Math.max(2, Math.floor(halfW * 0.75)), 1);
                // Vertical bark texture grain
                if (y % 5 < 3) {
                    g.fillStyle = '#522810';
                    g.fillRect(cx + 1, y, 1, 1);
                    g.fillRect(cx - 2, y + 1, 1, 1);
                }
            }
            // Cute root notch & little knothole
            g.fillStyle = '#2A1206';
            g.fillRect(39 + lean, 66, 3, 4);
            g.fillStyle = '#B86E34';
            g.fillRect(38 + lean, 67, 1, 2);
            // Branch forks into canopy
            g.fillStyle = '#5A2C12';
            for (let i = 0; i < 12; i++) {
                g.fillRect(36 - i, 44 - Math.floor(i * 0.7), 5, 4);
                g.fillRect(41 + i, 43 - Math.floor(i * 0.7), 5, 4);
            }

            // Lush multi-clustered emerald canopy (5-tone GBA/Genesis pixel foliage!)
            const puffs = [
                [40, 34, 24], [21, 41, 17], [59, 41, 17],
                [28, 25, 16], [52, 25, 16], [40, 19, 16],
                [14, 34, 11], [66, 34, 11], [31, 45, 13], [49, 45, 13]
            ];
            // Dark pixel outline silhouette
            for (const [x, y, r] of puffs) pxDot(g, x, y, r + 1.4, '#0E3E22');
            // Deep under-canopy shadow
            for (const [x, y, r] of puffs) pxDot(g, x, y + 1, r, '#186432');
            // Mid lush emerald
            for (const [x, y, r] of puffs) pxDot(g, x, y - 1, r * 0.92, '#289844');
            // Sunlit upper leaf clusters
            const brightPuffs = [
                [38, 17, 12], [26, 23, 11], [50, 23, 11],
                [19, 34, 10], [40, 30, 13], [57, 34, 10],
                [30, 39, 9], [49, 39, 9]
            ];
            for (const [x, y, r] of brightPuffs) pxDot(g, x, y, r, '#52CC54');
            // Bright dappled leaf-tip highlights
            const hiPuffs = [
                [36, 13, 6], [24, 19, 5], [48, 19, 5],
                [17, 30, 5], [38, 25, 6], [55, 30, 5]
            ];
            for (const [x, y, r] of hiPuffs) pxDot(g, x, y, r, '#88EC68');
            // Individual crisp pixel leaf sparkles
            g.fillStyle = '#C4FF98';
            for (const [lx, ly] of [[34, 10], [39, 11], [23, 16], [47, 16], [15, 27], [37, 22], [54, 27], [28, 34]]) {
                g.fillRect(lx, ly, 2, 1);
                g.fillRect(lx + 1, ly + 1, 1, 1);
            }
            // Under-leaf shadow scallops for authentic pixel depth
            g.fillStyle = '#124C28';
            for (let sx = 12; sx <= 66; sx += 5) {
                g.fillRect(sx, 48 + (sx % 3), 3, 2);
            }

            // Hand-pixeled SA2B Chao Fruits hanging from boughs!
            const drawFruit = (fx, fy, pal) => {
                // Stem & leaf
                g.fillStyle = '#205818'; g.fillRect(fx + 2, fy - 2, 1, 3);
                g.fillStyle = '#48D048'; g.fillRect(fx + 3, fy - 2, 3, 2);
                g.fillStyle = '#A0F878'; g.fillRect(fx + 4, fy - 2, 1, 1);
                // Teardrop/heart Chao Fruit body with outline & shine
                g.fillStyle = pal.out;
                g.fillRect(fx + 1, fy, 4, 1);
                g.fillRect(fx, fy + 1, 6, 4);
                g.fillRect(fx + 1, fy + 5, 4, 2);
                g.fillRect(fx + 2, fy + 7, 2, 1);
                g.fillStyle = pal.dark;
                g.fillRect(fx + 1, fy + 1, 4, 4);
                g.fillRect(fx + 2, fy + 5, 2, 2);
                g.fillStyle = pal.mid;
                g.fillRect(fx + 1, fy + 1, 3, 3);
                g.fillRect(fx + 2, fy + 4, 2, 2);
                g.fillStyle = pal.hi;
                g.fillRect(fx + 1, fy + 1, 2, 2);
                g.fillStyle = '#FFFFFF';
                g.fillRect(fx + 1, fy + 1, 1, 1);
            };
            drawFruit(18, 42, fruitPalA);
            drawFruit(53, 40, fruitPalB);
            drawFruit(35, 34, fruitPalA);
            return c;
        };
        bakedScenery.treeA = bakeTree(
            { out: '#782808', dark: '#D85818', mid: '#FF8428', hi: '#FFC848' },
            { out: '#784808', dark: '#D89810', mid: '#FCE020', hi: '#FFF898' },
            1
        );
        bakedScenery.treeB = bakeTree(
            { out: '#6C1844', dark: '#C83878', mid: '#FF68A8', hi: '#FFC4E0' },
            { out: '#782808', dark: '#D85818', mid: '#FF8830', hi: '#FFD060' },
            -1
        );

        // 4. CHARMING SA2B CHAO BLACK MARKET COTTAGE & STALL (98x78)
        {
            const [c, g] = makeOff(98, 78);
            // Stone cobble foundation
            g.fillStyle = '#384658'; g.fillRect(9, 70, 80, 8);
            for (let sx = 10; sx < 88; sx += 10) {
                g.fillStyle = '#70849C'; g.fillRect(sx, 71, 9, 6);
                g.fillStyle = '#9EB4CC'; g.fillRect(sx + 1, 71, 7, 2);
            }

            // Wooden cottage walls with vertical plank shading
            g.fillStyle = '#3A1E0E'; g.fillRect(12, 32, 74, 40);
            for (let wx = 14; wx < 84; wx += 6) {
                g.fillStyle = (wx % 12 === 0) ? '#8C4E24' : '#7C421C';
                g.fillRect(wx, 33, 5, 38);
                g.fillStyle = '#B06A34';
                g.fillRect(wx, 33, 1, 38);
            }
            // Corner timber beams
            g.fillStyle = '#542A12';
            g.fillRect(12, 32, 5, 40); g.fillRect(81, 32, 5, 40);
            g.fillStyle = '#A8622E';
            g.fillRect(13, 33, 2, 38); g.fillRect(82, 33, 2, 38);

            // Cozy illuminated interior shop window
            g.fillStyle = '#1E1432'; g.fillRect(20, 38, 58, 22);
            g.fillStyle = '#2D204C'; g.fillRect(21, 39, 56, 19);
            // Warm upper lantern light spill inside stall
            g.fillStyle = '#3C2A62'; g.fillRect(24, 40, 50, 12);
            // Back wooden shelves
            g.fillStyle = '#6A3818'; g.fillRect(21, 47, 56, 2);
            g.fillStyle = '#985626'; g.fillRect(21, 46, 56, 1);
            // Display items on shelf: spotted Chao eggs, bright fruits, star bottle!
            // Left egg (blue spotted)
            g.fillStyle = '#FFFFFF'; g.fillRect(24, 41, 4, 5); g.fillRect(25, 40, 2, 1);
            g.fillStyle = '#48B8FF'; g.fillRect(25, 43, 2, 2);
            // Pink egg
            g.fillStyle = '#FFE4F0'; g.fillRect(30, 41, 4, 5); g.fillRect(31, 40, 2, 1);
            g.fillStyle = '#FF5898'; g.fillRect(31, 43, 2, 2);
            // Golden fruit & green melon on right shelf
            g.fillStyle = '#FCE020'; g.fillRect(63, 42, 4, 4);
            g.fillStyle = '#48D058'; g.fillRect(64, 41, 2, 1);
            g.fillStyle = '#FF6838'; g.fillRect(69, 42, 4, 4);
            g.fillStyle = '#48D058'; g.fillRect(70, 41, 2, 1);
            // Tiny emerald potion bottle
            g.fillStyle = '#58F8B8'; g.fillRect(74, 42, 2, 4);
            g.fillStyle = '#FFFFFF'; g.fillRect(74, 41, 2, 1);

            // Carved wooden shop counter ledge
            g.fillStyle = '#3E1E0C'; g.fillRect(15, 57, 68, 7);
            g.fillStyle = '#C87C38'; g.fillRect(16, 58, 66, 5);
            g.fillStyle = '#F0AE60'; g.fillRect(16, 58, 66, 2);
            // Front counter medallion (golden Ring plaque)
            g.fillStyle = '#522A12'; g.fillRect(42, 64, 14, 7);
            g.fillStyle = '#D89810'; g.fillRect(44, 65, 10, 5);
            g.fillStyle = '#FCE020'; g.fillRect(45, 65, 8, 4);
            g.fillStyle = '#522A12'; g.fillRect(47, 66, 4, 2);

            // Scalloped red-and-cream striped fabric awning
            for (let s = 0; s < 10; s++) {
                const ax = 11 + s * 7.6;
                const isRed = s % 2 === 0;
                g.fillStyle = isRed ? '#C81834' : '#E8DEC8';
                g.fillRect(Math.floor(ax), 29, 8, 9);
                g.fillStyle = isRed ? '#F0304C' : '#FFF8EC';
                g.fillRect(Math.floor(ax), 29, 8, 5);
                // Rounded scalloped bottom tab
                g.fillStyle = isRed ? '#981024' : '#C8BCA4';
                g.fillRect(Math.floor(ax) + 1, 38, 6, 2);
                g.fillRect(Math.floor(ax) + 2, 40, 4, 1);
            }
            // Awning top trim
            g.fillStyle = '#542A12'; g.fillRect(9, 27, 80, 3);
            g.fillStyle = '#FCE020'; g.fillRect(11, 28, 76, 1);

            // Pitched 16-bit scalloped blue-slate gable roof
            for (let row = 0; row < 20; row++) {
                const half = 12 + row * 2;
                const y = 8 + row;
                g.fillStyle = '#1C2C5C';
                g.fillRect(49 - half - 1, y, half * 2 + 2, 1);
                const shCol = row % 4 === 0 ? '#6A94E0' : (row % 4 === 3 ? '#2B4288' : '#4264B4');
                g.fillStyle = shCol;
                g.fillRect(49 - half, y, half * 2, 1);
                // Scallop shingle vertical lines
                g.fillStyle = '#243874';
                const off = (Math.floor(row / 4) % 2) * 3;
                for (let sx = 49 - half + off; sx < 49 + half; sx += 6) {
                    g.fillRect(sx, y, 1, 1);
                }
            }
            // Golden gable trim & peak ornament
            g.fillStyle = '#FCE020';
            g.fillRect(36, 7, 26, 2);
            g.fillStyle = '#FFF8A8';
            g.fillRect(38, 6, 22, 1);
            // Cute Chao-head wooden sign crest on the roof peak!
            pxDot(g, 49, 17, 6.2, '#42200E');
            pxDot(g, 49, 17, 5.2, '#FCE020');
            pxDot(g, 49, 17, 4.0, '#FFF8B0');
            // Tiny gold ring emblem inside crest
            g.fillStyle = '#D88810'; g.fillRect(47, 15, 4, 4);
            g.fillStyle = '#FFF8B0'; g.fillRect(48, 16, 2, 2);
            // Floating Chao-ball finial on very top of roof!
            pxDot(g, 49, 3, 2.5, '#D89810');
            pxDot(g, 49, 3, 1.8, '#FCE020');
            g.fillStyle = '#FFFFFF'; g.fillRect(48, 2, 1, 1);

            // Potted flowers flanking the market entrance!
            for (const px of [4, 86]) {
                g.fillStyle = '#7A3818'; g.fillRect(px, 70, 8, 7);
                g.fillStyle = '#C06430'; g.fillRect(px + 1, 71, 5, 5);
                g.fillStyle = '#A04C20'; g.fillRect(px - 1, 69, 10, 2);
                g.fillStyle = '#289840'; g.fillRect(px + 1, 65, 6, 4);
                g.fillStyle = '#58D860'; g.fillRect(px + 2, 64, 4, 3);
                g.fillStyle = px < 20 ? '#FF68A8' : '#FFE848';
                g.fillRect(px + 1, 64, 2, 2); g.fillRect(px + 5, 65, 2, 2);
                g.fillStyle = '#FFFFFF'; g.fillRect(px + 2, 64, 1, 1);
            }

            // Hanging lanterns on eaves
            for (const lx of [14, 81]) {
                g.fillStyle = '#2C1808'; g.fillRect(lx + 1, 39, 1, 3);
                g.fillStyle = '#583010'; g.fillRect(lx, 42, 3, 5);
                g.fillStyle = '#FFE868'; g.fillRect(lx + 1, 43, 1, 3);
            }
            bakedScenery.market = c;
        }

        // 5. ORNATE SA2B MARBLE WARP ARCHWAY (68x70)
        {
            const [c, g] = makeOff(68, 70);
            // Stepped marble base pedestals
            g.fillStyle = '#526882'; g.fillRect(4, 62, 18, 8); g.fillRect(46, 62, 18, 8);
            g.fillStyle = '#A8C0D8'; g.fillRect(5, 63, 16, 6); g.fillRect(47, 63, 16, 6);
            g.fillStyle = '#E8F2FC'; g.fillRect(6, 63, 14, 2); g.fillRect(48, 63, 14, 2);

            // Fluted marble columns
            for (const cx of [8, 49]) {
                g.fillStyle = '#526882'; g.fillRect(cx, 24, 11, 39);
                g.fillStyle = '#B8CEE4'; g.fillRect(cx + 1, 24, 9, 39);
                g.fillStyle = '#EBF4FC'; g.fillRect(cx + 2, 24, 3, 39);
                g.fillStyle = '#FFFFFF'; g.fillRect(cx + 2, 24, 1, 39);
                g.fillStyle = '#849EB8'; g.fillRect(cx + 6, 24, 1, 39);
                g.fillStyle = '#6C86A2'; g.fillRect(cx + 8, 24, 2, 39);
                // Carved column capitals
                g.fillStyle = '#526882'; g.fillRect(cx - 2, 21, 15, 4);
                g.fillStyle = '#DCEAF8'; g.fillRect(cx - 1, 22, 13, 2);
                g.fillStyle = '#FFFFFF'; g.fillRect(cx - 1, 22, 13, 1);
            }

            // Sculpted semicircular stone arch
            for (let deg = 180; deg <= 360; deg += 1.5) {
                const rad = (deg * Math.PI) / 180;
                const ax = 34 + Math.cos(rad) * 21;
                const ay = 26 + Math.sin(rad) * 18;
                pxDot(g, ax, ay, 5.2, '#526882');
            }
            for (let deg = 180; deg <= 360; deg += 1.5) {
                const rad = (deg * Math.PI) / 180;
                const ax = 34 + Math.cos(rad) * 21;
                const ay = 26 + Math.sin(rad) * 18;
                pxDot(g, ax, ay, 4.1, '#C0D4E8');
                pxDot(g, ax - 0.5, ay - 1, 2.5, '#EEF6FF');
            }
            // Keystone emerald crest at crown of arch
            g.fillStyle = '#4A5E78'; g.fillRect(28, 3, 12, 11);
            g.fillStyle = '#E8F4FF'; g.fillRect(29, 4, 10, 9);
            g.fillStyle = '#FCE020'; g.fillRect(30, 5, 8, 7);
            g.fillStyle = '#18C868'; g.fillRect(32, 6, 4, 5);
            g.fillStyle = '#98FFC8'; g.fillRect(32, 6, 2, 2);

            // Climbing emerald ivy vines on left pillar & arch
            const vines = [
                [9, 54], [11, 50], [10, 46], [12, 41], [11, 36], [13, 31],
                [12, 26], [15, 20], [19, 15], [24, 11], [48, 22], [53, 28], [55, 34]
            ];
            for (const [vx, vy] of vines) {
                g.fillStyle = '#186430'; g.fillRect(vx - 1, vy, 4, 3);
                g.fillStyle = '#3CC050'; g.fillRect(vx, vy, 2, 2);
                g.fillStyle = '#90F878'; g.fillRect(vx, vy, 1, 1);
            }
            bakedScenery.warpArch = c;
        }

        // 6. 16-BIT TEXTURED GARDEN GRASS & MOSAIC EARTH TILE (32x48)
        {
            const [c, g] = makeOff(32, 48);
            // Warm mosaic garden earth base
            g.fillStyle = '#7E4A22'; g.fillRect(0, 6, 32, 42);
            // Soft checkered/cobble pixel pattern (inspired by Sonic Advance / Emerald Hill)
            for (let ty = 10; ty < 48; ty += 8) {
                for (let tx = 0; tx < 32; tx += 8) {
                    const even = ((tx / 8) + (ty / 8)) % 2 === 0;
                    g.fillStyle = even ? '#985E2E' : '#6C3D1A';
                    g.fillRect(tx, ty, 8, 8);
                    g.fillStyle = even ? '#B47640' : '#7E4A22';
                    g.fillRect(tx + 1, ty + 1, 6, 2);
                    g.fillStyle = '#542D12';
                    g.fillRect(tx, ty + 7, 8, 1);
                    g.fillRect(tx + 7, ty, 1, 8);
                }
            }
            // Cast shadow under overhanging grass lip
            g.fillStyle = '#44220C';
            g.fillRect(0, 9, 32, 3);
            // Jagged lush 4-tone overhanging grass blades
            const bladeDepths = [10, 11, 9, 8, 10, 12, 11, 9, 8, 10, 11, 10, 9, 11, 12, 10];
            for (let i = 0; i < 16; i++) {
                const bx = i * 2;
                const d = bladeDepths[i];
                g.fillStyle = '#146228'; g.fillRect(bx, 0, 2, d);
                g.fillStyle = '#289C3C'; g.fillRect(bx, 0, 2, d - 2);
                g.fillStyle = '#50D454'; g.fillRect(bx, 0, 2, Math.max(3, d - 5));
                g.fillStyle = '#9CF878'; g.fillRect(bx, 0, 2, 2);
            }
            // Tiny sunlit grass blades poking up
            g.fillStyle = '#C8FFA0';
            for (const gx of [3, 11, 19, 27]) g.fillRect(gx, 0, 2, 1);
            bakedScenery.groundTile = c;
        }

        // 7. GARDEN BUSH, WHITE PICKET FENCE & FLOWER CLUSTERS
        {
            const [c, g] = makeOff(38, 20);
            const bp = [[10, 13, 7], [19, 10, 9], [28, 13, 7], [15, 14, 6], [23, 14, 6]];
            for (const [x, y, r] of bp) pxDot(g, x, y, r + 1, '#104422');
            for (const [x, y, r] of bp) pxDot(g, x, y, r, '#22843C');
            for (const [x, y, r] of [[10, 11, 5], [19, 8, 6], [27, 11, 5]]) pxDot(g, x, y, r, '#4EC854');
            g.fillStyle = '#98F878';
            g.fillRect(17, 4, 3, 2); g.fillRect(9, 8, 2, 1); g.fillRect(26, 8, 2, 1);
            // Tiny pink berries/buds
            g.fillStyle = '#FF78B0'; g.fillRect(13, 11, 2, 2); g.fillRect(23, 10, 2, 2);
            g.fillStyle = '#FFFFFF'; g.fillRect(13, 11, 1, 1); g.fillRect(23, 10, 1, 1);
            bakedScenery.bush = c;
        }
        {
            const [c, g] = makeOff(32, 18);
            // Horizontal rails
            g.fillStyle = '#9BB4CC'; g.fillRect(0, 6, 32, 3); g.fillRect(0, 13, 32, 3);
            g.fillStyle = '#E8F2FC'; g.fillRect(0, 6, 32, 2); g.fillRect(0, 13, 32, 2);
            // Pointed white pickets
            for (let px = 2; px < 32; px += 8) {
                g.fillStyle = '#7E98B4'; g.fillRect(px, 3, 5, 15);
                g.fillStyle = '#E4EFFA'; g.fillRect(px, 3, 4, 15);
                g.fillStyle = '#FFFFFF'; g.fillRect(px + 1, 1, 2, 17);
                g.fillStyle = '#FFFFFF'; g.fillRect(px, 3, 4, 2);
            }
            bakedScenery.fence = c;
        }

        // 8. UPGRADED PIXEL-ART GARDEN TOYS (DUCK, BOOMBOX, RETRO TV)
        {
            const [c, g] = makeOff(18, 16);
            // Cute shaded Rubber Duck
            pxEllipse(g, 8, 11, 6, 3.8, '#8C5808');
            pxEllipse(g, 8, 11, 5, 3, '#F0B810');
            pxEllipse(g, 7, 10, 4, 2.2, '#FCE020');
            pxDot(g, 11, 6, 3.8, '#8C5808');
            pxDot(g, 11, 6, 3.0, '#FCE020');
            g.fillStyle = '#FFF8A0'; g.fillRect(9, 4, 2, 2);
            // Wing & orange bill & glossy eye
            g.fillStyle = '#D89810'; g.fillRect(5, 10, 4, 2);
            g.fillStyle = '#FF6818'; g.fillRect(14, 6, 3, 2);
            g.fillStyle = '#FFA048'; g.fillRect(14, 6, 2, 1);
            g.fillStyle = '#101830'; g.fillRect(12, 5, 1, 1);
            g.fillStyle = '#FFFFFF'; g.fillRect(12, 4, 1, 1);
            bakedScenery.duck = c;
        }
        {
            const [c, g] = makeOff(26, 20);
            // Detailed 90s Retro Boombox
            g.fillStyle = '#1E293B'; g.fillRect(5, 2, 16, 4);
            g.fillStyle = '#94A3B8'; g.fillRect(6, 3, 14, 2);
            g.fillStyle = '#0F172A'; g.fillRect(1, 5, 24, 14);
            g.fillStyle = '#475569'; g.fillRect(2, 6, 22, 12);
            g.fillStyle = '#64748B'; g.fillRect(2, 6, 22, 2);
            // Left & right circular speaker cones
            for (const sx of [6, 19]) {
                pxDot(g, sx, 12, 3.8, '#0F172A');
                pxDot(g, sx, 12, 2.6, '#334155');
                pxDot(g, sx, 12, 1.2, '#94A3B8');
            }
            // Cassette deck + glowing EQ bars
            g.fillStyle = '#0F172A'; g.fillRect(10, 9, 6, 7);
            g.fillStyle = '#38BDF8'; g.fillRect(11, 10, 4, 2);
            g.fillStyle = '#FCE020'; g.fillRect(11, 13, 1, 2);
            g.fillStyle = '#4ADE80'; g.fillRect(13, 12, 1, 3);
            g.fillStyle = '#FB7185'; g.fillRect(14, 14, 1, 1);
            bakedScenery.radio = c;
        }
        {
            const [c, g] = makeOff(28, 28);
            // Retro wood-grain CRT TV with rabbit-ear antennas!
            g.fillStyle = '#94A3B8';
            g.fillRect(12, 6, 1, 2); g.fillRect(11, 4, 1, 2); g.fillRect(10, 2, 1, 2);
            g.fillRect(15, 6, 1, 2); g.fillRect(16, 4, 1, 2); g.fillRect(17, 2, 1, 2);
            g.fillStyle = '#E2E8F0'; g.fillRect(9, 1, 2, 2); g.fillRect(17, 1, 2, 2);
            // Wooden cabinet
            g.fillStyle = '#3E1E0C'; g.fillRect(2, 8, 24, 18);
            g.fillStyle = '#8C4C22'; g.fillRect(3, 9, 22, 16);
            g.fillStyle = '#B86E38'; g.fillRect(3, 9, 22, 2);
            // Legs
            g.fillStyle = '#2C1408'; g.fillRect(5, 26, 3, 2); g.fillRect(20, 26, 3, 2);
            // CRT bevel & knobs
            g.fillStyle = '#1E293B'; g.fillRect(5, 11, 15, 12);
            g.fillStyle = '#FCE020'; g.fillRect(21, 12, 2, 2);
            g.fillStyle = '#CBD5E1'; g.fillRect(21, 16, 2, 2);
            g.fillStyle = '#334155'; g.fillRect(21, 20, 3, 2);
            bakedScenery.tv = c;
        }
    }

    function drawGarden(ctx, sonicSprites) {
        ensureChaoSpritesBaked();
        ensureGardenSceneryBaked();
        const VIEW_W = ctx.canvas.width || 400;
        const VIEW_H = 224;

        // 1. DREAMY 16-BIT SA2B NEUTRAL CHAO GARDEN SKY
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 165);
        skyGrad.addColorStop(0, '#2B8CF0');
        skyGrad.addColorStop(0.38, '#5CC0FF');
        skyGrad.addColorStop(0.75, '#A8E8FF');
        skyGrad.addColorStop(1, '#ECFCFF');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);

        // Warm sun glow in upper right
        const sunX = VIEW_W - 60;
        ctx.fillStyle = 'rgba(255, 250, 205, 0.25)';
        ctx.beginPath(); ctx.arc(sunX, 34, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 252, 225, 0.45)';
        ctx.beginPath(); ctx.arc(sunX, 34, 18, 0, Math.PI * 2); ctx.fill();

        // Fluffy pixel-art drifting clouds (2 parallax speeds!)
        const cShiftFar = -(gardenCamX * 0.08 + gardenFrame * 0.06) % 240;
        const cFarCount = Math.ceil(VIEW_W / 240) + 2;
        for (let i = -1; i < cFarCount; i++) {
            const cx = Math.floor(cShiftFar + i * 240);
            ctx.drawImage(bakedScenery.cloudSmall, cx + 125, 36);
        }
        const cShiftNear = -(gardenCamX * 0.14 + gardenFrame * 0.11) % 280;
        const cNearCount = Math.ceil(VIEW_W / 280) + 2;
        for (let i = -1; i < cNearCount; i++) {
            const cx = Math.floor(cShiftNear + i * 280);
            ctx.drawImage(bakedScenery.cloudBig, cx + 18, 16);
        }

        // Far misty lavender-azure mountain silhouettes
        const mtShift = -(gardenCamX * 0.16) % 260;
        const mtCount = Math.ceil(VIEW_W / 260) + 2;
        for (let i = -1; i < mtCount; i++) {
            const mx = Math.floor(mtShift + i * 260);
            ctx.fillStyle = '#8CCAE8';
            ctx.beginPath();
            ctx.moveTo(mx, 165);
            ctx.lineTo(mx + 62, 92);
            ctx.lineTo(mx + 128, 142);
            ctx.lineTo(mx + 190, 84);
            ctx.lineTo(mx + 260, 165);
            ctx.closePath();
            ctx.fill();
            // Sunlit mountain ridge highlight
            ctx.fillStyle = '#B8E4F8';
            ctx.beginPath();
            ctx.moveTo(mx + 62, 92);
            ctx.lineTo(mx + 82, 118);
            ctx.lineTo(mx + 56, 128);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(mx + 190, 84);
            ctx.lineTo(mx + 216, 118);
            ctx.lineTo(mx + 184, 124);
            ctx.closePath();
            ctx.fill();
        }

        // Mid-ground Lush Terraced Hills + SA2B Marble Ruins & Chao Gazebo!
        const hillShift = -(gardenCamX * 0.28) % 260;
        const hillCount = Math.ceil(VIEW_W / 260) + 2;
        for (let i = -1; i < hillCount; i++) {
            const hx = Math.floor(hillShift + i * 260);
            // Back emerald hill
            ctx.fillStyle = '#3DA262';
            ctx.beginPath();
            ctx.arc(hx + 68, 176, 78, Math.PI, 0);
            ctx.fill();
            // Sunlit crest rim
            ctx.fillStyle = '#58BE72';
            ctx.beginPath();
            ctx.arc(hx + 68, 176, 74, Math.PI * 1.08, Math.PI * 1.92);
            ctx.fill();
            // Marble Ruins perched on left hill
            ctx.drawImage(bakedScenery.marbleRuin, hx + 38, 66);

            // Second bright meadow hill + Chao Kindergarten Gazebo
            ctx.fillStyle = '#4EB86C';
            ctx.beginPath();
            ctx.arc(hx + 196, 178, 68, Math.PI, 0);
            ctx.fill();
            ctx.fillStyle = '#72D880';
            ctx.beginPath();
            ctx.arc(hx + 196, 178, 64, Math.PI * 1.1, Math.PI * 1.9);
            ctx.fill();
            ctx.drawImage(bakedScenery.gazebo, hx + 170, 72);
        }

        // Rolling near-background garden hedge line
        const hedgeShift = -(gardenCamX * 0.45) % 90;
        const hedgeCount = Math.ceil(VIEW_W / 90) + 2;
        for (let i = -1; i < hedgeCount; i++) {
            const bx = Math.floor(hedgeShift + i * 90);
            ctx.fillStyle = '#267E44';
            ctx.beginPath();
            ctx.arc(bx + 20, 178, 22, Math.PI, 0);
            ctx.arc(bx + 54, 178, 26, Math.PI, 0);
            ctx.arc(bx + 80, 178, 18, Math.PI, 0);
            ctx.fill();
            ctx.fillStyle = '#38A254';
            ctx.beginPath();
            ctx.arc(bx + 20, 178, 18, Math.PI, 0);
            ctx.arc(bx + 54, 178, 22, Math.PI, 0);
            ctx.fill();
        }

        // --- WORLD SPACE OBJECTS ---
        ctx.save();
        ctx.translate(-Math.floor(gardenCamX), 0);

        // 2. CLIFFSIDE MOSSY WATERFALL POURING INTO THE POND!
        const wfX = 524;
        // Rocky cliff backing behind waterfall
        ctx.fillStyle = '#52687C';
        ctx.fillRect(wfX - 18, 108, 56, 72);
        ctx.fillStyle = '#708A9E';
        ctx.fillRect(wfX - 14, 110, 48, 68);
        // Mossy grass cap on waterfall cliff
        ctx.fillStyle = '#289844';
        ctx.fillRect(wfX - 20, 102, 60, 10);
        ctx.fillStyle = '#68E064';
        ctx.fillRect(wfX - 18, 102, 56, 4);
        // Cascading crystal waterfall stream
        ctx.fillStyle = '#38B8F8';
        ctx.fillRect(wfX - 2, 106, 26, 74);
        ctx.fillStyle = '#74D8FF';
        ctx.fillRect(wfX + 2, 106, 18, 74);
        ctx.fillStyle = '#D8F8FF';
        const wfScroll = Math.floor(gardenFrame * 0.9) % 14;
        for (let wy = 106 + wfScroll; wy < 176; wy += 14) {
            ctx.fillRect(wfX + 3, wy, 4, 7);
            ctx.fillRect(wfX + 10, ((wy + 5 - 106) % 70) + 106, 5, 6);
            ctx.fillRect(wfX + 17, ((wy + 10 - 106) % 70) + 106, 3, 5);
        }
        // White foam crest at top & churning mist splash at bottom
        const mistPulse = Math.sin(gardenFrame * 0.2) * 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(wfX - 2, 106, 26, 3);
        ctx.beginPath();
        ctx.arc(wfX + 2, GROUND_Y + 2, 6 + mistPulse * 0.4, 0, Math.PI * 2);
        ctx.arc(wfX + 11, GROUND_Y + 1, 8 - mistPulse * 0.4, 0, Math.PI * 2);
        ctx.arc(wfX + 20, GROUND_Y + 2, 6 + mistPulse * 0.3, 0, Math.PI * 2);
        ctx.fill();

        // 3. STORYBOOK GARDEN WHITE PICKET FENCE & SHRUBS
        for (let fx = 216; fx < 430; fx += 32) {
            ctx.drawImage(bakedScenery.fence, fx, GROUND_Y - 18);
        }
        ctx.drawImage(bakedScenery.bush, 224, GROUND_Y - 19);
        ctx.drawImage(bakedScenery.bush, 344, GROUND_Y - 19);
        ctx.drawImage(bakedScenery.bush, 636, GROUND_Y - 19);
        ctx.drawImage(bakedScenery.bush, 718, GROUND_Y - 19);

        // 4. LUSH 16-BIT CHAO FRUIT TREES!
        ctx.drawImage(bakedScenery.treeA, 288 - 40, GROUND_Y - 88);
        ctx.drawImage(bakedScenery.treeB, 404 - 40, GROUND_Y - 88);
        ctx.drawImage(bakedScenery.treeA, 676 - 40, GROUND_Y - 88);

        // 5. ORNATE MARBLE WARP ARCH (BACK TO EMERALD HILL ZONE!)
        // Swirling animated portal inside archway
        const portalGrad = ctx.createLinearGradient(WARP_X, GROUND_Y - 56, WARP_X, GROUND_Y);
        portalGrad.addColorStop(0, '#1848C8');
        portalGrad.addColorStop(0.5, '#38A0FF');
        portalGrad.addColorStop(1, '#98E8FF');
        ctx.fillStyle = portalGrad;
        ctx.beginPath();
        ctx.arc(WARP_X, GROUND_Y - 40, 17, Math.PI, 0);
        ctx.lineTo(WARP_X + 17, GROUND_Y);
        ctx.lineTo(WARP_X - 17, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        // Swirling light ribbons & rising sparkles inside portal
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        const swirlY = (gardenFrame * 0.8) % 36;
        ctx.fillRect(WARP_X - 11, GROUND_Y - 8 - swirlY, 22, 3);
        ctx.fillRect(WARP_X - 8, GROUND_Y - 8 - ((swirlY + 18) % 36), 16, 2);
        ctx.fillStyle = '#FFFFFF';
        for (let m = 0; m < 4; m++) {
            const mx = WARP_X - 9 + ((m * 7 + Math.floor(gardenFrame * 0.25)) % 18);
            const my = GROUND_Y - 4 - ((gardenFrame + m * 13) % 44);
            ctx.fillRect(mx, my, 2, 2);
        }
        ctx.drawImage(bakedScenery.warpArch, WARP_X - 34, GROUND_Y - 68);

        // 6. CHARMING SA2B CHAO BLACK MARKET COTTAGE!
        ctx.drawImage(bakedScenery.market, MARKET_X - 49, GROUND_Y - 76);
        // Animated cute Chao Shopkeeper peeking & bobbing behind the counter!
        {
            const bob = (gardenFrame % 36 < 18) ? 0 : 1;
            const skX = MARKET_X;
            const skY = GROUND_Y - 21 + bob;
            // Mini Chao head + red shopkeeper bow + smiling eyes
            ctx.fillStyle = '#183868'; ctx.fillRect(skX - 5, skY - 6, 10, 8);
            ctx.fillStyle = '#B8ECFF'; ctx.fillRect(skX - 4, skY - 5, 8, 6);
            ctx.fillStyle = '#101830'; ctx.fillRect(skX - 2, skY - 3, 1, 2); ctx.fillRect(skX + 2, skY - 3, 1, 2);
            ctx.fillStyle = '#FF90B0'; ctx.fillRect(skX - 3, skY - 1, 1, 1); ctx.fillRect(skX + 3, skY - 1, 1, 1);
            // Tiny shopkeeper visor/hat & yellow floating Chao ball
            ctx.fillStyle = '#E02038'; ctx.fillRect(skX - 4, skY - 7, 8, 2);
            ctx.fillStyle = '#FCE020'; ctx.fillRect(skX - 1, skY - 10, 2, 2);
            // Warm lantern glow pulse on eaves
            const glowA = 0.22 + Math.sin(gardenFrame * 0.12) * 0.08;
            ctx.fillStyle = `rgba(255, 232, 104, ${glowA.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(MARKET_X - 34, GROUND_Y - 32, 8, 0, Math.PI * 2);
            ctx.arc(MARKET_X + 33, GROUND_Y - 32, 8, 0, Math.PI * 2);
            ctx.fill();
        }

        // 7. LUSH 16-BIT MOSAIC MEADOW GROUND + CRYSTAL SWIMMING POND!
        // Tile grass & mosaic soil across left & right banks
        for (let gx = 0; gx < POND_X1; gx += 32) {
            const w = Math.min(32, POND_X1 - gx);
            ctx.drawImage(bakedScenery.groundTile, 0, 0, w, 48, gx, GROUND_Y, w, 48);
        }
        for (let gx = POND_X2; gx < GARDEN_W; gx += 32) {
            const w = Math.min(32, GARDEN_W - gx);
            ctx.drawImage(bakedScenery.groundTile, 0, 0, w, 48, gx, GROUND_Y, w, 48);
        }

        // Blooming pixel wildflowers & grass tufts along the meadow
        const flowerSpots = [108, 214, 248, 326, 368, 434, 650, 696, 734];
        for (let i = 0; i < flowerSpots.length; i++) {
            const fx = flowerSpots[i];
            const sway = (gardenFrame % 50 < 25) ? 0 : 1;
            const petal = i % 3 === 0 ? '#FF78B4' : (i % 3 === 1 ? '#FFE848' : '#80D8FF');
            // Stem & leaves
            ctx.fillStyle = '#208834';
            ctx.fillRect(fx, GROUND_Y - 5, 1, 5);
            ctx.fillRect(fx - 2, GROUND_Y - 3, 2, 1);
            ctx.fillRect(fx + 1, GROUND_Y - 2, 2, 1);
            // Blossoms
            ctx.fillStyle = petal;
            ctx.fillRect(fx - 1 + sway, GROUND_Y - 7, 3, 3);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(fx + sway, GROUND_Y - 6, 1, 1);
        }

        // Crystal Swimming Pond basin with depth gradient & animated caustics
        const pondGrad = ctx.createLinearGradient(0, GROUND_Y + 2, 0, VIEW_H);
        pondGrad.addColorStop(0, '#6CE4FF');
        pondGrad.addColorStop(0.22, '#34B4F2');
        pondGrad.addColorStop(0.6, '#187CD0');
        pondGrad.addColorStop(1, '#104E98');
        ctx.fillStyle = pondGrad;
        ctx.fillRect(POND_X1, GROUND_Y + 2, POND_X2 - POND_X1, VIEW_H - GROUND_Y);

        // Sparkling top waterline & drifting water caustics
        ctx.fillStyle = '#D8FAFF';
        ctx.fillRect(POND_X1, GROUND_Y + 2, POND_X2 - POND_X1, 2);
        const rip = (gardenFrame >> 2) % 24;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        for (let rx = POND_X1 + 6 + rip; rx < POND_X2 - 14; rx += 26) {
            ctx.fillRect(rx, GROUND_Y + 6, 10, 2);
            ctx.fillRect(rx - 5, GROUND_Y + 13, 7, 1);
        }
        ctx.fillStyle = 'rgba(136, 232, 255, 0.32)';
        for (let rx = POND_X1 + 14 + ((24 - rip) % 24); rx < POND_X2 - 18; rx += 30) {
            ctx.fillRect(rx, GROUND_Y + 22, 14, 2);
            ctx.fillRect(rx + 4, GROUND_Y + 32, 10, 2);
        }

        // Floating pixel lily pads & pink lotus blossoms on the pond!
        for (const lp of [{ x: 486, lotus: true }, { x: 598, lotus: false }]) {
            const ly = GROUND_Y + 3 + Math.round(Math.sin(gardenFrame * 0.08 + lp.x) * 0.8);
            ctx.fillStyle = '#14662C'; ctx.fillRect(lp.x - 8, ly + 1, 16, 4);
            ctx.fillStyle = '#34B44C'; ctx.fillRect(lp.x - 7, ly, 14, 3);
            ctx.fillStyle = '#78E870'; ctx.fillRect(lp.x - 5, ly, 7, 1);
            // Notch in lily pad
            ctx.fillStyle = '#34B4F2'; ctx.fillRect(lp.x + 3, ly + 1, 4, 1);
            if (lp.lotus) {
                ctx.fillStyle = '#FF68A8'; ctx.fillRect(lp.x - 3, ly - 3, 6, 3);
                ctx.fillStyle = '#FFC8E4'; ctx.fillRect(lp.x - 2, ly - 4, 4, 2);
                ctx.fillStyle = '#FCE020'; ctx.fillRect(lp.x - 1, ly - 2, 2, 1);
            }
        }

        // Mossy shoreline stones & cattail reeds framing both pond banks!
        for (const sx of [POND_X1 - 6, POND_X2 - 6]) {
            ctx.fillStyle = '#4A5E74'; ctx.fillRect(sx, GROUND_Y - 2, 12, 8);
            ctx.fillStyle = '#8AA0B8'; ctx.fillRect(sx + 1, GROUND_Y - 1, 10, 5);
            ctx.fillStyle = '#C8DCEB'; ctx.fillRect(sx + 2, GROUND_Y - 1, 6, 2);
            // Shoreline reeds
            const rx = sx < 500 ? sx - 4 : sx + 12;
            ctx.fillStyle = '#207C34';
            ctx.fillRect(rx, GROUND_Y - 14, 2, 15);
            ctx.fillRect(rx + 3, GROUND_Y - 10, 1, 11);
            ctx.fillStyle = '#7C3E18';
            ctx.fillRect(rx - 1, GROUND_Y - 16, 4, 5);
        }

        // 8. OWNED GARDEN TOYS (UPGRADED PIXEL SPRITES!)
        if (state.toys.includes('duck')) {
            const dx = Math.floor(550 + Math.sin(gardenFrame * 0.03) * 24);
            const dy = Math.floor(POND_SURFACE_Y - 12 + Math.sin(gardenFrame * 0.1) * 1.2);
            // Gentle water ripple ring around duck
            ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
            ctx.fillRect(dx - 8, POND_SURFACE_Y + 1, 16, 1);
            ctx.drawImage(bakedScenery.duck, dx - 9, dy);
        }
        if (state.toys.includes('radio')) {
            const rx = 656;
            const pulse = (gardenFrame % 16 < 8) ? 1 : 0;
            ctx.drawImage(bakedScenery.radio, rx - 13, GROUND_Y - 19 - pulse);
        }
        if (state.toys.includes('tv')) {
            const tvx = 706;
            ctx.drawImage(bakedScenery.tv, tvx - 14, GROUND_Y - 27);
            // Animated pixel mini-show glowing on CRT screen!
            ctx.fillStyle = gardenFrame % 36 < 18 ? '#58D8FF' : '#90F0B8';
            ctx.fillRect(tvx - 8, GROUND_Y - 15, 13, 10);
            ctx.fillStyle = '#FCE020';
            ctx.fillRect(tvx - 7, GROUND_Y - 8, 11, 3);
            ctx.fillStyle = '#FF4888';
            ctx.fillRect(tvx - 6 + Math.floor((gardenFrame * 0.25) % 8), GROUND_Y - 12, 3, 3);
        }
        if (state.toys.includes('ball')) {
            const bx = Math.floor(gardenBall.x);
            const by = Math.floor(gardenBall.y);
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FF3858';
            ctx.beginPath();
            ctx.arc(bx, by, 7, (gardenFrame * 0.08) % (Math.PI * 2), (gardenFrame * 0.08 + 1.5) % (Math.PI * 2));
            ctx.lineTo(bx, by); ctx.fill();
            ctx.fillStyle = '#2878F8';
            ctx.beginPath();
            ctx.arc(bx, by, 7, (gardenFrame * 0.08 + 3.1) % (Math.PI * 2), (gardenFrame * 0.08 + 4.6) % (Math.PI * 2));
            ctx.lineTo(bx, by); ctx.fill();
            ctx.fillStyle = '#FCE020';
            ctx.beginPath();
            ctx.arc(bx, by, 7, (gardenFrame * 0.08 + 4.6) % (Math.PI * 2), (gardenFrame * 0.08 + 5.7) % (Math.PI * 2));
            ctx.lineTo(bx, by); ctx.fill();
            ctx.strokeStyle = '#183868';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.stroke();
            // Glossy shine dot
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(bx - 3, by - 4, 2, 2);
        }

        // Ambient fluttering pastel garden butterflies!
        for (const bf of gardenButterflies) {
            const bfx = Math.floor(bf.homeX + Math.sin(gardenFrame * 0.015 * bf.speed * 3 + bf.phase) * 42);
            const bfy = Math.floor(bf.y + Math.sin(gardenFrame * 0.09 + bf.phase) * 7);
            const flap = (gardenFrame + Math.floor(bf.phase * 10)) % 10 < 5;
            ctx.fillStyle = bf.col;
            if (flap) {
                ctx.fillRect(bfx - 2, bfy - 1, 2, 2);
                ctx.fillRect(bfx + 1, bfy - 1, 2, 2);
                ctx.fillStyle = bf.wing;
                ctx.fillRect(bfx - 1, bfy - 1, 1, 1);
                ctx.fillRect(bfx + 1, bfy - 1, 1, 1);
            } else {
                ctx.fillRect(bfx - 1, bfy - 2, 3, 2);
            }
            ctx.fillStyle = '#201830';
            ctx.fillRect(bfx, bfy, 1, 2);
        }

        // 9. RENDER ALL CHAO!
        for (const ent of gardenChao) {
            const c = ent.data;
            const palKey = getPaletteKey(c);
            const sprites = bakedChao[palKey] || bakedChao.normal;
            const ex = Math.floor(ent.x);
            const ey = Math.floor(ent.y);

            // Soft shadow on grass
            if (ent.aiState !== 'swim') {
                ctx.fillStyle = 'rgba(16, 48, 32, 0.25)';
                ctx.fillRect(ex - 7, GROUND_Y - 1, 14, 3);
            }

            if (ent.aiState === 'cocoon') {
                // Shimmering SA2B Evolution Cocoon!
                const glow = Math.sin(gardenFrame * 0.3) * 2;
                ctx.fillStyle = '#FFF0A0';
                ctx.beginPath();
                ctx.ellipse(ex, ey - 12, 10 + glow * 0.4, 13 + glow * 0.4, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#FF90C8';
                ctx.beginPath();
                ctx.ellipse(ex, ey - 12, 7, 10, 0, 0, Math.PI * 2);
                ctx.fill();
                continue;
            }

            let pose = 'sit';
            if (ent.aiState === 'egg') {
                const near = Math.abs(gardenSonic.x - ent.x) < 34;
                pose = (near || gardenFrame % 90 < 14) && (gardenFrame % 12 < 6) ? 'eggWiggle' : 'egg';
            } else if (ent.aiState === 'crawl') {
                pose = (Math.floor(ent.animTick / 12) % 2 === 0) ? 'crawl0' : 'crawl1';
            } else if (ent.aiState === 'walk') {
                pose = (Math.floor(ent.animTick / 10) % 2 === 0) ? 'walk0' : 'walk1';
            } else if (ent.aiState === 'sleep') {
                pose = (Math.floor(ent.animTick / 26) % 2 === 0) ? 'sleep0' : 'sleep1';
            } else if (ent.aiState === 'swim') {
                pose = (Math.floor(ent.animTick / 12) % 2 === 0) ? 'swim0' : 'swim1';
            } else if (ent.aiState === 'fly') {
                pose = (Math.floor(ent.animTick / 6) % 2 === 0) ? 'fly0' : 'fly1';
            } else if (ent.aiState === 'eat') {
                pose = (Math.floor(ent.animTick / 10) % 2 === 0) ? 'eat0' : 'eat1';
            } else if (ent.aiState === 'happy') {
                pose = 'happy';
            }

            const spr = sprites[pose] || sprites.sit;
            const scale = c.stage === 'adult' ? 1.15 : 1.0;

            ctx.save();
            ctx.translate(ex, ey);
            ctx.scale(ent.facing * scale, scale);
            ctx.drawImage(spr, -11, -24);

            // Wearable Hat!
            if (c.stage !== 'egg' && c.hat && bakedHats[c.hat] && ent.aiState !== 'sleep') {
                const hatY = ent.aiState === 'fly' ? -21 : -20;
                ctx.drawImage(bakedHats[c.hat], -7, hatY);
            }

            // Hero Halo / Dark Spike aura for evolved or aligned Chao!
            if (c.stage !== 'egg' && ent.aiState !== 'sleep' && ent.aiState !== 'happy') {
                if (c.alignment >= 35) {
                    // Glowing Golden Hero Halo!
                    ctx.strokeStyle = '#FFE848';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.ellipse(0, -24 + Math.sin(gardenFrame * 0.1) * 1, 6, 2, 0, 0, Math.PI * 2);
                    ctx.stroke();
                } else if (c.alignment <= -35) {
                    // Floating Dark Spiky Crest!
                    ctx.fillStyle = '#FF3060';
                    const dy = -25 + Math.sin(gardenFrame * 0.12) * 1;
                    ctx.fillRect(-1, dy - 3, 2, 6);
                    ctx.fillRect(-3, dy - 1, 6, 2);
                }
            }
            ctx.restore();

            // Cute bobbing floating heart directly above a petted Chao's head!
            if (ent.heartTimer > 0 && c.stage !== 'egg') {
                const hx = ex;
                const hy = ey - 31 - Math.round(Math.sin(gardenFrame * 0.18) * 1.5);
                // Crisp dark outline + bright pink heart + glossy highlight pixel
                ctx.fillStyle = '#581030';
                ctx.fillRect(hx - 4, hy - 3, 3, 4);
                ctx.fillRect(hx + 1, hy - 3, 3, 4);
                ctx.fillRect(hx - 3, hy - 4, 2, 1);
                ctx.fillRect(hx + 1, hy - 4, 2, 1);
                ctx.fillRect(hx - 3, hy + 1, 6, 2);
                ctx.fillRect(hx - 2, hy + 3, 4, 1);
                ctx.fillRect(hx - 1, hy + 4, 2, 1);
                ctx.fillStyle = '#FF3880';
                ctx.fillRect(hx - 3, hy - 3, 2, 3);
                ctx.fillRect(hx + 1, hy - 3, 2, 3);
                ctx.fillRect(hx - 3, hy - 1, 6, 2);
                ctx.fillRect(hx - 2, hy + 1, 4, 1);
                ctx.fillRect(hx - 1, hy + 2, 2, 1);
                ctx.fillStyle = '#FFC0DC';
                ctx.fillRect(hx - 2, hy - 2, 1, 1);
            }

            // Subtle floating Chao name tag when Sonic is close (skip if prompt or heart is active above this Chao)
            if (Math.abs(gardenSonic.x - ent.x) < 65 && ent.heartTimer <= 0 && !(nearestPrompt && nearestPrompt.target === ent)) {
                ctx.font = '6px "Press Start 2P", monospace';
                ctx.textBaseline = 'top';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#081028';
                ctx.fillText(c.name, ex + 1, ey - 31);
                ctx.fillStyle = c.stage === 'adult' ? '#FCE020' : '#FFFFFF';
                ctx.fillText(c.name, ex, ey - 32);
                ctx.textAlign = 'left';
            }
        }

        // 8. RENDER SONIC WALKING IN THE CHAO GARDEN!
        if (sonicSprites && sonicSprites.sonicIdle) {
            const sx = Math.floor(gardenSonic.x);
            const sy = Math.floor(gardenSonic.y);
            ctx.save();
            ctx.translate(sx, sy);
            ctx.scale(gardenSonic.facing, 1);
            let sSpr = sonicSprites.sonicIdle;
            const spd = Math.abs(gardenSonic.vx);
            if (!gardenSonic.grounded) {
                sSpr = sonicSprites.sonicBall[Math.floor(gardenFrame / 2) % sonicSprites.sonicBall.length];
                ctx.drawImage(sSpr, -13, -10);
            } else {
                if (gardenSonic.crouching) sSpr = sonicSprites.sonicCrouch;
                else if (spd > 0.2) sSpr = sonicSprites.sonicWalk[Math.floor(gardenSonic.animFrame) % sonicSprites.sonicWalk.length];
                else if (gardenSonic.idleTimer > 150) sSpr = sonicSprites.sonicWait[Math.floor(gardenFrame / 14) % sonicSprites.sonicWait.length];
                else if (gardenSonic.idleTimer > 30 && gardenFrame % 180 < 7) sSpr = sonicSprites.sonicIdleBlink;
                ctx.drawImage(sSpr, -20, -24);
            }
            ctx.restore();
        }

        // 9. RENDER GARDEN PARTICLES (Hearts, Zzzs, Music Notes, Sparkles!)
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';
        for (const p of gardenFX) {
            if (p.kind === 'heart') {
                ctx.fillStyle = '#FF4888';
                ctx.fillRect(p.x - 2, p.y - 2, 2, 2);
                ctx.fillRect(p.x + 1, p.y - 2, 2, 2);
                ctx.fillRect(p.x - 2, p.y, 5, 2);
                ctx.fillRect(p.x - 1, p.y + 2, 3, 1);
            } else if (p.kind === 'zzz') {
                ctx.fillStyle = '#FFFFFF';
                ctx.fillText('z', p.x, p.y);
            } else if (p.kind === 'note') {
                ctx.fillStyle = '#FCE020';
                ctx.fillText('♪', p.x, p.y);
            } else {
                ctx.fillStyle = p.life % 4 < 2 ? '#FCE020' : '#FFFFFF';
                ctx.fillRect(p.x, p.y, 3, 3);
            }
        }
        ctx.textAlign = 'left';

        // 10. INTERACTION PROMPT BUBBLE ABOVE NEAREST CHAO / SHOP / WARP!
        const hidePromptForHeart = nearestPrompt && nearestPrompt.type === 'chao' && nearestPrompt.target && nearestPrompt.target.heartTimer > 50;
        if (nearestPrompt && !hidePromptForHeart && !isAnyModalOpen()) {
            const px = Math.floor(nearestPrompt.x);
            const py = Math.floor(nearestPrompt.y - 10 + Math.sin(gardenFrame * 0.12) * 2);
            ctx.font = '6px "Press Start 2P", monospace';
            ctx.textBaseline = 'middle';
            const tw = ctx.measureText(nearestPrompt.label).width + 10;
            ctx.fillStyle = 'rgba(10, 18, 44, 0.90)';
            ctx.fillRect(px - tw / 2, py - 7, tw, 14);
            ctx.strokeStyle = '#FCE020';
            ctx.lineWidth = 1;
            ctx.strokeRect(px - tw / 2, py - 7, tw, 14);
            ctx.fillStyle = '#FCE020';
            ctx.textAlign = 'center';
            ctx.fillText(nearestPrompt.label, px, py + 1);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
        }

        ctx.restore();

        // --- SCREEN-SPACE CHAO GARDEN HUD ---
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.textBaseline = 'top';
        const drawHudTxt = (txt, x, y, col) => {
            ctx.fillStyle = '#081028';
            ctx.fillText(txt, x + 1, y + 1);
            ctx.fillStyle = col;
            ctx.fillText(txt, x, y);
        };
        drawHudTxt('CHAO GARDEN', 10, 8, '#FCE020');
        drawHudTxt(`BANK: ${state.user ? state.user.rings : 0} RINGS`, 10, 20, '#FFFFFF');
        drawHudTxt(`CHAO: ${state.chao.length}/8`, 10, 32, '#B8ECFF');
        ctx.textAlign = 'right';
        drawHudTxt('P: PET  E/CLICK: CARE', VIEW_W - 10, 8, '#E0F2FE');
        ctx.textAlign = 'left';
    }

    function petNearestChao(audio) {
        if (isAnyModalOpen()) return false;
        let ent = (nearestPrompt && nearestPrompt.type === 'chao') ? nearestPrompt.target : null;
        if (!ent) {
            let best = 42;
            for (const candidate of gardenChao) {
                const d = Math.abs(gardenSonic.x - candidate.x);
                if (d < best) {
                    best = d;
                    ent = candidate;
                }
            }
        }
        if (!ent) return false;

        // Sonic turns toward the Chao and crouches gently to pet it
        gardenSonic.facing = ent.x >= gardenSonic.x ? 1 : -1;
        gardenSonic.vx *= 0.2;
        gardenSonic.petTimer = 18;

        if (ent.data.stage === 'egg') {
            if (audio && audio.sfxPet) audio.sfxPet();
            interactChao(ent.id, 'hatch');
            return true;
        }

        // Instant joyful heart reaction without opening any modal!
        ent.aiState = 'happy';
        ent.aiTimer = 100;
        ent.heartTimer = 105;
        ent.vx = 0;
        ent.facing = gardenSonic.x >= ent.x ? 1 : -1;
        if (ent.y >= GROUND_Y - 1) ent.y -= 6;
        spawnGardenFX(ent.x, ent.y - 20, 'heart', 5);
        if (audio && audio.sfxPet) audio.sfxPet();

        // Persist happiness & Hero alignment to Neon Postgres (throttled lightly to prevent API spam)
        const now = Date.now();
        if (now - (ent.lastPetApiAt || 0) >= 600) {
            ent.lastPetApiAt = now;
            interactChao(ent.id, 'pet', { silentFX: true }).catch(err => console.warn('Pet error:', err.message));
        }
        return true;
    }

    function handleGardenAction(onWarpToStage) {
        if (isAnyModalOpen()) return;
        if (!nearestPrompt) return;
        if (nearestPrompt.type === 'chao') {
            const c = nearestPrompt.target.data;
            if (c.stage === 'egg') {
                interactChao(c.id, 'hatch');
            } else {
                openChaoModal(c.id);
            }
        } else if (nearestPrompt.type === 'market') {
            openMarketModal();
        } else if (nearestPrompt.type === 'warp' && onWarpToStage) {
            onWarpToStage();
        }
    }

    function handleCanvasClick(canvasX, canvasY, onWarpToStage) {
        const worldX = canvasX + gardenCamX;
        const worldY = canvasY;
        // Check nearest Chao / Egg tap first (generous mobile-friendly hitbox)
        let bestChao = null;
        let bestDist = 30;
        for (const ent of gardenChao) {
            const dx = Math.abs(worldX - ent.x);
            const dy = Math.abs(worldY - (ent.y - 12));
            if (dx < 26 && dy < 28) {
                const dist = Math.hypot(dx, dy);
                if (dist < bestDist) {
                    bestDist = dist;
                    bestChao = ent;
                }
            }
        }
        if (bestChao) {
            if (bestChao.data.stage === 'egg') {
                interactChao(bestChao.id, 'hatch');
            } else {
                openChaoModal(bestChao.id);
            }
            return true;
        }
        // Check Black Market cottage tap
        if (Math.abs(worldX - MARKET_X) < 48 && worldY > GROUND_Y - 78 && worldY < GROUND_Y + 10) {
            openMarketModal();
            return true;
        }
        // Check Marble Warp Arch tap
        if (Math.abs(worldX - WARP_X) < 36 && worldY > GROUND_Y - 72 && worldY < GROUND_Y + 10) {
            if (onWarpToStage) onWarpToStage();
            return true;
        }
        return false;
    }

    // =========================================================================
    // 4. BLACK MARKET SHOP & CHAO CARE MODALS + TOAST UI
    // =========================================================================
    let marketTab = 'egg';

    function isAnyModalOpen() {
        const m1 = document.getElementById('marketModal');
        const m2 = document.getElementById('chaoModal');
        return (m1 && !m1.classList.contains('hidden')) || (m2 && !m2.classList.contains('hidden'));
    }

    let toastTimer = null;
    function showToast(text) {
        const el = document.getElementById('gameToast');
        if (!el) return;
        el.textContent = text;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
    }

    function closeAllModals() {
        const m1 = document.getElementById('marketModal');
        const m2 = document.getElementById('chaoModal');
        if (m1) m1.classList.add('hidden');
        if (m2) m2.classList.add('hidden');
        selectedChaoId = null;
    }

    function openMarketModal(tab) {
        if (tab) marketTab = tab;
        const m2 = document.getElementById('chaoModal');
        if (m2) m2.classList.add('hidden');
        const m1 = document.getElementById('marketModal');
        if (!m1) return;
        m1.classList.remove('hidden');
        renderMarketModal();
    }

    function renderMarketModal() {
        const modal = document.getElementById('marketModal');
        if (!modal || modal.classList.contains('hidden')) return;
        const ringsEl = document.getElementById('marketRingCount');
        if (ringsEl) ringsEl.textContent = state.user ? state.user.rings : 0;

        modal.querySelectorAll('.shop-tab').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === marketTab);
        });

        const grid = document.getElementById('marketItemsGrid');
        if (!grid) return;
        const items = state.catalog.filter(i => i.category === marketTab);
        const userRings = state.user ? state.user.rings : 0;

        grid.innerHTML = items.map(item => {
            const ownedToy = item.category === 'toy' && state.toys.includes(item.toyKey);
            const invQty = state.inventory[item.id] || 0;
            const gardenFull = item.category === 'egg' && state.chao.length >= 8;
            const canAfford = userRings >= item.price && !ownedToy && !gardenFull;

            let badge = '';
            if (ownedToy) badge = '<span class="item-owned">PLACED</span>';
            else if (invQty > 0) badge = `<span class="item-owned">OWNED x${invQty}</span>`;
            else if (gardenFull) badge = '<span class="item-owned">GARDEN FULL</span>';

            return `
                <div class="shop-card">
                    <div class="shop-card-top">
                        <span class="shop-item-name">${item.name}</span>
                        ${badge}
                    </div>
                    <div class="shop-item-desc">${item.description}</div>
                    <div class="shop-card-foot">
                        <span class="shop-price">● ${item.price} RINGS</span>
                        <button class="retro-btn shop-buy-btn" data-buy="${item.id}" ${canAfford ? '' : 'disabled'}>
                            ${ownedToy ? 'OWNED' : 'BUY'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        grid.querySelectorAll('[data-buy]').forEach(btn => {
            btn.addEventListener('click', async () => {
                btn.disabled = true;
                try {
                    await buyItem(btn.dataset.buy);
                    renderMarketModal();
                } catch (err) {
                    showToast(err.message);
                    renderMarketModal();
                }
            });
        });
    }

    function openChaoModal(chaoId) {
        selectedChaoId = chaoId;
        const m1 = document.getElementById('marketModal');
        if (m1) m1.classList.add('hidden');
        const m2 = document.getElementById('chaoModal');
        if (!m2) return;
        m2.classList.remove('hidden');
        renderChaoModal();
    }

    function renderChaoModal() {
        const modal = document.getElementById('chaoModal');
        if (!modal || modal.classList.contains('hidden') || !selectedChaoId) return;
        const c = state.chao.find(x => x.id === selectedChaoId);
        if (!c) { closeAllModals(); return; }

        const alignLabel = getAlignmentLabel(c);
        const totalStats = c.swim + c.fly + c.run + c.power + c.stamina;
        const evoHint = c.stage === 'child'
            ? `EVOLUTION PROGRESS: ${Math.min(42, totalStats)}/42`
            : (c.stage === 'adult' ? `${alignLabel} ADULT CHAO` : 'UNHATCHED EGG');

        const statBar = (label, val, col) => `
            <div class="stat-row">
                <span class="stat-lbl">${label}</span>
                <div class="stat-track"><div class="stat-fill" style="width:${Math.min(100, val)}%;background:${col}"></div></div>
                <span class="stat-val">LV ${val}</span>
            </div>
        `;

        // Owned fruits in inventory
        const fruitItems = state.catalog.filter(i => i.category === 'fruit' && (state.inventory[i.id] || 0) > 0);
        const hatItems = state.catalog.filter(i => i.category === 'hat' && (state.inventory[i.id] || 0) > 0);

        const body = document.getElementById('chaoModalBody');
        if (!body) return;
        body.innerHTML = `
            <div class="chao-header-row">
                <div>
                    <div class="chao-title-name"><span id="chaoDisplayName"></span> <span class="align-pill align-${alignLabel.toLowerCase()}">${alignLabel}</span></div>
                    <div class="chao-sub-meta">${c.variant.replace('_', ' ').toUpperCase()} • ${evoHint}</div>
                </div>
                <div class="chao-actions-top">
                    <button class="retro-btn" id="btnPetChao" type="button">♥ PET</button>
                    <button class="retro-btn" id="btnRenameChao" type="button">✎ NAME</button>
                </div>
            </div>
            <form id="chaoRenameRow" class="chao-rename-row hidden">
                <input id="chaoRenameInput" class="retro-input" type="text" maxlength="14" autocomplete="off" placeholder="CHAO NAME (1-14)" />
                <button class="retro-btn garden-btn" type="submit">SAVE</button>
                <button class="retro-btn muted" id="btnCancelRename" type="button">✕</button>
            </form>
            <div class="stat-list">
                ${statBar('SWIM', c.swim, '#38BDF8')}
                ${statBar('FLY', c.fly, '#C084FC')}
                ${statBar('RUN', c.run, '#4ADE80')}
                ${statBar('POWER', c.power, '#F87171')}
                ${statBar('STAMINA', c.stamina, '#FACC15')}
                ${statBar('HAPPY', c.happiness, '#FB7185')}
            </div>
            <div class="chao-section-title">FEED FRUIT / CHAOS DRIVES</div>
            <div class="chao-chip-row">
                ${fruitItems.length === 0
                    ? '<span class="muted-note">No fruit in inventory — buy some at the Black Market!</span>'
                    : fruitItems.map(f => `<button class="retro-btn mini-btn" data-feed="${f.id}" type="button">${f.name} (x${state.inventory[f.id]})</button>`).join('')
                }
            </div>
            <div class="chao-section-title">WEARABLE HATS</div>
            <div class="chao-chip-row">
                <button class="retro-btn mini-btn ${!c.hat ? 'active-hat' : ''}" data-hat="" type="button">NONE</button>
                ${hatItems.map(h => `<button class="retro-btn mini-btn ${c.hat === h.hatKey ? 'active-hat' : ''}" data-hat="${h.id}" type="button">${h.name}</button>`).join('')}
            </div>
        `;
        const nameEl = document.getElementById('chaoDisplayName');
        if (nameEl) nameEl.textContent = c.name;

        document.getElementById('btnPetChao')?.addEventListener('click', async () => {
            await interactChao(c.id, 'pet');
            renderChaoModal();
        });
        const renameRow = document.getElementById('chaoRenameRow');
        const renameInput = document.getElementById('chaoRenameInput');
        document.getElementById('btnRenameChao')?.addEventListener('click', () => {
            if (!renameRow || !renameInput) return;
            renameRow.classList.toggle('hidden');
            if (!renameRow.classList.contains('hidden')) {
                renameInput.value = c.name;
                renameInput.focus();
                renameInput.select();
            }
        });
        document.getElementById('btnCancelRename')?.addEventListener('click', () => {
            renameRow?.classList.add('hidden');
        });
        renameRow?.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const nextName = renameInput ? renameInput.value.trim() : '';
            if (!nextName) return;
            try {
                await interactChao(c.id, 'rename', { name: nextName });
                renderChaoModal();
            } catch (err) {
                showToast(err.message);
            }
        });
        body.querySelectorAll('[data-feed]').forEach(btn => {
            btn.addEventListener('click', async () => {
                btn.disabled = true;
                try {
                    await interactChao(c.id, 'feed', { itemId: btn.dataset.feed });
                    renderChaoModal();
                } catch (err) {
                    showToast(err.message);
                    renderChaoModal();
                }
            });
        });
        body.querySelectorAll('[data-hat]').forEach(btn => {
            btn.addEventListener('click', async () => {
                try {
                    await interactChao(c.id, 'equip_hat', { itemId: btn.dataset.hat || null });
                    renderChaoModal();
                } catch (err) {
                    showToast(err.message);
                }
            });
        });
    }

    function wireModalControls() {
        document.getElementById('btnCloseMarket')?.addEventListener('click', closeAllModals);
        document.getElementById('btnCloseChao')?.addEventListener('click', closeAllModals);
        ['marketModal', 'chaoModal'].forEach(id => {
            const backdrop = document.getElementById(id);
            backdrop?.addEventListener('click', (e) => {
                if (e.target === backdrop) closeAllModals();
            });
        });
        document.querySelectorAll('.shop-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                marketTab = btn.dataset.tab;
                renderMarketModal();
            });
        });
    }

    window.ChaoGarden = {
        state,
        onStateChange: (fn) => listeners.add(fn),
        loadAccount,
        startRun,
        bankRings,
        buyItem,
        interactChao,
        updateGarden,
        drawGarden,
        petNearestChao,
        handleGardenAction,
        handleCanvasClick,
        getNearestPrompt: () => nearestPrompt,
        openMarketModal,
        openChaoModal,
        closeAllModals,
        isAnyModalOpen,
        showToast,
        wireModalControls,
        resetSonicPosition: () => {
            gardenSonic.x = 240;
            gardenSonic.y = GROUND_Y - 16;
            gardenSonic.vx = 0;
            gardenSonic.vy = 0;
            gardenSonic.facing = 1;
            gardenSonic.petTimer = 0;
            gardenCamX = 40;
        }
    };
})();
