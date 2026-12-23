/* ============================================================================
 * SONIC 2D ADVENTURE — REDESIGNED 8-STAGE MULTI-ZONE ENGINE (SONIC 1/2/3 DNA)
 * Real vertical elevation (-140..+240), open pits, moving platforms,
 * speed boost pads, metallic spikes, branching High/Low roads, and 4 themes!
 * ============================================================================ */
window.StageEngine = (() => {
    'use strict';

    const RANK_ORDER = { F: 1, E: 2, D: 3, C: 4, B: 5, A: 6, S: 7 };
    const RANK_COLORS = {
        S: '#facc15',
        A: '#fb7185',
        B: '#38bdf8',
        C: '#4ade80',
        D: '#c084fc',
        E: '#94a3b8',
        F: '#ef4444'
    };

    const THEMES = {
        emerald: {
            label: 'EMERALD HILL',
            cardBg: '#1440C0',
            cardSub: '#78C0FF',
            cardAccent: '#F8E000',
            badgeColor: '#22c55e',
            dirtA: '#B85818',
            dirtB: '#E08028',
            dirtHi: '#984010',
            topDark: '#187818',
            topMid: '#30B828',
            topHi: '#68F048',
            loopOuter: '#984010',
            loopMid: '#D07020',
            loopTrim: '#38C828',
            bridgeDark: '#783810',
            bridgeHi: '#C87830',
            ledgeDark: '#984010',
            ledgeMid: '#D07020'
        },
        factory: {
            label: 'IRON FACTORY',
            cardBg: '#1e293b',
            cardSub: '#38bdf8',
            cardAccent: '#facc15',
            badgeColor: '#38bdf8',
            dirtA: '#334155',
            dirtB: '#475569',
            dirtHi: '#1e293b',
            topDark: '#111827',
            topMid: '#eab308',
            topHi: '#fef08a',
            loopOuter: '#1e293b',
            loopMid: '#64748b',
            loopTrim: '#facc15',
            bridgeDark: '#334155',
            bridgeHi: '#94a3b8',
            ledgeDark: '#1e293b',
            ledgeMid: '#475569'
        },
        lava: {
            label: 'LAVA CAVERN',
            cardBg: '#7f1d1d',
            cardSub: '#fdba74',
            cardAccent: '#facc15',
            badgeColor: '#f97316',
            dirtA: '#2b1a1e',
            dirtB: '#44262c',
            dirtHi: '#1a0d10',
            topDark: '#7c2d12',
            topMid: '#ea580c',
            topHi: '#fde047',
            loopOuter: '#2b1a1e',
            loopMid: '#7c2d12',
            loopTrim: '#fb923c',
            bridgeDark: '#3b1d1a',
            bridgeHi: '#9a3412',
            ledgeDark: '#2b1a1e',
            ledgeMid: '#5c2418'
        },
        jungle_fire: {
            label: 'BLAZING JUNGLE',
            cardBg: '#9a3412',
            cardSub: '#fde047',
            cardAccent: '#fb923c',
            badgeColor: '#ef4444',
            dirtA: '#2d3624',
            dirtB: '#434f34',
            dirtHi: '#1c2316',
            topDark: '#365314',
            topMid: '#65a30d',
            topHi: '#fb923c',
            loopOuter: '#3f2e1e',
            loopMid: '#7c4a1d',
            loopTrim: '#f97316',
            bridgeDark: '#572d14',
            bridgeHi: '#a16207',
            ledgeDark: '#2d3624',
            ledgeMid: '#5c4020'
        }
    };

    // Supports 'flat', 'ramp' (smooth cosine elevation shift y1 -> y2), 'sin' (hills/valleys), and 'gap' (open pit = 9999)
    function evalTerrain(segments, x) {
        if (x < 0) return segments[0]?.y ?? 176;
        for (let i = 0; i < segments.length; i++) {
            const s = segments[i];
            if (x < s.end) {
                if (s.kind === 'flat') return s.y;
                if (s.kind === 'gap') return 9999;
                const t = (x - s.start) / Math.max(1, s.end - s.start);
                if (s.kind === 'ramp') {
                    // Smooth cosine-eased Sonic hill transition
                    const ease = 0.5 - 0.5 * Math.cos(t * Math.PI);
                    return s.y1 + (s.y2 - s.y1) * ease;
                }
                if (s.kind === 'sin') {
                    return (s.base ?? 176) + Math.sin(t * Math.PI) * s.amp;
                }
            }
        }
        return 176;
    }

    function makeSegments(defs) {
        let prev = 0;
        let lastY = 176;
        return defs.map((d) => {
            const seg = {
                start: prev,
                end: d.end,
                kind: d.kind,
                y: d.y ?? lastY,
                y1: d.y1 ?? lastY,
                y2: d.y2 ?? d.y ?? lastY,
                base: d.base ?? lastY,
                amp: d.amp ?? 0
            };
            prev = d.end;
            if (d.kind === 'flat') lastY = seg.y;
            else if (d.kind === 'ramp') lastY = seg.y2;
            else if (d.kind === 'sin') lastY = seg.base;
            return seg;
        });
    }

    function spreadProps(length, step = 420) {
        const out = [];
        for (let x = 180; x < length - 320; x += step) out.push(x);
        return out;
    }

    // =========================================================================
    // 8 REDESIGNED STAGES WITH REAL VERTICALITY, OPEN PITS, & SONIC SET-PIECES
    // =========================================================================
    const STAGES = [
        // ---------------------------------------------------------------------
        // 1. EMERALD HILL ZONE — ACT 1 (Flowing Rollercoaster Hills + High Road)
        // ---------------------------------------------------------------------
        {
            id: 'ehz-1',
            zone: 'EMERALD HILL',
            act: 1,
            theme: 'emerald',
            length: 11600,
            signpostX: 11050,
            parTimeSec: 52,
            parRings: 55,
            minCamY: -260,
            maxCamY: 130,
            pitY: 360,
            segments: makeSegments([
                { end: 640,   kind: 'flat', y: 176 },
                { end: 1180,  kind: 'ramp', y1: 176, y2: 72 },      // Uphill climb to scenic ridge
                { end: 1620,  kind: 'flat', y: 72 },
                { end: 1770,  kind: 'gap' },                         // Open jump gap (150px)
                { end: 2360,  kind: 'ramp', y1: 72, y2: 210 },       // Thrilling 138px downhill plunge!
                { end: 3200,  kind: 'flat', y: 210 },                // Loop 1 speedway
                { end: 3700,  kind: 'ramp', y1: 210, y2: 110 },      // Climb out of loop
                { end: 3920,  kind: 'gap' },                         // Boost-jump chasm (220px!)
                { end: 4600,  kind: 'sin', base: 110, amp: -44 },
                { end: 5020,  kind: 'gap' },                         // Lake chasm with stepping-stone ledges!
                { end: 5620,  kind: 'ramp', y1: 130, y2: 20 },       // High cliff ascent!
                { end: 6400,  kind: 'flat', y: 20 },                 // Elevated canopy run
                { end: 6560,  kind: 'gap' },                         // High cliff leap (160px)
                { end: 7240,  kind: 'ramp', y1: 20, y2: 196 },       // 176px rollercoaster drop!
                { end: 7900,  kind: 'sin', base: 196, amp: -52 },
                { end: 8340,  kind: 'gap' },                         // Bridge + Masher crossing
                { end: 9040,  kind: 'ramp', y1: 180, y2: 88 },
                { end: 9220,  kind: 'gap' },                         // Open pit jump (180px)
                { end: 9920,  kind: 'ramp', y1: 88, y2: 176 },       // Final downhill sprint!
                { end: 11600, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 2800, cy: 152, r: 58, groundY: 210 }],
            platforms: [
                // High Road above start ridge
                { x: 1240, y: -12, w: 170, type: 'ledge' },
                { x: 1500, y: -24, w: 180, type: 'ledge' },
                // Stepping stones across lake chasm (4600..5020)
                { x: 4670, y: 120, w: 96,  type: 'ledge' },
                { x: 4840, y: 100, w: 105, type: 'ledge' },
                // Sky High Road above 5620..6560!
                { x: 5820, y: -76, w: 180, type: 'ledge' },
                { x: 6100, y: -92, w: 190, type: 'ledge' },
                { x: 6420, y: -64, w: 160, type: 'ledge' },
                // Classic sagging log bridge over 7900..8340
                { x: 7900, y: 186, w: 440, type: 'bridge' },
                // Bonus upper ledge near end
                { x: 9420, y: 36,  w: 170, type: 'ledge' }
            ],
            boostPads: [
                { x: 1530, dir: 1, power: 10.6 },
                { x: 2440, dir: 1, power: 11.4 },
                { x: 3640, dir: 1, power: 11.4 },
                { x: 6320, dir: 1, power: 11.2 },
                { x: 9980, dir: 1, power: 11.5 }
            ],
            spikes: [
                { x: 1380, count: 3 },
                { x: 4320, count: 3 },
                { x: 6040, count: 3 },
                { x: 8680, count: 3 },
                { x: 10380, count: 3 }
            ],
            springs: [
                { x: 1160, power: -9.6, color: '#E82020' },
                { x: 5680, power: -9.8, color: '#E82020' },
                { x: 7420, power: -9.0, color: '#F8D020' },
                { x: 9320, power: -9.4, color: '#E82020' }
            ],
            monitors: [
                { x: 1580, y: -24, kind: 'rings' },
                { x: 6190, y: -92, kind: 'shield' },
                { x: 9500, y: 36,  kind: 'rings' }
            ],
            ringLines: [
                [260, 6, 22, -18, 0],
                [800, 6, 28, -22, 16],
                [1260, 6, 24, -18, 0, -12],
                [1620, 5, 28, -44, 34, 72],
                [2020, 6, 26, -22, 0],
                [3700, 6, 32, -46, 38, 110],
                [4690, 4, 22, -20, 0, 120],
                [4860, 4, 22, -20, 0, 100],
                [5840, 6, 24, -20, 0, -76],
                [6120, 7, 24, -20, 0, -92],
                [7980, 7, 36, -24, 24, 186],
                [9060, 5, 30, -40, 32, 88],
                [10140, 8, 26, -20, 0]
            ],
            badniks: [
                { type: 'motobug', x: 540,  y: 176, minX: 400,  maxX: 620,  vx: -1.0 },
                { type: 'buzzer',  x: 1940, y: 58,  minX: 1780, maxX: 2120, vx: -1.2, baseY: 58 },
                { type: 'motobug', x: 4160, y: 110, minX: 3980, maxX: 4300, vx: -1.1 },
                { type: 'masher',  x: 4780, y: 240, baseY: 240, timer: 20 },
                { type: 'buzzer',  x: 6240, y: -24, minX: 6020, maxX: 6440, vx: -1.2, baseY: -24 },
                { type: 'motobug', x: 7580, y: 196, minX: 7320, maxX: 7780, vx: -1.2 },
                { type: 'masher',  x: 8120, y: 240, baseY: 240, timer: 30 },
                { type: 'buzzer',  x: 9660, y: 58,  minX: 9440, maxX: 9840, vx: -1.3, baseY: 58 },
                { type: 'motobug', x: 10680, y: 176, minX: 10480, maxX: 10860, vx: -1.2 }
            ],
            checkpoints: [3240, 7280],
            props: spreadProps(11600, 440)
        },

        // ---------------------------------------------------------------------
        // 2. EMERALD HILL ZONE — ACT 2 (Multi-Tier Canyon Speedway & Double Loop)
        // ---------------------------------------------------------------------
        {
            id: 'ehz-2',
            zone: 'EMERALD HILL',
            act: 2,
            theme: 'emerald',
            length: 12800,
            signpostX: 12250,
            parTimeSec: 58,
            parRings: 60,
            minCamY: -290,
            maxCamY: 140,
            pitY: 370,
            segments: makeSegments([
                { end: 520,   kind: 'flat', y: 96 },                 // High cliff start!
                { end: 1160,  kind: 'ramp', y1: 96, y2: 220 },       // Fast 124px opening plunge!
                { end: 2020,  kind: 'flat', y: 220 },                // Loop 1 runway
                { end: 2480,  kind: 'ramp', y1: 220, y2: 120 },
                { end: 2700,  kind: 'gap' },                         // Boost jump chasm (220px)
                { end: 3320,  kind: 'sin', base: 120, amp: -48 },
                { end: 3820,  kind: 'gap' },                         // Wide lake with moving platform!
                { end: 4520,  kind: 'ramp', y1: 110, y2: -20 },      // Steep canyon climb!
                { end: 5360,  kind: 'flat', y: -20 },                // High plateau speedway
                { end: 5540,  kind: 'gap' },                         // High cliff jump (180px)
                { end: 6260,  kind: 'ramp', y1: -20, y2: 224 },      // Massive 244px dive!
                { end: 7160,  kind: 'flat', y: 224 },                // Loop 2 runway!
                { end: 7680,  kind: 'ramp', y1: 224, y2: 96 },
                { end: 8160,  kind: 'gap' },                         // Stepping-stone canyon crossing
                { end: 8960,  kind: 'sin', base: 96, amp: -52 },
                { end: 9160,  kind: 'gap' },                         // Open jump (200px)
                { end: 9920,  kind: 'ramp', y1: 96, y2: 196 },
                { end: 10340, kind: 'gap' },                         // Bridge + Masher sprint
                { end: 11100, kind: 'ramp', y1: 196, y2: 136 },
                { end: 12800, kind: 'flat', y: 136 }
            ]),
            loops: [
                { cx: 1620, cy: 162, r: 58, groundY: 220 },
                { cx: 6720, cy: 166, r: 58, groundY: 224 }
            ],
            platforms: [
                // Moving platform over lake (3320..3820)
                { x: 3480, y: 118, w: 96, type: 'moving', moveAxis: 'x', moveRange: 72, moveSpeed: 0.032, phase: 0 },
                { x: 3680, y: 98,  w: 88, type: 'ledge' },
                // Sky High Road above 4520..5540
                { x: 4720, y: -116, w: 180, type: 'ledge' },
                { x: 5020, y: -128, w: 190, type: 'ledge' },
                { x: 5340, y: -108, w: 170, type: 'ledge' },
                // Stepping stones across 7680..8160
                { x: 7750, y: 92,  w: 95, type: 'ledge' },
                { x: 7960, y: 74,  w: 100, type: 'ledge' },
                // Bridge over 9920..10340
                { x: 9920, y: 196, w: 420, type: 'bridge' },
                // Final high-route bonus
                { x: 11260, y: 52, w: 180, type: 'ledge' }
            ],
            boostPads: [
                { x: 1220, dir: 1, power: 11.4 },
                { x: 2420, dir: 1, power: 11.5 },
                { x: 5280, dir: 1, power: 11.4 },
                { x: 6340, dir: 1, power: 11.6 },
                { x: 8900, dir: 1, power: 11.4 },
                { x: 11480, dir: 1, power: 11.6 }
            ],
            spikes: [
                { x: 2980, count: 3 },
                { x: 4920, count: 3 },
                { x: 7460, count: 3 },
                { x: 8540, count: 3 },
                { x: 9560, count: 3 },
                { x: 11780, count: 3 }
            ],
            springs: [
                { x: 4640, power: -9.8, color: '#E82020' },
                { x: 7260, power: -9.2, color: '#F8D020' },
                { x: 11180, power: -9.5, color: '#E82020' }
            ],
            monitors: [
                { x: 5110, y: -128, kind: 'shield' },
                { x: 7995, y: 74,   kind: 'rings' },
                { x: 11340, y: 52,  kind: 'shield' }
            ],
            ringLines: [
                [200, 6, 24, -18, 0],
                [760, 6, 28, -22, 0],
                [2480, 6, 30, -44, 38, 120],
                [3480, 5, 24, -24, 0, 118],
                [4740, 6, 24, -20, 0, -116],
                [5040, 7, 24, -20, 0, -128],
                [5820, 7, 26, -24, 0],
                [7770, 4, 22, -20, 0, 92],
                [7980, 4, 22, -20, 0, 74],
                [8960, 6, 30, -44, 34, 96],
                [10000, 7, 36, -24, 22, 196],
                [11560, 8, 26, -20, 0]
            ],
            badniks: [
                { type: 'motobug', x: 440,  y: 96,  minX: 300,  maxX: 500,  vx: -1.1 },
                { type: 'buzzer',  x: 3160, y: 44,  minX: 2960, maxX: 3300, vx: -1.3, baseY: 44 },
                { type: 'masher',  x: 3600, y: 240, baseY: 240, timer: 18 },
                { type: 'motobug', x: 5180, y: -20, minX: 4960, maxX: 5340, vx: -1.2 },
                { type: 'buzzer',  x: 7860, y: 26,  minX: 7680, maxX: 8100, vx: -1.3, baseY: 26 },
                { type: 'motobug', x: 8740, y: 96,  minX: 8580, maxX: 8920, vx: -1.3 },
                { type: 'masher',  x: 10130, y: 240, baseY: 240, timer: 24 },
                { type: 'buzzer',  x: 10840, y: 104, minX: 10600, maxX: 11020, vx: -1.4, baseY: 104 },
                { type: 'motobug', x: 11960, y: 136, minX: 11800, maxX: 12120, vx: -1.3 }
            ],
            checkpoints: [2860, 7280],
            props: spreadProps(12800, 460)
        },

        // ---------------------------------------------------------------------
        // 3. IRON FACTORY ZONE — ACT 1 (Chemical Plant Elevators & Boost Chasms)
        // ---------------------------------------------------------------------
        {
            id: 'ifz-1',
            zone: 'IRON FACTORY',
            act: 1,
            theme: 'factory',
            length: 12600,
            signpostX: 12050,
            parTimeSec: 60,
            parRings: 55,
            minCamY: -300,
            maxCamY: 145,
            pitY: 375,
            segments: makeSegments([
                { end: 720,   kind: 'flat', y: 176 },
                { end: 940,   kind: 'gap' },                         // Opening boost-vat jump (220px!)
                { end: 1620,  kind: 'flat', y: 176 },
                { end: 2140,  kind: 'gap' },                         // Vertical elevator climb over coolant vat!
                { end: 2980,  kind: 'flat', y: 24 },                 // Upper steel gantry (Y = 24!)
                { end: 3680,  kind: 'ramp', y1: 24, y2: 224 },       // 200px high-speed steel chute!
                { end: 4540,  kind: 'flat', y: 224 },                // Steel Loop runway
                { end: 4760,  kind: 'gap' },                         // Post-loop boost jump (220px)
                { end: 5480,  kind: 'ramp', y1: 224, y2: 120 },
                { end: 6100,  kind: 'gap' },                         // Twin horizontal moving catwalks!
                { end: 6820,  kind: 'flat', y: 112 },
                { end: 7440,  kind: 'ramp', y1: 112, y2: -40 },      // Ascent to upper reactor deck!
                { end: 8220,  kind: 'flat', y: -40 },
                { end: 8420,  kind: 'gap' },                         // High-altitude gantry jump (200px)
                { end: 9160,  kind: 'ramp', y1: -40, y2: 184 },      // 224px plunge!
                { end: 9660,  kind: 'gap' },                         // Stepping-stone vat crossing
                { end: 10460, kind: 'sin', base: 184, amp: -42 },
                { end: 10680, kind: 'gap' },                         // Final boost chasm (220px)
                { end: 12600, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 4120, cy: 166, r: 58, groundY: 224 }],
            platforms: [
                // Vertical elevators climbing from Y=176 up to Y=24 (1620..2140)
                { x: 1680, y: 128, w: 92, type: 'moving', moveAxis: 'y', moveRange: 48, moveSpeed: 0.036, phase: 0 },
                { x: 1860, y: 76,  w: 92, type: 'moving', moveAxis: 'y', moveRange: 46, moveSpeed: 0.036, phase: 2.0 },
                { x: 2020, y: 36,  w: 90, type: 'ledge' },
                // High catwalk above gantry (2360..2860)
                { x: 2440, y: -64, w: 180, type: 'ledge' },
                { x: 2700, y: -72, w: 180, type: 'ledge' },
                // Twin horizontal moving catwalks over 5480..6100
                { x: 5600, y: 118, w: 96, type: 'moving', moveAxis: 'x', moveRange: 70, moveSpeed: 0.035, phase: 0 },
                { x: 5890, y: 114, w: 96, type: 'moving', moveAxis: 'x', moveRange: 70, moveSpeed: 0.035, phase: 3.1 },
                // Upper reactor secret ledge
                { x: 7660, y: -128, w: 180, type: 'ledge' },
                // Stepping stones over 9160..9660
                { x: 9230, y: 182, w: 96, type: 'ledge' },
                { x: 9440, y: 168, w: 96, type: 'ledge' }
            ],
            boostPads: [
                { x: 650,  dir: 1, power: 11.4 },
                { x: 3740, dir: 1, power: 11.6 },
                { x: 4480, dir: 1, power: 11.5 },
                { x: 8150, dir: 1, power: 11.5 },
                { x: 10400, dir: 1, power: 11.6 },
                { x: 11200, dir: 1, power: 11.6 }
            ],
            spikes: [
                { x: 1260, count: 3 },
                { x: 2620, count: 3 },
                { x: 5120, count: 3 },
                { x: 6460, count: 3 },
                { x: 7900, count: 3 },
                { x: 10020, count: 3 },
                { x: 11580, count: 3 }
            ],
            springs: [
                { x: 2340, power: -9.6, color: '#E82020' },
                { x: 7580, power: -9.6, color: '#E82020' },
                { x: 9520, power: -9.0, color: '#F8D020' }
            ],
            monitors: [
                { x: 2780, y: -72, kind: 'shield' },
                { x: 7740, y: -128, kind: 'rings' },
                { x: 9270, y: 182, kind: 'shield' }
            ],
            ringLines: [
                [260, 6, 22, -18, 0],
                [720, 6, 30, -44, 36, 176],
                [2460, 6, 24, -20, 0, -64],
                [2720, 6, 24, -20, 0, -72],
                [3280, 6, 28, -22, 0],
                [4540, 6, 30, -44, 36, 224],
                [5640, 5, 26, -24, 0, 116],
                [5920, 5, 26, -24, 0, 112],
                [7680, 6, 24, -20, 0, -128],
                [8220, 6, 28, -42, 34, -40],
                [9250, 4, 22, -20, 0, 182],
                [9460, 4, 22, -20, 0, 168],
                [10460, 6, 30, -44, 36, 184],
                [11320, 8, 24, -20, 0]
            ],
            badniks: [
                { type: 'motobug', x: 1460, y: 176, minX: 1320, maxX: 1600, vx: -1.2 },
                { type: 'buzzer',  x: 2240, y: -16, minX: 2040, maxX: 2420, vx: -1.3, baseY: -16 },
                { type: 'motobug', x: 5340, y: 140, minX: 5180, maxX: 5460, vx: -1.3 },
                { type: 'masher',  x: 5760, y: 240, baseY: 240, timer: 20 },
                { type: 'motobug', x: 6680, y: 112, minX: 6500, maxX: 6800, vx: -1.3 },
                { type: 'buzzer',  x: 8040, y: -92, minX: 7820, maxX: 8220, vx: -1.4, baseY: -92 },
                { type: 'masher',  x: 9380, y: 240, baseY: 240, timer: 24 },
                { type: 'buzzer',  x: 10240, y: 108, minX: 10040, maxX: 10420, vx: -1.4, baseY: 108 },
                { type: 'motobug', x: 11780, y: 176, minX: 11640, maxX: 11940, vx: -1.4 }
            ],
            checkpoints: [4840, 8520],
            props: spreadProps(12600, 460)
        },

        // ---------------------------------------------------------------------
        // 4. IRON FACTORY ZONE — ACT 2 (Reactor Gauntlet & Twin Steel Loops)
        // ---------------------------------------------------------------------
        {
            id: 'ifz-2',
            zone: 'IRON FACTORY',
            act: 2,
            theme: 'factory',
            length: 13600,
            signpostX: 13050,
            parTimeSec: 65,
            parRings: 62,
            minCamY: -310,
            maxCamY: 150,
            pitY: 380,
            segments: makeSegments([
                { end: 520,   kind: 'flat', y: 40 },                 // Upper reactor entry
                { end: 1180,  kind: 'ramp', y1: 40, y2: 230 },       // Steep 190px drop into reactor trench!
                { end: 2040,  kind: 'flat', y: 230 },                // Loop 1 runway
                { end: 2280,  kind: 'gap' },                         // High-speed vat leap (240px!)
                { end: 2940,  kind: 'flat', y: 210 },
                { end: 3560,  kind: 'gap' },                         // Vertical elevator shaft climb!
                { end: 4380,  kind: 'flat', y: -48 },                // Sky Gantry (-48!)
                { end: 4600,  kind: 'gap' },                         // Gantry jump (220px)
                { end: 5340,  kind: 'ramp', y1: -48, y2: 160 },
                { end: 5980,  kind: 'gap' },                         // Fast moving-platform vat crossing
                { end: 6680,  kind: 'ramp', y1: 160, y2: 232 },
                { end: 7580,  kind: 'flat', y: 232 },                // Loop 2 runway!
                { end: 8160,  kind: 'ramp', y1: 232, y2: 80 },
                { end: 8380,  kind: 'gap' },                         // Boost jump (220px)
                { end: 9240,  kind: 'sin', base: 80, amp: -54 },
                { end: 9840,  kind: 'gap' },                         // Multi-platform reactor chasm
                { end: 10680, kind: 'ramp', y1: 88, y2: 196 },
                { end: 10900, kind: 'gap' },                         // Final vat leap (220px)
                { end: 11800, kind: 'sin', base: 184, amp: -44 },
                { end: 13600, kind: 'flat', y: 176 }
            ]),
            loops: [
                { cx: 1620, cy: 172, r: 58, groundY: 230 },
                { cx: 7140, cy: 174, r: 58, groundY: 232 }
            ],
            platforms: [
                // Vertical elevator shaft (2940..3560) climbing from Y=210 to Y=-48
                { x: 3000, y: 148, w: 92, type: 'moving', moveAxis: 'y', moveRange: 54, moveSpeed: 0.04, phase: 0 },
                { x: 3200, y: 54,  w: 92, type: 'moving', moveAxis: 'y', moveRange: 54, moveSpeed: 0.04, phase: 1.8 },
                { x: 3400, y: -24, w: 96, type: 'moving', moveAxis: 'y', moveRange: 44, moveSpeed: 0.04, phase: 3.4 },
                // Fast moving catwalks (5340..5980)
                { x: 5460, y: 158, w: 92, type: 'moving', moveAxis: 'x', moveRange: 75, moveSpeed: 0.042, phase: 0 },
                { x: 5760, y: 152, w: 92, type: 'moving', moveAxis: 'x', moveRange: 75, moveSpeed: 0.042, phase: 2.8 },
                // Upper reactor bonus ledges
                { x: 3860, y: -136, w: 180, type: 'ledge' },
                // Chasm crossing (9240..9840)
                { x: 9320, y: 84,  w: 92, type: 'ledge' },
                { x: 9520, y: 68,  w: 92, type: 'moving', moveAxis: 'y', moveRange: 42, moveSpeed: 0.038, phase: 1.0 },
                { x: 9700, y: 82,  w: 90, type: 'ledge' }
            ],
            boostPads: [
                { x: 1240, dir: 1, power: 11.6 },
                { x: 1980, dir: 1, power: 11.6 },
                { x: 4320, dir: 1, power: 11.5 },
                { x: 6760, dir: 1, power: 11.7 },
                { x: 8100, dir: 1, power: 11.6 },
                { x: 10620, dir: 1, power: 11.6 },
                { x: 12180, dir: 1, power: 11.7 }
            ],
            spikes: [
                { x: 2560, count: 3 },
                { x: 4060, count: 3 },
                { x: 5040, count: 3 },
                { x: 6320, count: 3 },
                { x: 8740, count: 3 },
                { x: 10240, count: 3 },
                { x: 11380, count: 3 },
                { x: 12560, count: 3 }
            ],
            springs: [
                { x: 3760, power: -9.8, color: '#E82020' },
                { x: 7680, power: -9.4, color: '#F8D020' },
                { x: 11880, power: -9.2, color: '#E82020' }
            ],
            monitors: [
                { x: 3940, y: -136, kind: 'shield' },
                { x: 9360, y: 84,   kind: 'rings' },
                { x: 11100, y: 184, kind: 'shield' }
            ],
            ringLines: [
                [180, 6, 24, -18, 0],
                [760, 6, 28, -22, 0],
                [2040, 6, 32, -46, 38, 224],
                [3880, 6, 24, -20, 0, -136],
                [4380, 6, 30, -44, 34, -48],
                [5480, 5, 24, -24, 0, 156],
                [5780, 5, 24, -24, 0, 150],
                [8160, 6, 30, -44, 36, 80],
                [9340, 4, 22, -20, 0, 84],
                [9720, 4, 22, -20, 0, 82],
                [10680, 6, 30, -44, 36, 196],
                [12280, 8, 26, -20, 0]
            ],
            badniks: [
                { type: 'motobug', x: 2740, y: 210, minX: 2600, maxX: 2900, vx: -1.3 },
                { type: 'buzzer',  x: 4180, y: -98, minX: 3960, maxX: 4340, vx: -1.4, baseY: -98 },
                { type: 'masher',  x: 5620, y: 245, baseY: 245, timer: 18 },
                { type: 'motobug', x: 6520, y: 196, minX: 6360, maxX: 6660, vx: -1.4 },
                { type: 'buzzer',  x: 8960, y: 12,  minX: 8740, maxX: 9180, vx: -1.5, baseY: 12 },
                { type: 'masher',  x: 9520, y: 245, baseY: 245, timer: 22 },
                { type: 'motobug', x: 10460, y: 164, minX: 10280, maxX: 10620, vx: -1.4 },
                { type: 'buzzer',  x: 11600, y: 98, minX: 11380, maxX: 11780, vx: -1.5, baseY: 98 },
                { type: 'motobug', x: 12760, y: 176, minX: 12600, maxX: 12920, vx: -1.4 }
            ],
            checkpoints: [4720, 8520],
            props: spreadProps(13600, 480)
        },

        // ---------------------------------------------------------------------
        // 5. LAVA CAVERN ZONE — ACT 1 (Obsidian Stepping Pillars & Lava Chasms)
        // ---------------------------------------------------------------------
        {
            id: 'lcz-1',
            zone: 'LAVA CAVERN',
            act: 1,
            theme: 'lava',
            length: 12800,
            signpostX: 12250,
            parTimeSec: 62,
            parRings: 55,
            minCamY: -300,
            maxCamY: 150,
            pitY: 370,
            segments: makeSegments([
                { end: 640,   kind: 'flat', y: 84 },                 // High volcanic rim!
                { end: 1320,  kind: 'gap' },                         // 3 basalt pillars over open lava!
                { end: 2120,  kind: 'ramp', y1: 84, y2: 226 },       // 142px volcanic chute dive!
                { end: 2980,  kind: 'flat', y: 226 },                // Obsidian Loop runway
                { end: 3220,  kind: 'gap' },                         // Boost jump over lava river (240px!)
                { end: 3980,  kind: 'ramp', y1: 210, y2: 64 },       // Steep climb
                { end: 4160,  kind: 'gap' },                         // Open lava fissure (180px)
                { end: 4920,  kind: 'sin', base: 64, amp: -46 },
                { end: 5560,  kind: 'gap' },                         // Moving magma rafts over wide lava lake!
                { end: 6320,  kind: 'ramp', y1: 72, y2: -56 },       // Climb to obsidian spire ridge!
                { end: 7160,  kind: 'flat', y: -56 },                // High volcanic ridge
                { end: 7360,  kind: 'gap' },                         // High-altitude fissure jump (200px)
                { end: 8140,  kind: 'ramp', y1: -56, y2: 210 },      // Massive 266px plunge!!
                { end: 8820,  kind: 'sin', base: 210, amp: -48 },
                { end: 9440,  kind: 'gap' },                         // Lava stepping stones + Masher
                { end: 10260, kind: 'ramp', y1: 180, y2: 96 },
                { end: 10480, kind: 'gap' },                         // Boost lava jump (220px)
                { end: 11360, kind: 'ramp', y1: 96, y2: 176 },
                { end: 12800, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 2560, cy: 168, r: 58, groundY: 226 }],
            platforms: [
                // 3 volcanic stepping pillars over opening lava pit (640..1320)
                { x: 720,  y: 92,  w: 88, type: 'ledge' },
                { x: 930,  y: 78,  w: 88, type: 'ledge' },
                { x: 1140, y: 88,  w: 92, type: 'ledge' },
                // Moving magma rafts over 4920..5560
                { x: 5040, y: 78,  w: 94, type: 'moving', moveAxis: 'x', moveRange: 72, moveSpeed: 0.036, phase: 0 },
                { x: 5340, y: 66,  w: 94, type: 'moving', moveAxis: 'x', moveRange: 72, moveSpeed: 0.036, phase: 2.9 },
                // Upper obsidian High Road above 6320..7160
                { x: 6520, y: -144, w: 180, type: 'ledge' },
                { x: 6820, y: -152, w: 190, type: 'ledge' },
                // Stepping pillars over 8820..9440
                { x: 8900, y: 194, w: 92, type: 'ledge' },
                { x: 9100, y: 176, w: 92, type: 'moving', moveAxis: 'y', moveRange: 38, moveSpeed: 0.038, phase: 0.5 },
                { x: 9290, y: 184, w: 92, type: 'ledge' }
            ],
            boostPads: [
                { x: 2180, dir: 1, power: 11.6 },
                { x: 2920, dir: 1, power: 11.6 },
                { x: 7100, dir: 1, power: 11.5 },
                { x: 10200, dir: 1, power: 11.6 },
                { x: 11460, dir: 1, power: 11.6 }
            ],
            spikes: [
                { x: 1680, count: 3 },
                { x: 3580, count: 3 },
                { x: 4580, count: 3 },
                { x: 6760, count: 3 },
                { x: 8480, count: 3 },
                { x: 9820, count: 3 },
                { x: 11800, count: 3 }
            ],
            springs: [
                { x: 6440, power: -9.8, color: '#E82020' },
                { x: 8220, power: -9.2, color: '#F8D020' }
            ],
            monitors: [
                { x: 960,  y: 78,   kind: 'rings' },
                { x: 6900, y: -152, kind: 'shield' },
                { x: 8940, y: 194,  kind: 'shield' }
            ],
            ringLines: [
                [220, 6, 22, -18, 0],
                [740, 3, 24, -22, 0, 92],
                [950, 3, 24, -22, 0, 78],
                [1160, 3, 24, -22, 0, 88],
                [2980, 6, 32, -46, 38, 224],
                [3980, 5, 28, -42, 34, 64],
                [5060, 5, 24, -24, 0, 76],
                [5360, 5, 24, -24, 0, 64],
                [6540, 6, 24, -20, 0, -144],
                [6840, 6, 24, -20, 0, -152],
                [7640, 7, 28, -24, 0],
                [8920, 4, 22, -20, 0, 194],
                [10260, 6, 30, -44, 36, 96],
                [11560, 8, 26, -20, 0]
            ],
            badniks: [
                { type: 'masher',  x: 1050, y: 245, baseY: 245, timer: 18 },
                { type: 'motobug', x: 3800, y: 112, minX: 3640, maxX: 3940, vx: -1.3 },
                { type: 'buzzer',  x: 4740, y: 4,   minX: 4520, maxX: 4900, vx: -1.4, baseY: 4 },
                { type: 'masher',  x: 5220, y: 245, baseY: 245, timer: 22 },
                { type: 'motobug', x: 6960, y: -56, minX: 6780, maxX: 7080, vx: -1.4 },
                { type: 'buzzer',  x: 8660, y: 120, minX: 8440, maxX: 8800, vx: -1.4, baseY: 120 },
                { type: 'masher',  x: 9120, y: 245, baseY: 245, timer: 20 },
                { type: 'motobug', x: 10020, y: 120, minX: 9860, maxX: 10180, vx: -1.4 },
                { type: 'motobug', x: 11980, y: 176, minX: 11840, maxX: 12120, vx: -1.4 }
            ],
            checkpoints: [3360, 7480],
            props: spreadProps(12800, 460)
        },

        // ---------------------------------------------------------------------
        // 6. LAVA CAVERN ZONE — ACT 2 (Volcanic Core Double Loop & Huge Swings)
        // ---------------------------------------------------------------------
        {
            id: 'lcz-2',
            zone: 'LAVA CAVERN',
            act: 2,
            theme: 'lava',
            length: 13800,
            signpostX: 13250,
            parTimeSec: 68,
            parRings: 64,
            minCamY: -320,
            maxCamY: 155,
            pitY: 380,
            segments: makeSegments([
                { end: 520,   kind: 'flat', y: 20 },                 // High volcano rim
                { end: 1260,  kind: 'ramp', y1: 20, y2: 232 },       // 212px volcanic chute!
                { end: 2140,  kind: 'flat', y: 232 },                // Loop 1!
                { end: 2380,  kind: 'gap' },                         // Boost jump over magma (240px)
                { end: 3120,  kind: 'sin', base: 212, amp: -52 },
                { end: 3820,  kind: 'gap' },                         // Vertical lava-lift ascent!
                { end: 4680,  kind: 'flat', y: -64 },                // Sky Obsidian Ridge (-64!)
                { end: 4900,  kind: 'gap' },                         // High fissure jump (220px)
                { end: 5720,  kind: 'ramp', y1: -64, y2: 148 },
                { end: 6400,  kind: 'gap' },                         // Fast moving magma rafts!
                { end: 7020,  kind: 'ramp', y1: 148, y2: 232 },
                { end: 7940,  kind: 'flat', y: 232 },                // Loop 2!
                { end: 8560,  kind: 'ramp', y1: 232, y2: 72 },
                { end: 8780,  kind: 'gap' },                         // Boost fissure jump (220px)
                { end: 9660,  kind: 'sin', base: 72, amp: -56 },
                { end: 10320, kind: 'gap' },                         // Stepping pillars + moving raft
                { end: 11180, kind: 'ramp', y1: 88, y2: 204 },
                { end: 11400, kind: 'gap' },                         // Final magma boost leap (220px)
                { end: 12280, kind: 'sin', base: 184, amp: -48 },
                { end: 13800, kind: 'flat', y: 176 }
            ]),
            loops: [
                { cx: 1700, cy: 174, r: 58, groundY: 232 },
                { cx: 7480, cy: 174, r: 58, groundY: 232 }
            ],
            platforms: [
                // Vertical lava-lifts (3120..3820) climbing Y=212 -> Y=-64
                { x: 3200, y: 144, w: 92, type: 'moving', moveAxis: 'y', moveRange: 56, moveSpeed: 0.042, phase: 0 },
                { x: 3420, y: 44,  w: 92, type: 'moving', moveAxis: 'y', moveRange: 56, moveSpeed: 0.042, phase: 1.9 },
                { x: 3640, y: -38, w: 94, type: 'moving', moveAxis: 'y', moveRange: 44, moveSpeed: 0.042, phase: 3.5 },
                // Fast moving magma rafts (5720..6400)
                { x: 5840, y: 148, w: 92, type: 'moving', moveAxis: 'x', moveRange: 78, moveSpeed: 0.044, phase: 0 },
                { x: 6160, y: 142, w: 92, type: 'moving', moveAxis: 'x', moveRange: 78, moveSpeed: 0.044, phase: 2.8 },
                // Sky bonus ledges
                { x: 4100, y: -152, w: 180, type: 'ledge' },
                // Lava crossing (9660..10320)
                { x: 9740, y: 78,  w: 88, type: 'ledge' },
                { x: 9950, y: 66,  w: 92, type: 'moving', moveAxis: 'x', moveRange: 64, moveSpeed: 0.042, phase: 0.8 },
                { x: 10180, y: 82, w: 88, type: 'ledge' }
            ],
            boostPads: [
                { x: 1320, dir: 1, power: 11.7 },
                { x: 2080, dir: 1, power: 11.7 },
                { x: 4620, dir: 1, power: 11.6 },
                { x: 7080, dir: 1, power: 11.8 },
                { x: 8500, dir: 1, power: 11.7 },
                { x: 11120, dir: 1, power: 11.7 },
                { x: 12460, dir: 1, power: 11.8 }
            ],
            spikes: [
                { x: 2740, count: 3 },
                { x: 4320, count: 3 },
                { x: 5340, count: 3 },
                { x: 6740, count: 3 },
                { x: 9160, count: 3 },
                { x: 10680, count: 3 },
                { x: 11780, count: 3 },
                { x: 12800, count: 3 }
            ],
            springs: [
                { x: 4000, power: -9.8, color: '#E82020' },
                { x: 8040, power: -9.4, color: '#F8D020' }
            ],
            monitors: [
                { x: 4180, y: -152, kind: 'shield' },
                { x: 9780, y: 78,   kind: 'rings' },
                { x: 11580, y: 184, kind: 'shield' }
            ],
            ringLines: [
                [180, 6, 24, -18, 0],
                [800, 7, 28, -22, 0],
                [2140, 6, 32, -46, 38, 224],
                [4120, 6, 24, -20, 0, -152],
                [4680, 6, 30, -44, 34, -64],
                [5860, 5, 24, -24, 0, 146],
                [6180, 5, 24, -24, 0, 140],
                [8560, 6, 30, -44, 36, 72],
                [9760, 4, 22, -20, 0, 78],
                [10200, 4, 22, -20, 0, 82],
                [11180, 6, 30, -44, 36, 204],
                [12560, 8, 26, -20, 0]
            ],
            badniks: [
                { type: 'motobug', x: 2940, y: 190, minX: 2780, maxX: 3080, vx: -1.4 },
                { type: 'buzzer',  x: 4460, y: -112, minX: 4220, maxX: 4620, vx: -1.5, baseY: -112 },
                { type: 'masher',  x: 6020, y: 245, baseY: 245, timer: 16 },
                { type: 'motobug', x: 6900, y: 212, minX: 6760, maxX: 7000, vx: -1.4 },
                { type: 'buzzer',  x: 9380, y: 8,   minX: 9160, maxX: 9600, vx: -1.5, baseY: 8 },
                { type: 'masher',  x: 9980, y: 245, baseY: 245, timer: 20 },
                { type: 'motobug', x: 10940, y: 180, minX: 10720, maxX: 11080, vx: -1.5 },
                { type: 'buzzer',  x: 12040, y: 98, minX: 11820, maxX: 12240, vx: -1.6, baseY: 98 },
                { type: 'motobug', x: 12980, y: 176, minX: 12840, maxX: 13140, vx: -1.5 }
            ],
            checkpoints: [5020, 8920],
            props: spreadProps(13800, 480)
        },

        // ---------------------------------------------------------------------
        // 7. BLAZING JUNGLE ZONE — ACT 1 (Wildfire Canopy Escape & High Roads)
        // ---------------------------------------------------------------------
        {
            id: 'bjz-1',
            zone: 'BLAZING JUNGLE',
            act: 1,
            theme: 'jungle_fire',
            length: 13200,
            signpostX: 12650,
            parTimeSec: 64,
            parRings: 60,
            minCamY: -310,
            maxCamY: 150,
            pitY: 375,
            segments: makeSegments([
                { end: 620,   kind: 'flat', y: 164 },
                { end: 1260,  kind: 'ramp', y1: 164, y2: 36 },       // Fast climb into burning canopy!
                { end: 1460,  kind: 'gap' },                         // Flaming ravine jump (200px)
                { end: 2180,  kind: 'ramp', y1: 36, y2: 220 },       // 184px wildfire dive!
                { end: 3060,  kind: 'flat', y: 220 },                // Blazing Loop!
                { end: 3300,  kind: 'gap' },                         // Boost jump over fire river (240px!)
                { end: 4060,  kind: 'sin', base: 196, amp: -54 },
                { end: 4720,  kind: 'gap' },                         // Moving vine-rafts over fire river!
                { end: 5480,  kind: 'ramp', y1: 160, y2: -52 },      // Towering temple ascent!
                { end: 6420,  kind: 'flat', y: -52 },                // Burning Treetop High Road!
                { end: 6620,  kind: 'gap' },                         // Treetop leap (200px)
                { end: 7440,  kind: 'ramp', y1: -52, y2: 212 },      // 264px rollercoaster plunge!
                { end: 8160,  kind: 'sin', base: 212, amp: -50 },
                { end: 8780,  kind: 'gap' },                         // Charred temple pillars over river
                { end: 9620,  kind: 'ramp', y1: 184, y2: 64 },
                { end: 9840,  kind: 'gap' },                         // Boost chasm (220px)
                { end: 10680, kind: 'sin', base: 64, amp: -44 },
                { end: 11520, kind: 'ramp', y1: 64, y2: 176 },       // Blazing downhill finale!
                { end: 13200, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 2640, cy: 162, r: 58, groundY: 220 }],
            platforms: [
                // Moving vine-timber rafts over 4060..4720
                { x: 4180, y: 176, w: 94, type: 'moving', moveAxis: 'x', moveRange: 74, moveSpeed: 0.04, phase: 0 },
                { x: 4500, y: 164, w: 94, type: 'moving', moveAxis: 'x', moveRange: 74, moveSpeed: 0.04, phase: 2.8 },
                // Sky Canopy High Road above 5480..6620
                { x: 5720, y: -144, w: 180, type: 'ledge' },
                { x: 6040, y: -156, w: 190, type: 'ledge' },
                { x: 6360, y: -138, w: 180, type: 'ledge' },
                // Temple pillars over 8160..8780
                { x: 8240, y: 194, w: 92, type: 'ledge' },
                { x: 8440, y: 176, w: 92, type: 'moving', moveAxis: 'y', moveRange: 40, moveSpeed: 0.04, phase: 0.6 },
                { x: 8630, y: 184, w: 92, type: 'ledge' },
                // Final high route
                { x: 10840, y: -24, w: 180, type: 'ledge' }
            ],
            boostPads: [
                { x: 1190, dir: 1, power: 11.4 },
                { x: 2240, dir: 1, power: 11.7 },
                { x: 3000, dir: 1, power: 11.7 },
                { x: 6350, dir: 1, power: 11.6 },
                { x: 9560, dir: 1, power: 11.7 },
                { x: 11680, dir: 1, power: 11.8 }
            ],
            spikes: [
                { x: 1780, count: 3 },
                { x: 3640, count: 3 },
                { x: 5960, count: 3 },
                { x: 7780, count: 3 },
                { x: 9180, count: 3 },
                { x: 10280, count: 3 },
                { x: 12080, count: 3 }
            ],
            springs: [
                { x: 5640, power: -9.8, color: '#E82020' },
                { x: 7520, power: -9.2, color: '#F8D020' },
                { x: 10760, power: -9.6, color: '#E82020' }
            ],
            monitors: [
                { x: 6120, y: -156, kind: 'shield' },
                { x: 8280, y: 194,  kind: 'rings' },
                { x: 10920, y: -24, kind: 'shield' }
            ],
            ringLines: [
                [220, 6, 22, -18, 0],
                [1260, 6, 28, -42, 34, 36],
                [3060, 6, 32, -46, 38, 220],
                [4200, 5, 24, -24, 0, 174],
                [4520, 5, 24, -24, 0, 162],
                [5740, 6, 24, -20, 0, -144],
                [6060, 7, 24, -20, 0, -156],
                [6920, 7, 28, -24, 0],
                [8260, 4, 22, -20, 0, 194],
                [9620, 6, 30, -44, 36, 64],
                [10860, 6, 24, -20, 0, -24],
                [11800, 8, 26, -20, 0]
            ],
            badniks: [
                { type: 'motobug', x: 500,  y: 164, minX: 360,  maxX: 600,  vx: -1.3 },
                { type: 'buzzer',  x: 3860, y: 112, minX: 3660, maxX: 4040, vx: -1.5, baseY: 112 },
                { type: 'masher',  x: 4360, y: 245, baseY: 245, timer: 18 },
                { type: 'motobug', x: 6180, y: -52, minX: 6000, maxX: 6340, vx: -1.4 },
                { type: 'buzzer',  x: 7960, y: 124, minX: 7740, maxX: 8140, vx: -1.5, baseY: 124 },
                { type: 'masher',  x: 8460, y: 245, baseY: 245, timer: 20 },
                { type: 'motobug', x: 9380, y: 108, minX: 9220, maxX: 9540, vx: -1.5 },
                { type: 'buzzer',  x: 10500, y: -8, minX: 10280, maxX: 10660, vx: -1.5, baseY: -8 },
                { type: 'motobug', x: 12280, y: 176, minX: 12120, maxX: 12460, vx: -1.5 }
            ],
            checkpoints: [3440, 7560],
            props: spreadProps(13200, 460)
        },

        // ---------------------------------------------------------------------
        // 8. BLAZING JUNGLE ZONE — ACT 2 (Grand Finale Speedway!)
        // ---------------------------------------------------------------------
        {
            id: 'bjz-2',
            zone: 'BLAZING JUNGLE',
            act: 2,
            theme: 'jungle_fire',
            length: 14600,
            signpostX: 14050,
            parTimeSec: 72,
            parRings: 70,
            minCamY: -330,
            maxCamY: 155,
            pitY: 385,
            segments: makeSegments([
                { end: 520,   kind: 'flat', y: 16 },                 // High cliff start!
                { end: 1280,  kind: 'ramp', y1: 16, y2: 232 },       // 216px opening plunge!
                { end: 2180,  kind: 'flat', y: 232 },                // Loop 1!
                { end: 2440,  kind: 'gap' },                         // Blazing boost leap (260px!)
                { end: 3180,  kind: 'sin', base: 204, amp: -54 },
                { end: 3920,  kind: 'gap' },                         // Vertical ascent over inferno chasm!
                { end: 4860,  kind: 'flat', y: -76 },                // Sky Canopy Speedway (-76!)
                { end: 5100,  kind: 'gap' },                         // High-speed canopy leap (240px)
                { end: 5960,  kind: 'ramp', y1: -76, y2: 148 },
                { end: 6660,  kind: 'gap' },                         // Fast moving-raft inferno crossing
                { end: 7280,  kind: 'ramp', y1: 148, y2: 232 },
                { end: 8200,  kind: 'flat', y: 232 },                // Loop 2!
                { end: 8820,  kind: 'ramp', y1: 232, y2: 60 },
                { end: 9060,  kind: 'gap' },                         // Boost jump (240px)
                { end: 9960,  kind: 'sin', base: 60, amp: -58 },
                { end: 10680, kind: 'gap' },                         // Finale temple pillar gauntlet
                { end: 11560, kind: 'ramp', y1: 72, y2: 204 },
                { end: 11800, kind: 'gap' },                         // Final boost chasm (240px)
                { end: 12780, kind: 'sin', base: 184, amp: -54 },
                { end: 14600, kind: 'flat', y: 176 }
            ]),
            loops: [
                { cx: 1720, cy: 174, r: 58, groundY: 232 },
                { cx: 7740, cy: 174, r: 58, groundY: 232 }
            ],
            platforms: [
                // Vertical ascent platforms (3180..3920) Y=204 -> Y=-76
                { x: 3260, y: 136, w: 92, type: 'moving', moveAxis: 'y', moveRange: 58, moveSpeed: 0.044, phase: 0 },
                { x: 3490, y: 32,  w: 92, type: 'moving', moveAxis: 'y', moveRange: 58, moveSpeed: 0.044, phase: 1.9 },
                { x: 3720, y: -48, w: 96, type: 'moving', moveAxis: 'y', moveRange: 44, moveSpeed: 0.044, phase: 3.4 },
                // Ultra-high bonus canopy above 4860
                { x: 4220, y: -168, w: 190, type: 'ledge' },
                // Fast moving rafts (5960..6660)
                { x: 6090, y: 148, w: 92, type: 'moving', moveAxis: 'x', moveRange: 80, moveSpeed: 0.046, phase: 0 },
                { x: 6420, y: 142, w: 92, type: 'moving', moveAxis: 'x', moveRange: 80, moveSpeed: 0.046, phase: 2.9 },
                // Finale pillar gauntlet (9960..10680)
                { x: 10040, y: 68, w: 88, type: 'ledge' },
                { x: 10260, y: 54, w: 92, type: 'moving', moveAxis: 'x', moveRange: 66, moveSpeed: 0.045, phase: 0.7 },
                { x: 10520, y: 72, w: 88, type: 'ledge' }
            ],
            boostPads: [
                { x: 1340, dir: 1, power: 11.8 },
                { x: 2120, dir: 1, power: 11.8 },
                { x: 4800, dir: 1, power: 11.8 },
                { x: 7340, dir: 1, power: 11.8 },
                { x: 8760, dir: 1, power: 11.8 },
                { x: 11500, dir: 1, power: 11.8 },
                { x: 13040, dir: 1, power: 11.8 }
            ],
            spikes: [
                { x: 2800, count: 3 },
                { x: 4480, count: 3 },
                { x: 5560, count: 3 },
                { x: 6980, count: 3 },
                { x: 9440, count: 3 },
                { x: 11060, count: 3 },
                { x: 12220, count: 3 },
                { x: 13440, count: 3 }
            ],
            springs: [
                { x: 4120, power: -9.8, color: '#E82020' },
                { x: 8300, power: -9.5, color: '#F8D020' }
            ],
            monitors: [
                { x: 4300, y: -168, kind: 'shield' },
                { x: 10080, y: 68,  kind: 'rings' },
                { x: 11980, y: 184, kind: 'shield' },
                { x: 13260, y: 176, kind: 'rings' }
            ],
            ringLines: [
                [180, 6, 24, -18, 0],
                [800, 7, 28, -22, 0],
                [2180, 7, 32, -48, 40, 224],
                [4240, 7, 24, -20, 0, -168],
                [4860, 6, 32, -46, 36, -76],
                [6110, 5, 24, -24, 0, 146],
                [6440, 5, 24, -24, 0, 140],
                [8820, 6, 32, -46, 38, 60],
                [10060, 4, 22, -20, 0, 68],
                [10540, 4, 22, -20, 0, 72],
                [11560, 6, 32, -46, 38, 204],
                [13140, 9, 26, -20, 0]
            ],
            badniks: [
                { type: 'motobug', x: 2980, y: 182, minX: 2840, maxX: 3140, vx: -1.5 },
                { type: 'buzzer',  x: 4620, y: -126, minX: 4380, maxX: 4800, vx: -1.6, baseY: -126 },
                { type: 'masher',  x: 6260, y: 245, baseY: 245, timer: 16 },
                { type: 'motobug', x: 7140, y: 212, minX: 7000, maxX: 7260, vx: -1.5 },
                { type: 'buzzer',  x: 9660, y: -4,  minX: 9440, maxX: 9900, vx: -1.6, baseY: -4 },
                { type: 'masher',  x: 10300, y: 245, baseY: 245, timer: 18 },
                { type: 'motobug', x: 11300, y: 176, minX: 11100, maxX: 11460, vx: -1.5 },
                { type: 'buzzer',  x: 12520, y: 92, minX: 12280, maxX: 12740, vx: -1.6, baseY: 92 },
                { type: 'motobug', x: 13680, y: 176, minX: 13480, maxX: 13880, vx: -1.6 }
            ],
            checkpoints: [5240, 9200],
            props: spreadProps(14600, 480)
        }
    ];

    const STAGE_MAP = Object.fromEntries(STAGES.map((s) => [s.id, s]));

    // =========================================================================
    // HELPERS: STAGE LOOKUP, UNLOCKS, FORMATTING, & F-TO-S RANK FORMULA
    // =========================================================================
    function getStage(id) {
        return STAGE_MAP[id] || STAGES[0];
    }

    function getNextStageId(id) {
        const idx = STAGES.findIndex((s) => s.id === id);
        if (idx < 0 || idx >= STAGES.length - 1) return null;
        return STAGES[idx + 1].id;
    }

    function isUnlocked(stageId, progressMap) {
        const idx = STAGES.findIndex((s) => s.id === stageId);
        if (idx <= 0) return idx === 0;
        const prevId = STAGES[idx - 1].id;
        return Boolean(progressMap && progressMap[prevId] && progressMap[prevId].cleared);
    }

    function getFrontierStageId(progressMap) {
        for (const s of STAGES) {
            if (!progressMap || !progressMap[s.id] || !progressMap[s.id].cleared) {
                return s.id;
            }
        }
        return STAGES[STAGES.length - 1].id;
    }

    function formatTimeMs(ms) {
        const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
        const mins = Math.floor(totalSec / 60);
        const secs = String(totalSec % 60).padStart(2, '0');
        return `${mins}:${secs}`;
    }

    function computeRank(stageId, { timeMs, rings, score, deaths = 0 }) {
        const stage = getStage(stageId);
        const timeSec = Math.max(1, (timeMs || 0) / 1000);
        const timePts = timeSec <= stage.parTimeSec
            ? 55
            : Math.max(0, 55 - (timeSec - stage.parTimeSec) * 1.15);
        const ringPts = Math.min(35, (Math.max(0, rings || 0) / stage.parRings) * 35);
        const scorePts = Math.min(15, (Math.max(0, score || 0) / 3000) * 15);
        const deathPenalty = Math.max(0, deaths || 0) * 12;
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

    // =========================================================================
    // CHECKERED TERRAIN PATTERNS (CACHED PER THEME)
    // =========================================================================
    const patternCache = {};
    function getDirtPattern(ctx, themeKey) {
        if (patternCache[themeKey]) return patternCache[themeKey];
        const t = THEMES[themeKey] || THEMES.emerald;
        const p = document.createElement('canvas');
        p.width = 32;
        p.height = 32;
        const pc = p.getContext('2d');
        pc.fillStyle = t.dirtA;
        pc.fillRect(0, 0, 32, 32);
        pc.fillStyle = t.dirtB;
        pc.fillRect(0, 0, 16, 16);
        pc.fillRect(16, 16, 16, 16);
        pc.fillStyle = t.dirtHi;
        pc.fillRect(0, 14, 16, 2);
        pc.fillRect(16, 30, 16, 2);
        if (themeKey === 'factory') {
            pc.fillStyle = '#94a3b8';
            pc.fillRect(2, 2, 2, 2); pc.fillRect(12, 2, 2, 2);
            pc.fillRect(18, 18, 2, 2); pc.fillRect(28, 18, 2, 2);
        } else if (themeKey === 'lava') {
            pc.fillStyle = '#ea580c';
            pc.fillRect(4, 10, 6, 1);
            pc.fillRect(20, 24, 7, 1);
        } else if (themeKey === 'jungle_fire') {
            pc.fillStyle = '#65a30d';
            pc.fillRect(2, 2, 10, 1);
            pc.fillRect(18, 18, 10, 1);
        }
        patternCache[themeKey] = ctx.createPattern(p, 'repeat');
        return patternCache[themeKey];
    }

    // =========================================================================
    // THEMED 4-LAYER PARALLAX BACKGROUNDS (WITH SUBTLE VERTICAL PARALLAX!)
    // =========================================================================
    function drawBackground(ctx, stage, cameraX, cameraY, frameCount, VIEW_W, VIEW_H) {
        const theme = stage.theme;
        const py = Math.max(-28, Math.min(28, Math.floor(-(cameraY || 0) * 0.12)));

        if (theme === 'emerald') {
            const skyGrad = ctx.createLinearGradient(0, 0, 0, 145);
            skyGrad.addColorStop(0, '#1848C8');
            skyGrad.addColorStop(0.55, '#3888F8');
            skyGrad.addColorStop(1, '#88D0FF');
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, VIEW_W, VIEW_H);

            const cloudOffset = -(cameraX * 0.08 + frameCount * 0.12) % 440;
            const cloudTiles = Math.ceil(VIEW_W / 220) + 2;
            ctx.fillStyle = '#FFFFFF';
            for (let i = -1; i < cloudTiles; i++) {
                const cx = cloudOffset + i * 220;
                ctx.fillRect(cx + 20, 22 + Math.floor(py * 0.4), 72, 10);
                ctx.fillRect(cx + 34, 14 + Math.floor(py * 0.4), 44, 8);
                ctx.fillStyle = '#C8E8FF';
                ctx.fillRect(cx + 16, 30 + Math.floor(py * 0.4), 80, 4);
                ctx.fillStyle = '#FFFFFF';
            }

            const horizonY = 142 + py;
            const mtnOffset = -(cameraX * 0.16) % 200;
            const mtnTiles = Math.ceil(VIEW_W / 200) + 2;
            for (let i = -1; i < mtnTiles; i++) {
                const mx = mtnOffset + i * 200;
                ctx.fillStyle = '#287858';
                ctx.beginPath();
                ctx.moveTo(mx, horizonY); ctx.lineTo(mx + 60, horizonY - 68); ctx.lineTo(mx + 120, horizonY);
                ctx.fill();

                ctx.fillStyle = '#389868';
                ctx.beginPath();
                ctx.moveTo(mx + 80, horizonY); ctx.lineTo(mx + 145, horizonY - 58); ctx.lineTo(mx + 210, horizonY);
                ctx.fill();

                // Animated Waterfall Strip
                ctx.fillStyle = '#68C8FF';
                ctx.fillRect(mx + 140, horizonY - 46, 12, 46);
                ctx.fillStyle = '#FFFFFF';
                const wfShift = (frameCount * 2) % 12;
                for (let wy = horizonY - 46 + wfShift; wy < horizonY; wy += 12) {
                    ctx.fillRect(mx + 142, wy, 8, 4);
                }
            }

            ctx.fillStyle = '#1860D0';
            ctx.fillRect(0, horizonY, VIEW_W, VIEW_H - horizonY + 32);
            for (let wy = horizonY + 2; wy < VIEW_H + 16; wy += 6) {
                const shimmerX = (-(cameraX * (0.2 + Math.max(0, wy - horizonY) * 0.004)) + frameCount * 0.5) % 48;
                ctx.fillStyle = wy % 12 === 0 ? '#48A0FF' : '#2878E8';
                for (let sx = shimmerX - 48; sx < VIEW_W; sx += 48) {
                    ctx.fillRect(sx, wy, 24, 2);
                }
            }
            return;
        }

        if (theme === 'factory') {
            const skyGrad = ctx.createLinearGradient(0, 0, 0, 145);
            skyGrad.addColorStop(0, '#090f20');
            skyGrad.addColorStop(0.6, '#1e2948');
            skyGrad.addColorStop(1, '#4c3244');
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, VIEW_W, VIEW_H);

            const smokeOff = -(cameraX * 0.06 + frameCount * 0.16) % 240;
            const smokeTiles = Math.ceil(VIEW_W / 120) + 2;
            for (let i = -1; i < smokeTiles; i++) {
                const sx = smokeOff + i * 120;
                ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
                ctx.fillRect(sx + 10, 18 + Math.floor(py * 0.4), 64, 12);
                ctx.fillRect(sx + 24, 10 + Math.floor(py * 0.4), 38, 8);
            }

            const horizonY = 144 + py;
            const bldOff = -(cameraX * 0.15) % 180;
            const bldTiles = Math.ceil(VIEW_W / 180) + 2;
            for (let i = -1; i < bldTiles; i++) {
                const bx = bldOff + i * 180;
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(bx + 18, horizonY - 102, 16, 102);
                ctx.fillStyle = '#ef4444';
                ctx.fillRect(bx + 18, horizonY - 96, 16, 4);
                const puff = (frameCount * 0.4 + i * 17) % 24;
                ctx.fillStyle = 'rgba(203, 213, 225, 0.35)';
                ctx.fillRect(bx + 20 + puff * 0.6, horizonY - 108 - puff, 12, 6);

                ctx.fillStyle = '#151e34';
                ctx.fillRect(bx + 44, horizonY - 72, 74, 72);
                ctx.fillStyle = '#26344f';
                ctx.fillRect(bx + 124, horizonY - 86, 46, 86);

                const blink = (Math.floor(frameCount / 20) + i) % 2 === 0;
                ctx.fillStyle = '#f59e0b';
                for (let wx = 52; wx <= 102; wx += 14) {
                    ctx.fillRect(bx + wx, horizonY - 60, 8, 10);
                    ctx.fillRect(bx + wx, horizonY - 40, 8, 10);
                }
                ctx.fillStyle = blink ? '#38bdf8' : '#0284c7';
                ctx.fillRect(bx + 134, horizonY - 74, 26, 8);
                ctx.fillRect(bx + 134, horizonY - 58, 26, 8);
            }

            const girderOff = -(cameraX * 0.25) % 140;
            const girderTiles = Math.ceil(VIEW_W / 140) + 2;
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, horizonY - 16, VIEW_W, 8);
            for (let i = -1; i < girderTiles; i++) {
                const gx = girderOff + i * 140;
                ctx.fillRect(gx, horizonY - 16, 10, 20);
                ctx.fillStyle = '#facc15';
                ctx.fillRect(gx + 2, horizonY - 14, 6, 3);
                ctx.fillStyle = '#0f172a';
            }

            ctx.fillStyle = '#0c4a6e';
            ctx.fillRect(0, horizonY, VIEW_W, VIEW_H - horizonY + 32);
            for (let wy = horizonY + 2; wy < VIEW_H + 16; wy += 6) {
                const shimmerX = (-(cameraX * (0.2 + Math.max(0, wy - horizonY) * 0.004)) + frameCount * 0.6) % 48;
                ctx.fillStyle = wy % 12 === 0 ? '#22d3ee' : '#0284c7';
                for (let sx = shimmerX - 48; sx < VIEW_W; sx += 48) {
                    ctx.fillRect(sx, wy, 20, 2);
                }
            }
            return;
        }

        if (theme === 'lava') {
            const skyGrad = ctx.createLinearGradient(0, 0, 0, 148);
            skyGrad.addColorStop(0, '#160408');
            skyGrad.addColorStop(0.5, '#4c0f0e');
            skyGrad.addColorStop(1, '#b4320a');
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, VIEW_W, VIEW_H);

            const ceilOff = -(cameraX * 0.1) % 120;
            const ceilTiles = Math.ceil(VIEW_W / 120) + 2;
            ctx.fillStyle = '#1f080d';
            for (let i = -1; i < ceilTiles; i++) {
                const cx = ceilOff + i * 120;
                ctx.beginPath();
                ctx.moveTo(cx, 0); ctx.lineTo(cx + 28, 34); ctx.lineTo(cx + 56, 0);
                ctx.moveTo(cx + 62, 0); ctx.lineTo(cx + 88, 22); ctx.lineTo(cx + 118, 0);
                ctx.fill();
            }

            const horizonY = 144 + py;
            const peakOff = -(cameraX * 0.16) % 200;
            const peakTiles = Math.ceil(VIEW_W / 200) + 2;
            for (let i = -1; i < peakTiles; i++) {
                const mx = peakOff + i * 200;
                ctx.fillStyle = '#2d0f14';
                ctx.beginPath();
                ctx.moveTo(mx, horizonY); ctx.lineTo(mx + 62, horizonY - 78); ctx.lineTo(mx + 124, horizonY);
                ctx.fill();

                ctx.fillStyle = '#42151a';
                ctx.beginPath();
                ctx.moveTo(mx + 82, horizonY); ctx.lineTo(mx + 148, horizonY - 66); ctx.lineTo(mx + 214, horizonY);
                ctx.fill();

                ctx.fillStyle = '#ea580c';
                ctx.fillRect(mx + 142, horizonY - 52, 12, 52);
                ctx.fillStyle = '#fde047';
                const mfShift = (frameCount * 2) % 12;
                for (let wy = horizonY - 52 + mfShift; wy < horizonY; wy += 12) {
                    ctx.fillRect(mx + 144, wy, 8, 4);
                }
            }

            for (let e = 0; e < 14; e++) {
                const ex = ((e * 53 - cameraX * 0.25 + Math.sin(frameCount * 0.04 + e) * 14) % VIEW_W + VIEW_W) % VIEW_W;
                const ey = horizonY - ((frameCount * 0.8 + e * 19) % 130);
                ctx.fillStyle = e % 2 === 0 ? '#fde047' : '#fb923c';
                ctx.fillRect(Math.floor(ex), Math.floor(ey), 2, 2);
            }

            ctx.fillStyle = '#c2290a';
            ctx.fillRect(0, horizonY, VIEW_W, VIEW_H - horizonY + 32);
            for (let wy = horizonY + 2; wy < VIEW_H + 16; wy += 6) {
                const shimmerX = (-(cameraX * (0.22 + Math.max(0, wy - horizonY) * 0.004)) + frameCount * 0.7) % 44;
                ctx.fillStyle = wy % 12 === 0 ? '#fde047' : '#f97316';
                for (let sx = shimmerX - 44; sx < VIEW_W; sx += 44) {
                    ctx.fillRect(sx, wy, 22, 2);
                }
            }
            return;
        }

        // theme === 'jungle_fire' — BURNING JUNGLE IN THE BACKGROUND!
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 144);
        skyGrad.addColorStop(0, '#1e080c');
        skyGrad.addColorStop(0.45, '#7c1d13');
        skyGrad.addColorStop(0.82, '#ea580c');
        skyGrad.addColorStop(1, '#fbbf24');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);

        const smokeOff = -(cameraX * 0.07 + frameCount * 0.18) % 260;
        const smokeTiles = Math.ceil(VIEW_W / 130) + 2;
        for (let i = -1; i < smokeTiles; i++) {
            const sx = smokeOff + i * 130;
            ctx.fillStyle = 'rgba(24, 12, 14, 0.42)';
            ctx.fillRect(sx + 8, 12 + Math.floor(py * 0.4), 74, 14);
            ctx.fillRect(sx + 24, 4 + Math.floor(py * 0.4), 46, 10);
            ctx.fillStyle = 'rgba(124, 45, 18, 0.35)';
            ctx.fillRect(sx + 14, 24 + Math.floor(py * 0.4), 66, 6);
        }

        const horizonY = 144 + py;
        const mtnOff = -(cameraX * 0.12) % 200;
        const mtnTiles = Math.ceil(VIEW_W / 200) + 2;
        for (let i = -1; i < mtnTiles; i++) {
            const mx = mtnOff + i * 200;
            ctx.fillStyle = '#3b1512';
            ctx.beginPath();
            ctx.moveTo(mx, horizonY); ctx.lineTo(mx + 64, horizonY - 72); ctx.lineTo(mx + 130, horizonY);
            ctx.fill();
            ctx.fillStyle = '#521b14';
            ctx.beginPath();
            ctx.moveTo(mx + 90, horizonY); ctx.lineTo(mx + 154, horizonY - 62); ctx.lineTo(mx + 220, horizonY);
            ctx.fill();
        }

        const treeOff = -(cameraX * 0.2) % 120;
        const treeTiles = Math.ceil(VIEW_W / 120) + 2;
        for (let i = -1; i < treeTiles; i++) {
            const tx = treeOff + i * 120;
            ctx.fillStyle = '#1f0d0a';
            ctx.fillRect(tx + 22, horizonY - 52, 10, 52);
            ctx.fillRect(tx + 80, horizonY - 46, 9, 46);
            ctx.fillStyle = '#29120c';
            ctx.fillRect(tx + 4, horizonY - 66, 46, 22);
            ctx.fillRect(tx + 12, horizonY - 76, 30, 14);
            ctx.fillRect(tx + 60, horizonY - 60, 48, 20);
            ctx.fillRect(tx + 70, horizonY - 70, 28, 12);

            const f1 = Math.floor(Math.sin(frameCount * 0.22 + i * 1.9) * 6);
            const f2 = Math.floor(Math.cos(frameCount * 0.27 + i * 2.7) * 5);
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.moveTo(tx + 6, horizonY - 46); ctx.lineTo(tx + 18, horizonY - 88 + f1); ctx.lineTo(tx + 30, horizonY - 46);
            ctx.moveTo(tx + 24, horizonY - 46); ctx.lineTo(tx + 38, horizonY - 82 - f2); ctx.lineTo(tx + 52, horizonY - 46);
            ctx.moveTo(tx + 64, horizonY - 42); ctx.lineTo(tx + 78, horizonY - 84 + f2); ctx.lineTo(tx + 92, horizonY - 42);
            ctx.moveTo(tx + 82, horizonY - 42); ctx.lineTo(tx + 96, horizonY - 78 - f1); ctx.lineTo(tx + 110, horizonY - 42);
            ctx.fill();

            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.moveTo(tx + 10, horizonY - 46); ctx.lineTo(tx + 19, horizonY - 78 + f1); ctx.lineTo(tx + 28, horizonY - 46);
            ctx.moveTo(tx + 28, horizonY - 46); ctx.lineTo(tx + 38, horizonY - 72 - f2); ctx.lineTo(tx + 48, horizonY - 46);
            ctx.moveTo(tx + 68, horizonY - 42); ctx.lineTo(tx + 78, horizonY - 74 + f2); ctx.lineTo(tx + 88, horizonY - 42);
            ctx.fill();

            ctx.fillStyle = '#fde047';
            ctx.fillRect(tx + 16, horizonY - 62 + Math.floor(f1 * 0.5), 6, 16);
            ctx.fillRect(tx + 35, horizonY - 58 - Math.floor(f2 * 0.5), 5, 12);
            ctx.fillRect(tx + 75, horizonY - 60 + Math.floor(f2 * 0.5), 6, 16);
        }

        for (let e = 0; e < 22; e++) {
            const ex = ((e * 41 - cameraX * 0.28 - frameCount * 0.45 + Math.sin(frameCount * 0.05 + e) * 10) % VIEW_W + VIEW_W) % VIEW_W;
            const ey = horizonY - ((frameCount * 0.95 + e * 17) % 136);
            ctx.fillStyle = e % 3 === 0 ? '#fef08a' : (e % 3 === 1 ? '#fb923c' : '#ef4444');
            ctx.fillRect(Math.floor(ex), Math.floor(ey), e % 2 === 0 ? 2 : 3, 2);
        }

        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(0, horizonY, VIEW_W, VIEW_H - horizonY + 32);
        for (let wy = horizonY + 2; wy < VIEW_H + 16; wy += 6) {
            const shimmerX = (-(cameraX * (0.2 + Math.max(0, wy - horizonY) * 0.004)) + frameCount * 0.6) % 44;
            ctx.fillStyle = wy % 12 === 0 ? '#fb923c' : '#b45309';
            for (let sx = shimmerX - 44; sx < VIEW_W; sx += 44) {
                ctx.fillRect(sx, wy, 22, 2);
            }
        }
    }

    // =========================================================================
    // THEMED PROPS, LOOPS, CLIFF-CUT TERRAIN POLYGONS, & MOVING PLATFORMS
    // =========================================================================
    function drawThemedProp(ctx, theme, sx, ty, px, frameCount) {
        if (theme === 'emerald') {
            for (let seg = 0; seg < 6; seg++) {
                const tx = sx - Math.sin(seg * 0.4) * 4;
                const yPos = ty - 10 - seg * 9;
                ctx.fillStyle = seg % 2 === 0 ? '#B86020' : '#884010';
                ctx.fillRect(tx - 4, yPos, 8, 9);
                ctx.fillStyle = '#D88038';
                ctx.fillRect(tx - 3, yPos, 2, 9);
            }
            const sway = Math.sin(frameCount * 0.04 + px) * 2;
            const topX = sx - 2, topY = ty - 64;
            const fronds = [[-22, -4], [-18, -12], [22, -4], [18, -12], [0, -16]];
            for (const [dx, dy] of fronds) {
                ctx.strokeStyle = '#188818';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(topX, topY);
                ctx.quadraticCurveTo(topX + dx * 0.6, topY + dy - 6 + sway, topX + dx, topY + dy + 8 + sway);
                ctx.stroke();
                ctx.strokeStyle = '#40D838';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
            return;
        }

        if (theme === 'factory') {
            ctx.fillStyle = '#334155';
            ctx.fillRect(sx - 6, ty - 68, 12, 68);
            ctx.fillStyle = '#64748b';
            ctx.fillRect(sx - 5, ty - 68, 3, 68);
            ctx.fillStyle = '#facc15';
            ctx.fillRect(sx - 8, ty - 12, 16, 4);
            ctx.fillRect(sx - 8, ty - 40, 16, 4);
            const blink = Math.floor((frameCount + px) / 18) % 2 === 0;
            ctx.fillStyle = blink ? '#ef4444' : '#7f1d1d';
            ctx.fillRect(sx - 4, ty - 74, 8, 6);
            if (blink) {
                ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
                ctx.fillRect(sx - 8, ty - 78, 16, 14);
            }
            return;
        }

        if (theme === 'lava') {
            ctx.fillStyle = '#1f0d12';
            ctx.beginPath();
            ctx.moveTo(sx - 12, ty); ctx.lineTo(sx - 2, ty - 56); ctx.lineTo(sx + 10, ty);
            ctx.fill();
            ctx.fillStyle = '#3b151a';
            ctx.beginPath();
            ctx.moveTo(sx - 4, ty); ctx.lineTo(sx + 2, ty - 42); ctx.lineTo(sx + 12, ty);
            ctx.fill();
            const pulse = Math.floor(Math.sin(frameCount * 0.1 + px) * 2);
            ctx.fillStyle = '#f97316';
            ctx.fillRect(sx - 2, ty - 34 + pulse, 3, 18);
            ctx.fillStyle = '#fde047';
            ctx.fillRect(sx - 1, ty - 28 + pulse, 1, 10);
            return;
        }

        // Singed jungle palm with warm firelight rim
        for (let seg = 0; seg < 6; seg++) {
            const tx = sx - Math.sin(seg * 0.4) * 4;
            const yPos = ty - 10 - seg * 9;
            ctx.fillStyle = seg % 2 === 0 ? '#5c2d16' : '#3b1c0e';
            ctx.fillRect(tx - 4, yPos, 8, 9);
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(tx + 2, yPos, 2, 9);
        }
        const sway = Math.sin(frameCount * 0.05 + px) * 2.5;
        const topX = sx - 2, topY = ty - 64;
        const fronds = [[-22, -4], [-18, -12], [22, -4], [18, -12], [0, -16]];
        for (const [dx, dy] of fronds) {
            ctx.strokeStyle = '#365314';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(topX, topY);
            ctx.quadraticCurveTo(topX + dx * 0.6, topY + dy - 6 + sway, topX + dx, topY + dy + 8 + sway);
            ctx.stroke();
            ctx.strokeStyle = '#fb923c';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
    }

    function drawTerrainAndProps(ctx, stage, livePlatforms, getTerrainY, flowers, sonic, cameraX, cameraY, frameCount, VIEW_W, VIEW_H) {
        const t = THEMES[stage.theme] || THEMES.emerald;

        // Themed props
        for (const px of stage.props) {
            const sx = Math.floor(px - cameraX);
            if (sx < -40 || sx > VIEW_W + 40) continue;
            const ty = getTerrainY(px);
            if (ty > 9000) continue;
            drawThemedProp(ctx, stage.theme, sx, ty, px, frameCount);
        }

        // Loop-de-Loop Archways
        for (const loopDef of stage.loops) {
            const lcx = Math.floor(loopDef.cx - cameraX);
            if (lcx > -100 && lcx < VIEW_W + 100) {
                ctx.save();
                ctx.strokeStyle = t.loopOuter;
                ctx.lineWidth = 18;
                ctx.beginPath();
                ctx.arc(lcx, loopDef.cy, loopDef.r, 0, Math.PI * 2);
                ctx.stroke();

                ctx.strokeStyle = t.loopMid;
                ctx.lineWidth = 12;
                ctx.setLineDash([10, 10]);
                ctx.beginPath();
                ctx.arc(lcx, loopDef.cy, loopDef.r, 0, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.strokeStyle = t.loopTrim;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.arc(lcx, loopDef.cy, loopDef.r - 8, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }
        }

        // Checkered Terrain — Drawn as clean separate cliff polygons split across open pits!
        ctx.save();
        ctx.translate(-Math.floor(cameraX), 0);
        ctx.fillStyle = getDirtPattern(ctx, stage.theme);
        const startX = Math.max(0, Math.floor(cameraX) - 8);
        const endX = Math.min(stage.length, Math.floor(cameraX) + VIEW_W + 16);
        const bottomY = Math.floor(cameraY + VIEW_H + 90);

        let inRun = false;
        let runStartX = startX;
        for (let x = startX; x <= endX; x += 6) {
            const ty = getTerrainY(x);
            if (ty < 9000) {
                if (!inRun) {
                    inRun = true;
                    runStartX = x;
                    ctx.beginPath();
                    ctx.moveTo(x, bottomY);
                    ctx.lineTo(x, ty);
                } else {
                    ctx.lineTo(x, ty);
                }
            } else if (inRun) {
                ctx.lineTo(x - 6, bottomY);
                ctx.closePath();
                ctx.fill();
                inRun = false;
            }
        }
        if (inRun) {
            ctx.lineTo(endX, bottomY);
            ctx.closePath();
            ctx.fill();
        }

        // Top Surface Trim
        for (let x = startX; x < endX; x += 6) {
            const y1 = getTerrainY(x);
            if (y1 > 9000) continue;
            if (stage.theme === 'factory') {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(x, y1, 7, 9);
                ctx.fillStyle = (Math.floor(x / 12) % 2 === 0) ? '#facc15' : '#1e293b';
                ctx.fillRect(x, y1 - 2, 7, 5);
            } else {
                ctx.fillStyle = t.topDark;
                ctx.fillRect(x, y1, 7, 10);
                ctx.fillStyle = t.topMid;
                ctx.fillRect(x, y1 - 1, 7, 6);
                ctx.fillStyle = t.topHi;
                ctx.fillRect(x, y1 - 2, 7, 3);
            }
        }
        ctx.restore();

        // Ground Accents
        if (stage.theme === 'emerald') {
            for (const fl of flowers) {
                const sx = Math.floor(fl.x - cameraX);
                if (sx < -16 || sx > VIEW_W + 16) continue;
                ctx.fillStyle = '#188818';
                ctx.fillRect(sx - 1, fl.y - 14, 2, 14);
                const pulse = Math.floor((frameCount * 0.1 + fl.phase) % 2);
                ctx.fillStyle = pulse === 0 ? '#F8E000' : '#FF8800';
                ctx.fillRect(sx - 4, fl.y - 19, 8, 8);
                ctx.fillStyle = '#984010';
                ctx.fillRect(sx - 2, fl.y - 17, 4, 4);
            }
        } else if (stage.theme === 'jungle_fire') {
            for (const fl of flowers) {
                const sx = Math.floor(fl.x - cameraX);
                if (sx < -16 || sx > VIEW_W + 16) continue;
                const flick = Math.floor((frameCount * 0.2 + fl.phase) % 3);
                ctx.fillStyle = '#dc2626';
                ctx.fillRect(sx - 3, fl.y - 7 - flick, 6, 7 + flick);
                ctx.fillStyle = '#fde047';
                ctx.fillRect(sx - 1, fl.y - 4 - flick, 2, 4 + flick);
            }
        }

        // Bridges, Floating Ledges, & Moving Platforms
        for (const p of livePlatforms) {
            const sx = Math.floor(p.x - cameraX);
            if (sx + p.w < -16 || sx > VIEW_W + 16) continue;
            if (p.type === 'bridge') {
                const logs = Math.floor(p.w / 14);
                for (let i = 0; i < logs; i++) {
                    const lx = sx + i * 14;
                    const sag = (sonic.x >= p.x && sonic.x <= p.x + p.w && sonic.grounded)
                        ? Math.sin(((i + 0.5) / logs) * Math.PI) * 4
                        : 0;
                    ctx.fillStyle = t.bridgeDark;
                    ctx.fillRect(lx, p.y + sag, 12, 8);
                    ctx.fillStyle = t.bridgeHi;
                    ctx.fillRect(lx + 1, p.y + 1 + sag, 10, 4);
                }
            } else if (p.type === 'moving') {
                // Distinct metallic/glowing moving elevator/raft platform
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(sx - 1, p.y - 2, p.w + 2, 16);
                ctx.fillStyle = '#334155';
                ctx.fillRect(sx, p.y, p.w, 12);
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(sx + 2, p.y - 2, p.w - 4, 4);
                ctx.fillStyle = '#facc15';
                ctx.fillRect(sx + Math.floor(p.w / 2) - 8, p.y + 5, 16, 3);
            } else {
                ctx.fillStyle = t.ledgeDark;
                ctx.fillRect(sx, p.y, p.w, 16);
                ctx.fillStyle = t.ledgeMid;
                for (let tx = 0; tx < p.w; tx += 16) {
                    ctx.fillRect(sx + tx, p.y + 4, 8, 10);
                }
                if (stage.theme === 'factory') {
                    for (let tx = 0; tx < p.w; tx += 12) {
                        ctx.fillStyle = (Math.floor(tx / 12) % 2 === 0) ? '#facc15' : '#1e293b';
                        ctx.fillRect(sx + tx, p.y - 2, Math.min(12, p.w - tx), 5);
                    }
                } else {
                    ctx.fillStyle = t.topMid;
                    ctx.fillRect(sx - 2, p.y - 2, p.w + 4, 6);
                    ctx.fillStyle = t.topHi;
                    ctx.fillRect(sx - 2, p.y - 3, p.w + 4, 2);
                }
            }
        }
    }

    return {
        STAGES,
        THEMES,
        RANK_ORDER,
        RANK_COLORS,
        getStage,
        getNextStageId,
        isUnlocked,
        getFrontierStageId,
        formatTimeMs,
        computeRank,
        evalTerrain,
        drawBackground,
        drawTerrainAndProps
    };
})();
