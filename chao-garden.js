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

    async function startRun() {
        state.activeRunId = null;
        state.lastBankedInRun = 0;
        if (state.offline) return null;
        try {
            const data = await apiFetch('/api/run/start', { method: 'POST', body: '{}' });
            state.activeRunId = data.runId;
            return data.runId;
        } catch (err) {
            console.warn('Failed to start server run:', err.message);
            return null;
        }
    }

    async function bankRings(finishingRings, score) {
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
                    completed: true
                })
            });
            if (data.user) {
                state.user = data.user;
                state.lastBankedInRun = safeRings;
                emitChange();
            }
            if (data.credited > 0) {
                showToast(`+${data.credited} RINGS BANKED! (TOTAL: ${state.user.rings})`);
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
    const GARDEN_W = 760;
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

    function updateGarden(keys, audio) {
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

        // Smooth camera
        const targetCam = Math.max(0, Math.min(GARDEN_W - 400, gardenSonic.x - 190));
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
        if (!nearestPrompt && Math.abs(gardenSonic.x - MARKET_X) < 36) {
            nearestPrompt = { type: 'market', x: MARKET_X, y: GROUND_Y - 56, label: '[E] BLACK MARKET' };
        } else if (!nearestPrompt && Math.abs(gardenSonic.x - WARP_X) < 32) {
            nearestPrompt = { type: 'warp', x: WARP_X, y: GROUND_Y - 54, label: '[E] PLAY EMERALD HILL' };
        }
    }

    function drawGarden(ctx, sonicSprites) {
        ensureChaoSpritesBaked();
        const VIEW_W = 400;
        const VIEW_H = 224;

        // 1. Dreamy Pastel Chao Garden Sky (SA2B Neutral Garden vibe!)
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 150);
        skyGrad.addColorStop(0, '#48A8F8');
        skyGrad.addColorStop(0.6, '#90DCFF');
        skyGrad.addColorStop(1, '#E4F8FF');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);

        // Soft drifting clouds
        const cloudShift = -(gardenCamX * 0.1 + gardenFrame * 0.08) % 260;
        ctx.fillStyle = '#FFFFFF';
        for (let i = -1; i < 3; i++) {
            const cx = cloudShift + i * 260;
            ctx.fillRect(cx + 24, 24, 64, 9);
            ctx.fillRect(cx + 36, 17, 40, 8);
            ctx.fillRect(cx + 140, 40, 48, 7);
            ctx.fillRect(cx + 150, 35, 28, 6);
        }

        // Distant Marble Ruins & Rolling Hills (SA2B Neutral Garden!)
        const hillShift = -(gardenCamX * 0.25) % 240;
        for (let i = -1; i < 4; i++) {
            const hx = hillShift + i * 240;
            ctx.fillStyle = '#58B878';
            ctx.beginPath();
            ctx.arc(hx + 70, 170, 82, Math.PI, 0);
            ctx.fill();
            ctx.fillStyle = '#70CC88';
            ctx.beginPath();
            ctx.arc(hx + 185, 174, 72, Math.PI, 0);
            ctx.fill();
            // Marble column ruin silhouette
            ctx.fillStyle = '#D8E8F4';
            ctx.fillRect(hx + 108, 108, 10, 46);
            ctx.fillRect(hx + 126, 114, 10, 40);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(hx + 104, 104, 36, 5);
        }

        // Distant Waterfall pouring into the pond area!
        const wfScreenX = Math.floor(535 - gardenCamX * 0.65);
        ctx.fillStyle = '#58C4FF';
        ctx.fillRect(wfScreenX, 92, 22, 86);
        ctx.fillStyle = '#B8F0FF';
        const wfScroll = Math.floor(gardenFrame * 0.65) % 14;
        for (let wy = 92 + wfScroll; wy < 176; wy += 14) {
            ctx.fillRect(wfScreenX + 4, wy, 5, 6);
            ctx.fillRect(wfScreenX + 13, (wy + 7) < 176 ? wy + 7 : 94, 4, 5);
        }

        // --- WORLD SPACE OBJECTS ---
        ctx.save();
        ctx.translate(-Math.floor(gardenCamX), 0);

        // 2. Emerald Warp Arch (left side: back to Emerald Hill Zone!)
        ctx.fillStyle = '#D0D8E8';
        ctx.fillRect(WARP_X - 20, GROUND_Y - 46, 8, 46);
        ctx.fillRect(WARP_X + 12, GROUND_Y - 46, 8, 46);
        ctx.fillRect(WARP_X - 24, GROUND_Y - 52, 48, 8);
        ctx.fillStyle = '#2868F8';
        ctx.fillRect(WARP_X - 12, GROUND_Y - 44, 24, 44);
        ctx.fillStyle = gardenFrame % 24 < 12 ? '#78C0FF' : '#B8F0FF';
        ctx.fillRect(WARP_X - 8, GROUND_Y - 40, 16, 36);
        ctx.fillStyle = '#FCE020';
        ctx.fillRect(WARP_X - 4, GROUND_Y - 50, 8, 4);

        // 3. SA2B Black Market Stall!
        ctx.fillStyle = '#884820';
        ctx.fillRect(MARKET_X - 28, GROUND_Y - 40, 56, 40);
        ctx.fillStyle = '#201834';
        ctx.fillRect(MARKET_X - 24, GROUND_Y - 34, 48, 22);
        // Striped Awning
        for (let s = 0; s < 6; s++) {
            ctx.fillStyle = s % 2 === 0 ? '#E01838' : '#FFFFFF';
            ctx.fillRect(MARKET_X - 30 + s * 10, GROUND_Y - 46, 10, 10);
        }
        // Counter + glowing gold Ring icon
        ctx.fillStyle = '#C87830';
        ctx.fillRect(MARKET_X - 30, GROUND_Y - 14, 60, 5);
        ctx.fillStyle = '#FCE020';
        ctx.fillRect(MARKET_X - 4, GROUND_Y - 26, 8, 8);
        ctx.fillStyle = '#201834';
        ctx.fillRect(MARKET_X - 2, GROUND_Y - 24, 4, 4);

        // 4. Lush Chao Fruit Trees across the meadow!
        for (const tx of [285, 405, 675]) {
            ctx.fillStyle = '#985020';
            ctx.fillRect(tx - 5, GROUND_Y - 54, 10, 54);
            ctx.fillStyle = '#C07030';
            ctx.fillRect(tx - 3, GROUND_Y - 54, 3, 54);
            // Fluffy emerald canopy
            ctx.fillStyle = '#28A848';
            ctx.beginPath();
            ctx.arc(tx, GROUND_Y - 62, 22, 0, Math.PI * 2);
            ctx.arc(tx - 16, GROUND_Y - 54, 14, 0, Math.PI * 2);
            ctx.arc(tx + 16, GROUND_Y - 54, 14, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#58D868';
            ctx.beginPath();
            ctx.arc(tx - 5, GROUND_Y - 66, 12, 0, Math.PI * 2);
            ctx.fill();
            // Hanging glowing Chao Fruits!
            ctx.fillStyle = '#FF7838';
            ctx.fillRect(tx - 14, GROUND_Y - 48, 6, 6);
            ctx.fillStyle = '#FFE048';
            ctx.fillRect(tx + 8, GROUND_Y - 50, 6, 6);
            ctx.fillStyle = '#38C848';
            ctx.fillRect(tx - 12, GROUND_Y - 50, 2, 2);
            ctx.fillRect(tx + 10, GROUND_Y - 52, 2, 2);
        }

        // 5. Lush Grass Ground + Crystal Swimming Pond!
        // Grass left of pond & right of pond
        ctx.fillStyle = '#784820';
        ctx.fillRect(0, GROUND_Y + 6, GARDEN_W, VIEW_H - GROUND_Y);
        ctx.fillStyle = '#30B848';
        ctx.fillRect(0, GROUND_Y, POND_X1, 10);
        ctx.fillRect(POND_X2, GROUND_Y, GARDEN_W - POND_X2, 10);
        ctx.fillStyle = '#68E868';
        ctx.fillRect(0, GROUND_Y, POND_X1, 3);
        ctx.fillRect(POND_X2, GROUND_Y, GARDEN_W - POND_X2, 3);

        // Little pastel wildflowers
        for (let fx = 110; fx < GARDEN_W - 20; fx += 46) {
            if (fx > POND_X1 - 12 && fx < POND_X2 + 12) continue;
            ctx.fillStyle = fx % 92 === 0 ? '#FFE848' : '#FF88B8';
            ctx.fillRect(fx, GROUND_Y - 3, 3, 3);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(fx + 1, GROUND_Y - 2, 1, 1);
        }

        // Crystal Swimming Pond basin
        ctx.fillStyle = '#2098E8';
        ctx.fillRect(POND_X1, GROUND_Y + 2, POND_X2 - POND_X1, 46);
        ctx.fillStyle = '#58D0FF';
        ctx.fillRect(POND_X1 + 2, GROUND_Y + 2, POND_X2 - POND_X1 - 4, 14);
        // Animated surface sparkles
        ctx.fillStyle = '#FFFFFF';
        const rip = (gardenFrame >> 2) % 20;
        for (let rx = POND_X1 + 8 + rip; rx < POND_X2 - 14; rx += 26) {
            ctx.fillRect(rx, GROUND_Y + 5, 10, 2);
        }

        // 6. OWNED GARDEN TOYS!
        if (state.toys.includes('duck')) {
            const dx = 550 + Math.sin(gardenFrame * 0.03) * 24;
            const dy = POND_SURFACE_Y - 6 + Math.sin(gardenFrame * 0.1) * 1.2;
            ctx.fillStyle = '#FCE020';
            ctx.fillRect(dx - 5, dy, 10, 6);
            ctx.fillRect(dx + 1, dy - 4, 6, 5);
            ctx.fillStyle = '#FF7020';
            ctx.fillRect(dx + 7, dy - 2, 3, 2);
            ctx.fillStyle = '#101830';
            ctx.fillRect(dx + 4, dy - 3, 1, 1);
        }
        if (state.toys.includes('radio')) {
            const rx = 656;
            const pulse = (gardenFrame % 16 < 8) ? 1 : 0;
            ctx.fillStyle = '#334155';
            ctx.fillRect(rx - 10, GROUND_Y - 12 - pulse, 20, 12 + pulse);
            ctx.fillStyle = '#94A3B8';
            ctx.fillRect(rx - 7, GROUND_Y - 15 - pulse, 14, 3);
            ctx.fillStyle = '#0F172A';
            ctx.fillRect(rx - 8, GROUND_Y - 9, 5, 5);
            ctx.fillRect(rx + 3, GROUND_Y - 9, 5, 5);
            ctx.fillStyle = '#FCE020';
            ctx.fillRect(rx - 2, GROUND_Y - 9, 4, 3);
        }
        if (state.toys.includes('tv')) {
            const tvx = 706;
            ctx.fillStyle = '#475569';
            ctx.fillRect(tvx - 12, GROUND_Y - 18, 24, 18);
            ctx.fillStyle = gardenFrame % 30 < 15 ? '#68D8FF' : '#FFE868';
            ctx.fillRect(tvx - 9, GROUND_Y - 15, 15, 11);
            ctx.fillStyle = '#FF5888';
            ctx.fillRect(tvx - 5 + (gardenFrame % 6), GROUND_Y - 11, 4, 4);
            // Antennas
            ctx.strokeStyle = '#94A3B8';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(tvx, GROUND_Y - 18); ctx.lineTo(tvx - 6, GROUND_Y - 25);
            ctx.moveTo(tvx, GROUND_Y - 18); ctx.lineTo(tvx + 6, GROUND_Y - 25);
            ctx.stroke();
        }
        if (state.toys.includes('ball')) {
            const bx = Math.floor(gardenBall.x);
            const by = Math.floor(gardenBall.y);
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(bx, by, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FF3858';
            ctx.beginPath();
            ctx.arc(bx, by, 7, (gardenFrame * 0.08) % (Math.PI * 2), (gardenFrame * 0.08 + 1.5) % (Math.PI * 2));
            ctx.lineTo(bx, by);
            ctx.fill();
            ctx.fillStyle = '#2878F8';
            ctx.beginPath();
            ctx.arc(bx, by, 7, (gardenFrame * 0.08 + 3.1) % (Math.PI * 2), (gardenFrame * 0.08 + 4.6) % (Math.PI * 2));
            ctx.lineTo(bx, by);
            ctx.fill();
            ctx.strokeStyle = '#183868';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(bx, by, 7, 0, Math.PI * 2);
            ctx.stroke();
        }

        // 7. RENDER ALL CHAO!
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
        drawHudTxt('P: PET  E/CLICK: CARE', 238, 8, '#E0F2FE');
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
        // Check Chao click first
        for (const ent of gardenChao) {
            if (Math.abs(worldX - ent.x) < 18 && Math.abs(worldY - (ent.y - 12)) < 22) {
                if (ent.data.stage === 'egg') {
                    interactChao(ent.id, 'hatch');
                } else {
                    openChaoModal(ent.id);
                }
                return true;
            }
        }
        // Check Black Market stall click
        if (Math.abs(worldX - MARKET_X) < 34 && worldY > GROUND_Y - 52 && worldY < GROUND_Y + 6) {
            openMarketModal();
            return true;
        }
        // Check Warp Arch click
        if (Math.abs(worldX - WARP_X) < 28 && worldY > GROUND_Y - 54 && worldY < GROUND_Y + 6) {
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
                    <div class="chao-title-name">${c.name} <span class="align-pill align-${alignLabel.toLowerCase()}">${alignLabel}</span></div>
                    <div class="chao-sub-meta">${c.variant.replace('_', ' ').toUpperCase()} • ${evoHint}</div>
                </div>
                <div class="chao-actions-top">
                    <button class="retro-btn" id="btnPetChao">♥ PET</button>
                    <button class="retro-btn" id="btnRenameChao">✎ NAME</button>
                </div>
            </div>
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
                    : fruitItems.map(f => `<button class="retro-btn mini-btn" data-feed="${f.id}">${f.name} (x${state.inventory[f.id]})</button>`).join('')
                }
            </div>
            <div class="chao-section-title">WEARABLE HATS</div>
            <div class="chao-chip-row">
                <button class="retro-btn mini-btn ${!c.hat ? 'active-hat' : ''}" data-hat="">NONE</button>
                ${hatItems.map(h => `<button class="retro-btn mini-btn ${c.hat === h.hatKey ? 'active-hat' : ''}" data-hat="${h.id}">${h.name}</button>`).join('')}
            </div>
        `;

        document.getElementById('btnPetChao')?.addEventListener('click', async () => {
            await interactChao(c.id, 'pet');
            renderChaoModal();
        });
        document.getElementById('btnRenameChao')?.addEventListener('click', async () => {
            const nextName = prompt('Enter a new name for your Chao (1-14 chars):', c.name);
            if (nextName && nextName.trim()) {
                try {
                    await interactChao(c.id, 'rename', { name: nextName.trim() });
                    renderChaoModal();
                } catch (err) {
                    showToast(err.message);
                }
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
