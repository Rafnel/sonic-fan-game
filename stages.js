/* ============================================================================
 * SONIC 2D ADVENTURE — 8-STAGE MULTI-ZONE ENGINE & RANKING MODULE
 * 4 Zones x 2 Acts:
 *   1. Emerald Hill Zone (Act 1 & Act 2)
 *   2. Iron Factory Zone (Act 1 & Act 2)
 *   3. Lava Cavern Zone (Act 1 & Act 2)
 *   4. Blazing Jungle Zone (Act 1 & Act 2 — Wildfire Background!)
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

    // Helper to evaluate piecewise terrain segments cleanly
    function evalTerrain(segments, x) {
        if (x < 0) return 176;
        for (let i = 0; i < segments.length; i++) {
            const s = segments[i];
            if (x < s.end) {
                if (s.kind === 'flat') return s.y;
                if (s.kind === 'gap') return 240;
                if (s.kind === 'sin') {
                    const t = (x - s.start) / (s.end - s.start);
                    return (s.base ?? 176) + Math.sin(t * Math.PI) * s.amp;
                }
            }
        }
        return 176;
    }

    function makeSegments(defs) {
        let prev = 0;
        return defs.map((d) => {
            const seg = { start: prev, end: d.end, kind: d.kind, y: d.y ?? 176, base: d.base ?? 176, amp: d.amp ?? 0 };
            prev = d.end;
            return seg;
        });
    }

    // =========================================================================
    // 8 STAGE DEFINITIONS (4 THEMED ZONES x 2 ACTS)
    // =========================================================================
    const STAGES = [
        // 1. EMERALD HILL ZONE — ACT 1 (Original Classic)
        {
            id: 'ehz-1',
            zone: 'EMERALD HILL',
            act: 1,
            theme: 'emerald',
            length: 8600,
            signpostX: 8050,
            parTimeSec: 42,
            parRings: 45,
            segments: makeSegments([
                { end: 680,  kind: 'flat', y: 176 },
                { end: 1180, kind: 'sin', amp: -34 },
                { end: 1460, kind: 'flat', y: 176 },
                { end: 1760, kind: 'gap' },
                { end: 2280, kind: 'sin', amp: -26 },
                { end: 3060, kind: 'flat', y: 176 },
                { end: 3580, kind: 'sin', amp: -44 },
                { end: 4060, kind: 'sin', amp: 16 },
                { end: 4360, kind: 'gap' },
                { end: 5080, kind: 'sin', amp: -38 },
                { end: 5620, kind: 'flat', y: 176 },
                { end: 6260, kind: 'sin', amp: -48 },
                { end: 6880, kind: 'sin', amp: -24 },
                { end: 7460, kind: 'sin', amp: -32 },
                { end: 8600, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 2650, cy: 118, r: 58, groundY: 176 }],
            platforms: [
                { x: 1460, y: 176, w: 300, type: 'bridge' },
                { x: 4060, y: 176, w: 300, type: 'bridge' },
                { x: 920,  y: 108, w: 120, type: 'ledge' },
                { x: 1960, y: 112, w: 140, type: 'ledge' },
                { x: 3320, y: 92,  w: 160, type: 'ledge' },
                { x: 4720, y: 104, w: 150, type: 'ledge' },
                { x: 5860, y: 94,  w: 180, type: 'ledge' },
                { x: 6520, y: 112, w: 130, type: 'ledge' }
            ],
            ringLines: [
                [260, 6, 22, -16, 0], [760, 7, 22, -18, 22], [935, 5, 22, -84, 0],
                [1520, 6, 28, -22, 18], [1980, 5, 24, -80, 0], [3160, 6, 22, -20, 28],
                [3340, 6, 22, -96, 0], [3720, 6, 22, -16, 0], [4110, 6, 28, -24, 20],
                [4740, 5, 24, -88, 0], [5220, 8, 22, -18, 0], [5880, 6, 24, -98, 0],
                [6420, 6, 22, -22, 24], [7040, 8, 22, -18, 0], [7620, 6, 22, -16, 0]
            ],
            badniks: [
                { type: 'motobug', x: 610,  y: 176, minX: 480,  maxX: 660,  vx: -0.9 },
                { type: 'buzzer',  x: 1120, y: 108, minX: 980,  maxX: 1240, vx: -1.1, baseY: 108 },
                { type: 'masher',  x: 1610, y: 215, baseY: 215, timer: 20 },
                { type: 'motobug', x: 2180, y: 176, minX: 2050, maxX: 2300, vx: -1.0 },
                { type: 'motobug', x: 3540, y: 176, minX: 3420, maxX: 3680, vx: -1.1 },
                { type: 'buzzer',  x: 3890, y: 112, minX: 3740, maxX: 4000, vx: -1.2, baseY: 112 },
                { type: 'masher',  x: 4210, y: 215, baseY: 215, timer: 45 },
                { type: 'motobug', x: 5180, y: 176, minX: 5040, maxX: 5360, vx: -1.1 },
                { type: 'buzzer',  x: 5620, y: 104, minX: 5480, maxX: 5760, vx: -1.2, baseY: 104 },
                { type: 'motobug', x: 6720, y: 176, minX: 6580, maxX: 6880, vx: -1.2 },
                { type: 'buzzer',  x: 7360, y: 108, minX: 7220, maxX: 7480, vx: -1.3, baseY: 108 }
            ],
            springs: [
                { x: 865,  power: -9.2, color: '#E82020' },
                { x: 1910, power: -8.6, color: '#F8D020' },
                { x: 3260, power: -9.8, color: '#E82020' },
                { x: 4660, power: -9.2, color: '#E82020' },
                { x: 5800, power: -9.8, color: '#E82020' }
            ],
            monitors: [
                { x: 980,  y: 108, kind: 'rings' },
                { x: 2040, y: 112, kind: 'shield' },
                { x: 4800, y: 104, kind: 'rings' },
                { x: 5960, y: 94,  kind: 'shield' }
            ],
            checkpoints: [3120, 5540],
            props: [160, 460, 820, 1280, 1880, 2240, 2980, 3440, 3880, 4520, 4960, 5420, 6080, 6680, 7280, 7720, 8180]
        },

        // 2. EMERALD HILL ZONE — ACT 2 (Double-Loop High-Speed Hills)
        {
            id: 'ehz-2',
            zone: 'EMERALD HILL',
            act: 2,
            theme: 'emerald',
            length: 9400,
            signpostX: 8850,
            parTimeSec: 46,
            parRings: 50,
            segments: makeSegments([
                { end: 560,  kind: 'flat', y: 176 },
                { end: 1140, kind: 'sin', amp: -46 },
                { end: 1460, kind: 'gap' },
                { end: 1960, kind: 'sin', amp: -32 },
                { end: 2740, kind: 'flat', y: 176 }, // Loop 1 runway
                { end: 3340, kind: 'sin', amp: -50 },
                { end: 3680, kind: 'gap' },
                { end: 4320, kind: 'sin', amp: -36 },
                { end: 4860, kind: 'sin', amp: 18 },
                { end: 5200, kind: 'gap' },
                { end: 5760, kind: 'sin', amp: -44 },
                { end: 6560, kind: 'flat', y: 176 }, // Loop 2 runway
                { end: 7260, kind: 'sin', amp: -48 },
                { end: 7940, kind: 'sin', amp: -34 },
                { end: 8420, kind: 'sin', amp: 14 },
                { end: 9400, kind: 'flat', y: 176 }
            ]),
            loops: [
                { cx: 2350, cy: 118, r: 58, groundY: 176 },
                { cx: 6150, cy: 118, r: 58, groundY: 176 }
            ],
            platforms: [
                { x: 1140, y: 176, w: 320, type: 'bridge' },
                { x: 3340, y: 176, w: 340, type: 'bridge' },
                { x: 4860, y: 176, w: 340, type: 'bridge' },
                { x: 760,  y: 98,  w: 150, type: 'ledge' },
                { x: 1680, y: 106, w: 140, type: 'ledge' },
                { x: 2960, y: 92,  w: 160, type: 'ledge' },
                { x: 4020, y: 100, w: 160, type: 'ledge' },
                { x: 5460, y: 94,  w: 160, type: 'ledge' },
                { x: 6920, y: 92,  w: 180, type: 'ledge' },
                { x: 7680, y: 104, w: 150, type: 'ledge' }
            ],
            ringLines: [
                [240, 6, 22, -16, 0], [640, 7, 22, -20, 24], [780, 6, 22, -92, 0],
                [1200, 6, 28, -24, 22], [1700, 5, 24, -84, 0], [2980, 6, 24, -96, 0],
                [3400, 6, 30, -24, 22], [4040, 6, 24, -90, 0], [4520, 6, 22, -18, 0],
                [4920, 6, 30, -24, 20], [5480, 6, 24, -94, 0], [6940, 7, 24, -96, 0],
                [7700, 6, 22, -88, 0], [8260, 8, 22, -18, 16]
            ],
            badniks: [
                { type: 'motobug', x: 510,  y: 176, minX: 380,  maxX: 550,  vx: -1.0 },
                { type: 'buzzer',  x: 1020, y: 104, minX: 880,  maxX: 1140, vx: -1.2, baseY: 104 },
                { type: 'masher',  x: 1300, y: 215, baseY: 215, timer: 18 },
                { type: 'motobug', x: 1860, y: 176, minX: 1620, maxX: 1940, vx: -1.1 },
                { type: 'buzzer',  x: 3180, y: 98,  minX: 2980, maxX: 3320, vx: -1.3, baseY: 98 },
                { type: 'masher',  x: 3510, y: 215, baseY: 215, timer: 32 },
                { type: 'motobug', x: 4220, y: 176, minX: 3980, maxX: 4300, vx: -1.2 },
                { type: 'masher',  x: 5030, y: 215, baseY: 215, timer: 24 },
                { type: 'buzzer',  x: 5640, y: 100, minX: 5420, maxX: 5740, vx: -1.3, baseY: 100 },
                { type: 'motobug', x: 6820, y: 176, minX: 6620, maxX: 7020, vx: -1.2 },
                { type: 'buzzer',  x: 7520, y: 102, minX: 7320, maxX: 7680, vx: -1.3, baseY: 102 },
                { type: 'motobug', x: 8340, y: 176, minX: 8120, maxX: 8520, vx: -1.3 }
            ],
            springs: [
                { x: 700,  power: -9.5, color: '#E82020' },
                { x: 1620, power: -8.8, color: '#F8D020' },
                { x: 2900, power: -9.8, color: '#E82020' },
                { x: 3960, power: -9.4, color: '#E82020' },
                { x: 5400, power: -9.8, color: '#E82020' },
                { x: 6860, power: -9.8, color: '#E82020' }
            ],
            monitors: [
                { x: 830,  y: 98,  kind: 'rings' },
                { x: 1750, y: 106, kind: 'shield' },
                { x: 4100, y: 100, kind: 'rings' },
                { x: 5540, y: 94,  kind: 'shield' },
                { x: 7010, y: 92,  kind: 'rings' }
            ],
            checkpoints: [2840, 5820],
            props: [180, 480, 920, 1580, 1940, 2820, 3260, 3840, 4440, 5360, 5740, 6680, 7380, 8040, 8620]
        },

        // 3. IRON FACTORY ZONE — ACT 1 (Industrial Steel & Catwalks)
        {
            id: 'ifz-1',
            zone: 'IRON FACTORY',
            act: 1,
            theme: 'factory',
            length: 9200,
            signpostX: 8650,
            parTimeSec: 48,
            parRings: 48,
            segments: makeSegments([
                { end: 720,  kind: 'flat', y: 176 },
                { end: 1180, kind: 'sin', amp: -32 },
                { end: 1520, kind: 'flat', y: 156 },
                { end: 1860, kind: 'gap' },
                { end: 2420, kind: 'flat', y: 176 },
                { end: 3260, kind: 'flat', y: 176 }, // Steel Loop runway
                { end: 3780, kind: 'sin', amp: -44 },
                { end: 4180, kind: 'flat', y: 152 },
                { end: 4520, kind: 'gap' },
                { end: 5160, kind: 'sin', amp: -36 },
                { end: 5720, kind: 'flat', y: 176 },
                { end: 6060, kind: 'gap' },
                { end: 6780, kind: 'sin', amp: -48 },
                { end: 7480, kind: 'flat', y: 164 },
                { end: 8060, kind: 'sin', amp: -28 },
                { end: 9200, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 2850, cy: 118, r: 58, groundY: 176 }],
            platforms: [
                { x: 1520, y: 166, w: 340, type: 'bridge' },
                { x: 4180, y: 164, w: 340, type: 'bridge' },
                { x: 5720, y: 176, w: 340, type: 'bridge' },
                { x: 860,  y: 96,  w: 160, type: 'ledge' },
                { x: 1220, y: 84,  w: 160, type: 'ledge' },
                { x: 2040, y: 108, w: 170, type: 'ledge' },
                { x: 3440, y: 88,  w: 180, type: 'ledge' },
                { x: 4780, y: 96,  w: 170, type: 'ledge' },
                { x: 6260, y: 92,  w: 180, type: 'ledge' },
                { x: 7120, y: 98,  w: 190, type: 'ledge' }
            ],
            ringLines: [
                [260, 6, 22, -16, 0], [880, 6, 24, -92, 0], [1240, 6, 24, -96, 0],
                [1580, 6, 30, -28, 20], [2060, 6, 24, -84, 0], [3460, 7, 24, -98, 0],
                [4240, 6, 30, -30, 18], [4800, 6, 24, -92, 0], [5340, 7, 22, -18, 0],
                [5780, 6, 30, -24, 20], [6280, 7, 24, -94, 0], [7140, 7, 24, -86, 0],
                [7880, 8, 22, -18, 16]
            ],
            badniks: [
                { type: 'motobug', x: 580,  y: 176, minX: 420,  maxX: 700,  vx: -1.1 },
                { type: 'buzzer',  x: 1120, y: 102, minX: 960,  maxX: 1260, vx: -1.3, baseY: 102 },
                { type: 'masher',  x: 1690, y: 215, baseY: 215, timer: 22 },
                { type: 'motobug', x: 2240, y: 176, minX: 2020, maxX: 2380, vx: -1.2 },
                { type: 'buzzer',  x: 3680, y: 98,  minX: 3480, maxX: 3840, vx: -1.3, baseY: 98 },
                { type: 'masher',  x: 4350, y: 215, baseY: 215, timer: 30 },
                { type: 'motobug', x: 4980, y: 176, minX: 4760, maxX: 5140, vx: -1.2 },
                { type: 'buzzer',  x: 5480, y: 104, minX: 5300, maxX: 5660, vx: -1.4, baseY: 104 },
                { type: 'masher',  x: 5890, y: 215, baseY: 215, timer: 18 },
                { type: 'motobug', x: 6620, y: 176, minX: 6420, maxX: 6760, vx: -1.3 },
                { type: 'buzzer',  x: 7420, y: 96,  minX: 7200, maxX: 7600, vx: -1.4, baseY: 96 },
                { type: 'motobug', x: 8160, y: 176, minX: 7940, maxX: 8340, vx: -1.3 }
            ],
            springs: [
                { x: 800,  power: -9.6, color: '#E82020' },
                { x: 1980, power: -9.0, color: '#F8D020' },
                { x: 3380, power: -9.8, color: '#E82020' },
                { x: 4720, power: -9.6, color: '#E82020' },
                { x: 6200, power: -9.8, color: '#E82020' },
                { x: 7060, power: -9.2, color: '#F8D020' }
            ],
            monitors: [
                { x: 940,  y: 96,  kind: 'rings' },
                { x: 2120, y: 108, kind: 'shield' },
                { x: 4860, y: 96,  kind: 'rings' },
                { x: 6350, y: 92,  kind: 'shield' }
            ],
            checkpoints: [3320, 6140],
            props: [200, 560, 1020, 1400, 2120, 2460, 3260, 3920, 4680, 5360, 6240, 6920, 7560, 8240]
        },

        // 4. IRON FACTORY ZONE — ACT 2 (Reactor Wing Double Loop)
        {
            id: 'ifz-2',
            zone: 'IRON FACTORY',
            act: 2,
            theme: 'factory',
            length: 9800,
            signpostX: 9250,
            parTimeSec: 52,
            parRings: 52,
            segments: makeSegments([
                { end: 640,  kind: 'flat', y: 176 },
                { end: 1180, kind: 'sin', amp: -42 },
                { end: 1540, kind: 'gap' },
                { end: 2140, kind: 'flat', y: 176 },
                { end: 2940, kind: 'flat', y: 176 }, // Loop 1
                { end: 3540, kind: 'sin', amp: -48 },
                { end: 3900, kind: 'gap' },
                { end: 4540, kind: 'flat', y: 158 },
                { end: 5140, kind: 'sin', amp: -34 },
                { end: 5500, kind: 'gap' },
                { end: 6160, kind: 'flat', y: 176 },
                { end: 6960, kind: 'flat', y: 176 }, // Loop 2
                { end: 7620, kind: 'sin', amp: -50 },
                { end: 7980, kind: 'gap' },
                { end: 8680, kind: 'sin', amp: -34 },
                { end: 9800, kind: 'flat', y: 176 }
            ]),
            loops: [
                { cx: 2550, cy: 118, r: 58, groundY: 176 },
                { cx: 6550, cy: 118, r: 58, groundY: 176 }
            ],
            platforms: [
                { x: 1180, y: 176, w: 360, type: 'bridge' },
                { x: 3540, y: 176, w: 360, type: 'bridge' },
                { x: 5140, y: 176, w: 360, type: 'bridge' },
                { x: 7620, y: 176, w: 360, type: 'bridge' },
                { x: 820,  y: 94,  w: 160, type: 'ledge' },
                { x: 1760, y: 104, w: 160, type: 'ledge' },
                { x: 3140, y: 90,  w: 180, type: 'ledge' },
                { x: 4160, y: 92,  w: 180, type: 'ledge' },
                { x: 5740, y: 98,  w: 170, type: 'ledge' },
                { x: 7220, y: 88,  w: 180, type: 'ledge' },
                { x: 8280, y: 98,  w: 180, type: 'ledge' }
            ],
            ringLines: [
                [240, 6, 22, -16, 0], [840, 6, 24, -94, 0], [1240, 7, 28, -24, 22],
                [1780, 6, 24, -84, 0], [3160, 7, 24, -98, 0], [3600, 7, 28, -24, 22],
                [4180, 7, 24, -88, 0], [5200, 7, 28, -24, 22], [5760, 6, 24, -90, 0],
                [7240, 7, 24, -96, 0], [7680, 7, 28, -24, 22], [8300, 7, 24, -90, 0],
                [8840, 8, 22, -18, 0]
            ],
            badniks: [
                { type: 'motobug', x: 540,  y: 176, minX: 400,  maxX: 620,  vx: -1.2 },
                { type: 'masher',  x: 1360, y: 215, baseY: 215, timer: 16 },
                { type: 'buzzer',  x: 1960, y: 100, minX: 1780, maxX: 2120, vx: -1.3, baseY: 100 },
                { type: 'motobug', x: 3320, y: 176, minX: 3080, maxX: 3500, vx: -1.3 },
                { type: 'masher',  x: 3720, y: 215, baseY: 215, timer: 28 },
                { type: 'buzzer',  x: 4440, y: 92,  minX: 4220, maxX: 4620, vx: -1.4, baseY: 92 },
                { type: 'motobug', x: 4920, y: 176, minX: 4680, maxX: 5100, vx: -1.3 },
                { type: 'masher',  x: 5320, y: 215, baseY: 215, timer: 22 },
                { type: 'buzzer',  x: 5980, y: 98,  minX: 5760, maxX: 6140, vx: -1.4, baseY: 98 },
                { type: 'motobug', x: 7420, y: 176, minX: 7160, maxX: 7580, vx: -1.4 },
                { type: 'masher',  x: 7800, y: 215, baseY: 215, timer: 20 },
                { type: 'buzzer',  x: 8560, y: 96,  minX: 8340, maxX: 8740, vx: -1.5, baseY: 96 }
            ],
            springs: [
                { x: 760,  power: -9.6, color: '#E82020' },
                { x: 1700, power: -9.0, color: '#F8D020' },
                { x: 3080, power: -9.8, color: '#E82020' },
                { x: 4100, power: -9.4, color: '#E82020' },
                { x: 5680, power: -9.6, color: '#E82020' },
                { x: 7160, power: -9.8, color: '#E82020' },
                { x: 8220, power: -9.4, color: '#F8D020' }
            ],
            monitors: [
                { x: 900,  y: 94,  kind: 'shield' },
                { x: 3220, y: 90,  kind: 'rings' },
                { x: 4250, y: 92,  kind: 'shield' },
                { x: 7300, y: 88,  kind: 'rings' },
                { x: 8360, y: 98,  kind: 'shield' }
            ],
            checkpoints: [3020, 6100],
            props: [180, 560, 1020, 1680, 2120, 3060, 4040, 4740, 5640, 6140, 7080, 8160, 8860]
        },

        // 5. LAVA CAVERN ZONE — ACT 1 (Molten Chasms & Obsidian Ridges)
        {
            id: 'lcz-1',
            zone: 'LAVA CAVERN',
            act: 1,
            theme: 'lava',
            length: 9200,
            signpostX: 8650,
            parTimeSec: 50,
            parRings: 48,
            segments: makeSegments([
                { end: 640,  kind: 'flat', y: 176 },
                { end: 1160, kind: 'sin', amp: -44 },
                { end: 1500, kind: 'gap' },
                { end: 2040, kind: 'sin', amp: -34 },
                { end: 2540, kind: 'flat', y: 176 },
                { end: 3340, kind: 'flat', y: 176 }, // Obsidian Loop
                { end: 3860, kind: 'sin', amp: -52 },
                { end: 4220, kind: 'gap' },
                { end: 4880, kind: 'sin', amp: -38 },
                { end: 5340, kind: 'sin', amp: 14 },
                { end: 5700, kind: 'gap' },
                { end: 6440, kind: 'sin', amp: -48 },
                { end: 7160, kind: 'sin', amp: -30 },
                { end: 7500, kind: 'gap' },
                { end: 8160, kind: 'sin', amp: -34 },
                { end: 9200, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 2950, cy: 118, r: 58, groundY: 176 }],
            platforms: [
                { x: 1160, y: 176, w: 340, type: 'bridge' },
                { x: 3860, y: 176, w: 360, type: 'bridge' },
                { x: 5340, y: 176, w: 360, type: 'bridge' },
                { x: 7160, y: 176, w: 340, type: 'bridge' },
                { x: 800,  y: 96,  w: 150, type: 'ledge' },
                { x: 1720, y: 104, w: 160, type: 'ledge' },
                { x: 3480, y: 88,  w: 170, type: 'ledge' },
                { x: 4520, y: 94,  w: 170, type: 'ledge' },
                { x: 6020, y: 90,  w: 180, type: 'ledge' },
                { x: 6780, y: 102, w: 160, type: 'ledge' }
            ],
            ringLines: [
                [240, 6, 22, -16, 0], [820, 6, 24, -92, 0], [1220, 6, 30, -24, 24],
                [1740, 6, 24, -84, 0], [3500, 6, 24, -98, 0], [3920, 6, 32, -26, 24],
                [4540, 6, 24, -94, 0], [5400, 6, 32, -26, 24], [6040, 7, 24, -96, 0],
                [6800, 6, 24, -88, 0], [7220, 6, 30, -24, 22], [7860, 8, 22, -18, 18]
            ],
            badniks: [
                { type: 'motobug', x: 540,  y: 176, minX: 400,  maxX: 620,  vx: -1.2 },
                { type: 'masher',  x: 1330, y: 215, baseY: 215, timer: 18 },
                { type: 'buzzer',  x: 1960, y: 102, minX: 1760, maxX: 2120, vx: -1.4, baseY: 102 },
                { type: 'motobug', x: 2420, y: 176, minX: 2220, maxX: 2540, vx: -1.2 },
                { type: 'buzzer',  x: 3720, y: 94,  minX: 3520, maxX: 3840, vx: -1.4, baseY: 94 },
                { type: 'masher',  x: 4040, y: 215, baseY: 215, timer: 26 },
                { type: 'motobug', x: 4820, y: 176, minX: 4600, maxX: 4980, vx: -1.3 },
                { type: 'masher',  x: 5520, y: 215, baseY: 215, timer: 20 },
                { type: 'buzzer',  x: 6280, y: 94,  minX: 6060, maxX: 6420, vx: -1.4, baseY: 94 },
                { type: 'masher',  x: 7330, y: 215, baseY: 215, timer: 28 },
                { type: 'motobug', x: 8040, y: 176, minX: 7780, maxX: 8220, vx: -1.4 }
            ],
            springs: [
                { x: 740,  power: -9.6, color: '#E82020' },
                { x: 1660, power: -9.0, color: '#F8D020' },
                { x: 3420, power: -9.8, color: '#E82020' },
                { x: 4460, power: -9.6, color: '#E82020' },
                { x: 5960, power: -9.8, color: '#E82020' },
                { x: 6720, power: -9.2, color: '#F8D020' }
            ],
            monitors: [
                { x: 870,  y: 96,  kind: 'shield' },
                { x: 1800, y: 104, kind: 'rings' },
                { x: 4600, y: 94,  kind: 'shield' },
                { x: 6100, y: 90,  kind: 'rings' }
            ],
            checkpoints: [3400, 5820],
            props: [200, 520, 960, 1620, 2220, 3360, 4340, 5040, 5860, 6560, 7680, 8320]
        },

        // 6. LAVA CAVERN ZONE — ACT 2 (Volcanic Core Double Loop)
        {
            id: 'lcz-2',
            zone: 'LAVA CAVERN',
            act: 2,
            theme: 'lava',
            length: 9800,
            signpostX: 9250,
            parTimeSec: 54,
            parRings: 54,
            segments: makeSegments([
                { end: 580,  kind: 'flat', y: 176 },
                { end: 1120, kind: 'sin', amp: -48 },
                { end: 1480, kind: 'gap' },
                { end: 2240, kind: 'sin', amp: -34 },
                { end: 3040, kind: 'flat', y: 176 }, // Loop 1
                { end: 3620, kind: 'sin', amp: -52 },
                { end: 3980, kind: 'gap' },
                { end: 4660, kind: 'sin', amp: -40 },
                { end: 5020, kind: 'gap' },
                { end: 5680, kind: 'sin', amp: -44 },
                { end: 6260, kind: 'flat', y: 176 },
                { end: 7060, kind: 'flat', y: 176 }, // Loop 2
                { end: 7720, kind: 'sin', amp: -52 },
                { end: 8080, kind: 'gap' },
                { end: 8780, kind: 'sin', amp: -38 },
                { end: 9800, kind: 'flat', y: 176 }
            ]),
            loops: [
                { cx: 2650, cy: 118, r: 58, groundY: 176 },
                { cx: 6650, cy: 118, r: 58, groundY: 176 }
            ],
            platforms: [
                { x: 1120, y: 176, w: 360, type: 'bridge' },
                { x: 3620, y: 176, w: 360, type: 'bridge' },
                { x: 4660, y: 176, w: 360, type: 'bridge' },
                { x: 7720, y: 176, w: 360, type: 'bridge' },
                { x: 760,  y: 92,  w: 160, type: 'ledge' },
                { x: 1780, y: 100, w: 160, type: 'ledge' },
                { x: 3220, y: 88,  w: 180, type: 'ledge' },
                { x: 4220, y: 94,  w: 170, type: 'ledge' },
                { x: 5280, y: 92,  w: 180, type: 'ledge' },
                { x: 7300, y: 86,  w: 180, type: 'ledge' },
                { x: 8340, y: 96,  w: 180, type: 'ledge' }
            ],
            ringLines: [
                [220, 6, 22, -16, 0], [780, 6, 24, -96, 0], [1180, 7, 28, -26, 24],
                [1800, 6, 24, -88, 0], [3240, 7, 24, -98, 0], [3680, 7, 28, -26, 24],
                [4240, 6, 24, -94, 0], [4720, 7, 28, -26, 24], [5300, 7, 24, -94, 0],
                [7320, 7, 24, -98, 0], [7780, 7, 28, -26, 24], [8360, 7, 24, -90, 0],
                [8880, 8, 22, -18, 0]
            ],
            badniks: [
                { type: 'motobug', x: 500,  y: 176, minX: 360,  maxX: 570,  vx: -1.3 },
                { type: 'masher',  x: 1300, y: 215, baseY: 215, timer: 16 },
                { type: 'buzzer',  x: 2040, y: 98,  minX: 1820, maxX: 2220, vx: -1.4, baseY: 98 },
                { type: 'motobug', x: 3420, y: 176, minX: 3180, maxX: 3600, vx: -1.4 },
                { type: 'masher',  x: 3800, y: 215, baseY: 215, timer: 24 },
                { type: 'buzzer',  x: 4440, y: 94,  minX: 4220, maxX: 4620, vx: -1.5, baseY: 94 },
                { type: 'masher',  x: 4840, y: 215, baseY: 215, timer: 20 },
                { type: 'motobug', x: 5520, y: 176, minX: 5280, maxX: 5660, vx: -1.4 },
                { type: 'buzzer',  x: 6040, y: 98,  minX: 5820, maxX: 6220, vx: -1.5, baseY: 98 },
                { type: 'motobug', x: 7520, y: 176, minX: 7260, maxX: 7700, vx: -1.4 },
                { type: 'masher',  x: 7900, y: 215, baseY: 215, timer: 22 },
                { type: 'buzzer',  x: 8620, y: 94,  minX: 8400, maxX: 8820, vx: -1.5, baseY: 94 }
            ],
            springs: [
                { x: 700,  power: -9.8, color: '#E82020' },
                { x: 1720, power: -9.2, color: '#F8D020' },
                { x: 3160, power: -9.8, color: '#E82020' },
                { x: 4160, power: -9.6, color: '#E82020' },
                { x: 5220, power: -9.8, color: '#E82020' },
                { x: 7240, power: -9.8, color: '#E82020' },
                { x: 8280, power: -9.4, color: '#F8D020' }
            ],
            monitors: [
                { x: 840,  y: 92,  kind: 'shield' },
                { x: 3300, y: 88,  kind: 'rings' },
                { x: 5360, y: 92,  kind: 'shield' },
                { x: 7380, y: 86,  kind: 'rings' },
                { x: 8420, y: 96,  kind: 'shield' }
            ],
            checkpoints: [3120, 6220],
            props: [180, 500, 940, 1660, 2140, 3140, 4120, 5140, 5880, 7180, 8240, 8920]
        },

        // 7. BLAZING JUNGLE ZONE — ACT 1 (Wildfire Jungle Escape!)
        {
            id: 'bjz-1',
            zone: 'BLAZING JUNGLE',
            act: 1,
            theme: 'jungle_fire',
            length: 9400,
            signpostX: 8850,
            parTimeSec: 52,
            parRings: 50,
            segments: makeSegments([
                { end: 640,  kind: 'flat', y: 176 },
                { end: 1220, kind: 'sin', amp: -46 },
                { end: 1560, kind: 'gap' },
                { end: 2340, kind: 'sin', amp: -34 },
                { end: 3140, kind: 'flat', y: 176 }, // Blazing Loop
                { end: 3740, kind: 'sin', amp: -50 },
                { end: 4160, kind: 'sin', amp: 18 },
                { end: 4520, kind: 'gap' },
                { end: 5260, kind: 'sin', amp: -44 },
                { end: 5860, kind: 'flat', y: 176 },
                { end: 6220, kind: 'gap' },
                { end: 6960, kind: 'sin', amp: -52 },
                { end: 7660, kind: 'sin', amp: -32 },
                { end: 8280, kind: 'sin', amp: -38 },
                { end: 9400, kind: 'flat', y: 176 }
            ]),
            loops: [{ cx: 2750, cy: 118, r: 58, groundY: 176 }],
            platforms: [
                { x: 1220, y: 176, w: 340, type: 'bridge' },
                { x: 4160, y: 176, w: 360, type: 'bridge' },
                { x: 5860, y: 176, w: 360, type: 'bridge' },
                { x: 840,  y: 94,  w: 160, type: 'ledge' },
                { x: 1860, y: 104, w: 160, type: 'ledge' },
                { x: 3340, y: 88,  w: 180, type: 'ledge' },
                { x: 4820, y: 94,  w: 170, type: 'ledge' },
                { x: 6480, y: 88,  w: 190, type: 'ledge' },
                { x: 7260, y: 100, w: 170, type: 'ledge' },
                { x: 7940, y: 94,  w: 160, type: 'ledge' }
            ],
            ringLines: [
                [240, 6, 22, -16, 0], [860, 6, 24, -94, 0], [1280, 6, 30, -24, 24],
                [1880, 6, 24, -84, 0], [3360, 7, 24, -98, 0], [4220, 7, 28, -24, 22],
                [4840, 6, 24, -94, 0], [5460, 7, 22, -18, 0], [5920, 7, 28, -24, 22],
                [6500, 7, 24, -98, 0], [7280, 6, 24, -90, 0], [7960, 6, 24, -92, 0],
                [8480, 8, 22, -18, 0]
            ],
            badniks: [
                { type: 'motobug', x: 540,  y: 176, minX: 400,  maxX: 620,  vx: -1.3 },
                { type: 'buzzer',  x: 1060, y: 98,  minX: 880,  maxX: 1200, vx: -1.4, baseY: 98 },
                { type: 'masher',  x: 1390, y: 215, baseY: 215, timer: 18 },
                { type: 'motobug', x: 2140, y: 176, minX: 1920, maxX: 2320, vx: -1.3 },
                { type: 'buzzer',  x: 3620, y: 94,  minX: 3400, maxX: 3780, vx: -1.5, baseY: 94 },
                { type: 'masher',  x: 4340, y: 215, baseY: 215, timer: 24 },
                { type: 'motobug', x: 5120, y: 176, minX: 4880, maxX: 5240, vx: -1.4 },
                { type: 'buzzer',  x: 5620, y: 100, minX: 5420, maxX: 5820, vx: -1.5, baseY: 100 },
                { type: 'masher',  x: 6040, y: 215, baseY: 215, timer: 20 },
                { type: 'motobug', x: 6820, y: 176, minX: 6580, maxX: 6960, vx: -1.4 },
                { type: 'buzzer',  x: 7580, y: 96,  minX: 7360, maxX: 7740, vx: -1.5, baseY: 96 },
                { type: 'motobug', x: 8340, y: 176, minX: 8080, maxX: 8500, vx: -1.5 }
            ],
            springs: [
                { x: 780,  power: -9.8, color: '#E82020' },
                { x: 1800, power: -9.2, color: '#F8D020' },
                { x: 3280, power: -9.8, color: '#E82020' },
                { x: 4760, power: -9.6, color: '#E82020' },
                { x: 6420, power: -9.8, color: '#E82020' },
                { x: 7200, power: -9.4, color: '#F8D020' },
                { x: 7880, power: -9.6, color: '#E82020' }
            ],
            monitors: [
                { x: 920,  y: 94,  kind: 'shield' },
                { x: 1940, y: 104, kind: 'rings' },
                { x: 4900, y: 94,  kind: 'shield' },
                { x: 6580, y: 88,  kind: 'rings' }
            ],
            checkpoints: [3220, 6320],
            props: [180, 480, 960, 1700, 2180, 3220, 3860, 4680, 5360, 6360, 7040, 7740, 8440]
        },

        // 8. BLAZING JUNGLE ZONE — ACT 2 (Grand Finale Inferno!)
        {
            id: 'bjz-2',
            zone: 'BLAZING JUNGLE',
            act: 2,
            theme: 'jungle_fire',
            length: 10200,
            signpostX: 9650,
            parTimeSec: 58,
            parRings: 58,
            segments: makeSegments([
                { end: 560,  kind: 'flat', y: 176 },
                { end: 1140, kind: 'sin', amp: -50 },
                { end: 1500, kind: 'gap' },
                { end: 2140, kind: 'sin', amp: -36 },
                { end: 2940, kind: 'flat', y: 176 }, // Loop 1
                { end: 3580, kind: 'sin', amp: -54 },
                { end: 3940, kind: 'gap' },
                { end: 4620, kind: 'sin', amp: -42 },
                { end: 5120, kind: 'sin', amp: 16 },
                { end: 5480, kind: 'gap' },
                { end: 6440, kind: 'sin', amp: -46 },
                { end: 7260, kind: 'flat', y: 176 }, // Loop 2
                { end: 7920, kind: 'sin', amp: -54 },
                { end: 8280, kind: 'gap' },
                { end: 9040, kind: 'sin', amp: -42 },
                { end: 10200, kind: 'flat', y: 176 }
            ]),
            loops: [
                { cx: 2550, cy: 118, r: 58, groundY: 176 },
                { cx: 6850, cy: 118, r: 58, groundY: 176 }
            ],
            platforms: [
                { x: 1140, y: 176, w: 360, type: 'bridge' },
                { x: 3580, y: 176, w: 360, type: 'bridge' },
                { x: 5120, y: 176, w: 360, type: 'bridge' },
                { x: 7920, y: 176, w: 360, type: 'bridge' },
                { x: 760,  y: 90,  w: 160, type: 'ledge' },
                { x: 1720, y: 98,  w: 170, type: 'ledge' },
                { x: 3160, y: 86,  w: 180, type: 'ledge' },
                { x: 4200, y: 92,  w: 180, type: 'ledge' },
                { x: 5760, y: 90,  w: 180, type: 'ledge' },
                { x: 7480, y: 86,  w: 190, type: 'ledge' },
                { x: 8560, y: 94,  w: 190, type: 'ledge' }
            ],
            ringLines: [
                [220, 6, 22, -16, 0], [780, 6, 24, -98, 0], [1200, 7, 28, -26, 24],
                [1740, 6, 24, -88, 0], [3180, 7, 24, -98, 0], [3640, 7, 28, -26, 24],
                [4220, 7, 24, -94, 0], [5180, 7, 28, -26, 24], [5780, 7, 24, -96, 0],
                [7500, 7, 24, -98, 0], [7980, 7, 28, -26, 24], [8580, 7, 24, -92, 0],
                [9160, 9, 22, -18, 16]
            ],
            badniks: [
                { type: 'motobug', x: 480,  y: 176, minX: 350,  maxX: 550,  vx: -1.4 },
                { type: 'masher',  x: 1320, y: 215, baseY: 215, timer: 16 },
                { type: 'buzzer',  x: 1960, y: 96,  minX: 1760, maxX: 2140, vx: -1.5, baseY: 96 },
                { type: 'motobug', x: 3360, y: 176, minX: 3120, maxX: 3560, vx: -1.4 },
                { type: 'masher',  x: 3760, y: 215, baseY: 215, timer: 22 },
                { type: 'buzzer',  x: 4460, y: 92,  minX: 4220, maxX: 4640, vx: -1.5, baseY: 92 },
                { type: 'masher',  x: 5300, y: 215, baseY: 215, timer: 18 },
                { type: 'motobug', x: 6040, y: 176, minX: 5800, maxX: 6260, vx: -1.5 },
                { type: 'buzzer',  x: 6320, y: 94,  minX: 6080, maxX: 6460, vx: -1.5, baseY: 94 },
                { type: 'motobug', x: 7720, y: 176, minX: 7460, maxX: 7900, vx: -1.5 },
                { type: 'masher',  x: 8100, y: 215, baseY: 215, timer: 20 },
                { type: 'buzzer',  x: 8820, y: 92,  minX: 8580, maxX: 9020, vx: -1.6, baseY: 92 },
                { type: 'motobug', x: 9260, y: 176, minX: 9020, maxX: 9420, vx: -1.5 }
            ],
            springs: [
                { x: 700,  power: -9.8, color: '#E82020' },
                { x: 1660, power: -9.4, color: '#F8D020' },
                { x: 3100, power: -9.8, color: '#E82020' },
                { x: 4140, power: -9.6, color: '#E82020' },
                { x: 5700, power: -9.8, color: '#E82020' },
                { x: 7420, power: -9.8, color: '#E82020' },
                { x: 8500, power: -9.6, color: '#F8D020' }
            ],
            monitors: [
                { x: 840,  y: 90,  kind: 'shield' },
                { x: 3240, y: 86,  kind: 'rings' },
                { x: 4280, y: 92,  kind: 'shield' },
                { x: 5840, y: 90,  kind: 'rings' },
                { x: 7580, y: 86,  kind: 'shield' },
                { x: 8640, y: 94,  kind: 'rings' }
            ],
            checkpoints: [3040, 6420],
            props: [180, 480, 940, 1620, 2120, 3060, 4080, 4760, 5620, 6360, 7380, 8420, 9120]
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
            // Steel rivets
            pc.fillStyle = '#94a3b8';
            pc.fillRect(2, 2, 2, 2); pc.fillRect(12, 2, 2, 2);
            pc.fillRect(18, 18, 2, 2); pc.fillRect(28, 18, 2, 2);
        } else if (themeKey === 'lava') {
            // Faint magma veins
            pc.fillStyle = '#ea580c';
            pc.fillRect(4, 10, 6, 1);
            pc.fillRect(20, 24, 7, 1);
        } else if (themeKey === 'jungle_fire') {
            // Carved ancient stone lines
            pc.fillStyle = '#65a30d';
            pc.fillRect(2, 2, 10, 1);
            pc.fillRect(18, 18, 10, 1);
        }
        patternCache[themeKey] = ctx.createPattern(p, 'repeat');
        return patternCache[themeKey];
    }

    // =========================================================================
    // THEMED 4-LAYER PARALLAX BACKGROUNDS
    // =========================================================================
    function drawBackground(ctx, stage, cameraX, frameCount, VIEW_W, VIEW_H) {
        const theme = stage.theme;

        if (theme === 'emerald') {
            const skyGrad = ctx.createLinearGradient(0, 0, 0, 140);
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
                ctx.fillRect(cx + 20, 22, 72, 10);
                ctx.fillRect(cx + 34, 14, 44, 8);
                ctx.fillStyle = '#C8E8FF';
                ctx.fillRect(cx + 16, 30, 80, 4);
                ctx.fillStyle = '#FFFFFF';
            }

            const mtnOffset = -(cameraX * 0.16) % 200;
            const mtnTiles = Math.ceil(VIEW_W / 200) + 2;
            for (let i = -1; i < mtnTiles; i++) {
                const mx = mtnOffset + i * 200;
                ctx.fillStyle = '#287858';
                ctx.beginPath();
                ctx.moveTo(mx, 142); ctx.lineTo(mx + 60, 74); ctx.lineTo(mx + 120, 142);
                ctx.fill();

                ctx.fillStyle = '#389868';
                ctx.beginPath();
                ctx.moveTo(mx + 80, 142); ctx.lineTo(mx + 145, 84); ctx.lineTo(mx + 210, 142);
                ctx.fill();

                // Animated Waterfall Strip
                ctx.fillStyle = '#68C8FF';
                ctx.fillRect(mx + 140, 96, 12, 46);
                ctx.fillStyle = '#FFFFFF';
                const wfShift = (frameCount * 2) % 12;
                for (let wy = 96 + wfShift; wy < 142; wy += 12) {
                    ctx.fillRect(mx + 142, wy, 8, 4);
                }
            }

            ctx.fillStyle = '#1860D0';
            ctx.fillRect(0, 142, VIEW_W, 82);
            for (let wy = 144; wy < 224; wy += 6) {
                const shimmerX = (-(cameraX * (0.2 + (wy - 144) * 0.004)) + frameCount * 0.5) % 48;
                ctx.fillStyle = wy % 12 === 0 ? '#48A0FF' : '#2878E8';
                for (let sx = shimmerX - 48; sx < VIEW_W; sx += 48) {
                    ctx.fillRect(sx, wy, 24, 2);
                }
            }
            return;
        }

        if (theme === 'factory') {
            // Industrial night-sky & amber smog horizon
            const skyGrad = ctx.createLinearGradient(0, 0, 0, 145);
            skyGrad.addColorStop(0, '#090f20');
            skyGrad.addColorStop(0.6, '#1e2948');
            skyGrad.addColorStop(1, '#4c3244');
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, VIEW_W, VIEW_H);

            // Drifting factory smoke clouds
            const smokeOff = -(cameraX * 0.06 + frameCount * 0.16) % 240;
            const smokeTiles = Math.ceil(VIEW_W / 120) + 2;
            for (let i = -1; i < smokeTiles; i++) {
                const sx = smokeOff + i * 120;
                ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
                ctx.fillRect(sx + 10, 18, 64, 12);
                ctx.fillRect(sx + 24, 10, 38, 8);
            }

            // Distant factory skyline, smokestacks & glowing furnace windows
            const bldOff = -(cameraX * 0.15) % 180;
            const bldTiles = Math.ceil(VIEW_W / 180) + 2;
            for (let i = -1; i < bldTiles; i++) {
                const bx = bldOff + i * 180;
                // Tall smokestack
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(bx + 18, 42, 16, 100);
                ctx.fillStyle = '#ef4444';
                ctx.fillRect(bx + 18, 48, 16, 4);
                // Puffing smoke
                const puff = (frameCount * 0.4 + i * 17) % 24;
                ctx.fillStyle = 'rgba(203, 213, 225, 0.35)';
                ctx.fillRect(bx + 20 + puff * 0.6, 36 - puff, 12, 6);

                // Main factory warehouse
                ctx.fillStyle = '#151e34';
                ctx.fillRect(bx + 44, 72, 74, 70);
                ctx.fillStyle = '#26344f';
                ctx.fillRect(bx + 124, 58, 46, 84);

                // Glowing amber & cyan furnace windows
                const blink = (Math.floor(frameCount / 20) + i) % 2 === 0;
                ctx.fillStyle = '#f59e0b';
                for (let wx = 52; wx <= 102; wx += 14) {
                    ctx.fillRect(bx + wx, 84, 8, 10);
                    ctx.fillRect(bx + wx, 104, 8, 10);
                }
                ctx.fillStyle = blink ? '#38bdf8' : '#0284c7';
                ctx.fillRect(bx + 134, 70, 26, 8);
                ctx.fillRect(bx + 134, 86, 26, 8);
            }

            // Mid-layer steel girder beams
            const girderOff = -(cameraX * 0.25) % 140;
            const girderTiles = Math.ceil(VIEW_W / 140) + 2;
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 128, VIEW_W, 8);
            for (let i = -1; i < girderTiles; i++) {
                const gx = girderOff + i * 140;
                ctx.fillRect(gx, 128, 10, 20);
                ctx.fillStyle = '#facc15';
                ctx.fillRect(gx + 2, 130, 6, 3);
                ctx.fillStyle = '#0f172a';
            }

            // Glowing chemical coolant vat below
            ctx.fillStyle = '#0c4a6e';
            ctx.fillRect(0, 144, VIEW_W, 80);
            for (let wy = 146; wy < 224; wy += 6) {
                const shimmerX = (-(cameraX * (0.2 + (wy - 146) * 0.004)) + frameCount * 0.6) % 48;
                ctx.fillStyle = wy % 12 === 0 ? '#22d3ee' : '#0284c7';
                for (let sx = shimmerX - 48; sx < VIEW_W; sx += 48) {
                    ctx.fillRect(sx, wy, 20, 2);
                }
            }
            return;
        }

        if (theme === 'lava') {
            // Volcanic cavern glow
            const skyGrad = ctx.createLinearGradient(0, 0, 0, 148);
            skyGrad.addColorStop(0, '#160408');
            skyGrad.addColorStop(0.5, '#4c0f0e');
            skyGrad.addColorStop(1, '#b4320a');
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, VIEW_W, VIEW_H);

            // Cavern ceiling stalactites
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

            // Distant obsidian volcanic peaks + animated magma waterfalls!
            const peakOff = -(cameraX * 0.16) % 200;
            const peakTiles = Math.ceil(VIEW_W / 200) + 2;
            for (let i = -1; i < peakTiles; i++) {
                const mx = peakOff + i * 200;
                ctx.fillStyle = '#2d0f14';
                ctx.beginPath();
                ctx.moveTo(mx, 144); ctx.lineTo(mx + 62, 66); ctx.lineTo(mx + 124, 144);
                ctx.fill();

                ctx.fillStyle = '#42151a';
                ctx.beginPath();
                ctx.moveTo(mx + 82, 144); ctx.lineTo(mx + 148, 78); ctx.lineTo(mx + 214, 144);
                ctx.fill();

                // Animated Magma Waterfall
                ctx.fillStyle = '#ea580c';
                ctx.fillRect(mx + 142, 92, 12, 52);
                ctx.fillStyle = '#fde047';
                const mfShift = (frameCount * 2) % 12;
                for (let wy = 92 + mfShift; wy < 144; wy += 12) {
                    ctx.fillRect(mx + 144, wy, 8, 4);
                }
            }

            // Rising volcanic embers
            for (let e = 0; e < 14; e++) {
                const ex = ((e * 53 - cameraX * 0.25 + Math.sin(frameCount * 0.04 + e) * 14) % VIEW_W + VIEW_W) % VIEW_W;
                const ey = 144 - ((frameCount * 0.8 + e * 19) % 130);
                ctx.fillStyle = e % 2 === 0 ? '#fde047' : '#fb923c';
                ctx.fillRect(Math.floor(ex), Math.floor(ey), 2, 2);
            }

            // Bubbling Molten Lava Lake
            ctx.fillStyle = '#c2290a';
            ctx.fillRect(0, 144, VIEW_W, 80);
            for (let wy = 146; wy < 224; wy += 6) {
                const shimmerX = (-(cameraX * (0.22 + (wy - 146) * 0.004)) + frameCount * 0.7) % 44;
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

        // Dark billowing wildfire smoke plumes across the upper sky
        const smokeOff = -(cameraX * 0.07 + frameCount * 0.18) % 260;
        const smokeTiles = Math.ceil(VIEW_W / 130) + 2;
        for (let i = -1; i < smokeTiles; i++) {
            const sx = smokeOff + i * 130;
            ctx.fillStyle = 'rgba(24, 12, 14, 0.42)';
            ctx.fillRect(sx + 8, 12, 74, 14);
            ctx.fillRect(sx + 24, 4, 46, 10);
            ctx.fillStyle = 'rgba(124, 45, 18, 0.35)';
            ctx.fillRect(sx + 14, 24, 66, 6);
        }

        // Far silhouetted jungle mountains + orange wildfire glow
        const mtnOff = -(cameraX * 0.12) % 200;
        const mtnTiles = Math.ceil(VIEW_W / 200) + 2;
        for (let i = -1; i < mtnTiles; i++) {
            const mx = mtnOff + i * 200;
            ctx.fillStyle = '#3b1512';
            ctx.beginPath();
            ctx.moveTo(mx, 144); ctx.lineTo(mx + 64, 72); ctx.lineTo(mx + 130, 144);
            ctx.fill();
            ctx.fillStyle = '#521b14';
            ctx.beginPath();
            ctx.moveTo(mx + 90, 144); ctx.lineTo(mx + 154, 82); ctx.lineTo(mx + 220, 144);
            ctx.fill();
        }

        // Mid-layer BURNING JUNGLE CANOPY with flickering multi-layer pixel flames!
        const treeOff = -(cameraX * 0.2) % 120;
        const treeTiles = Math.ceil(VIEW_W / 120) + 2;
        for (let i = -1; i < treeTiles; i++) {
            const tx = treeOff + i * 120;
            // Silhouetted jungle tree trunks & leafy canopies
            ctx.fillStyle = '#1f0d0a';
            ctx.fillRect(tx + 22, 92, 10, 52);
            ctx.fillRect(tx + 80, 98, 9, 46);
            ctx.fillStyle = '#29120c';
            ctx.fillRect(tx + 4, 78, 46, 22);
            ctx.fillRect(tx + 12, 68, 30, 14);
            ctx.fillRect(tx + 60, 84, 48, 20);
            ctx.fillRect(tx + 70, 74, 28, 12);

            // Animated dancing flames across the burning jungle treetops!
            const f1 = Math.floor(Math.sin(frameCount * 0.22 + i * 1.9) * 6);
            const f2 = Math.floor(Math.cos(frameCount * 0.27 + i * 2.7) * 5);
            // Outer red-orange flame tongues
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.moveTo(tx + 6, 98); ctx.lineTo(tx + 18, 56 + f1); ctx.lineTo(tx + 30, 98);
            ctx.moveTo(tx + 24, 98); ctx.lineTo(tx + 38, 62 - f2); ctx.lineTo(tx + 52, 98);
            ctx.moveTo(tx + 64, 102); ctx.lineTo(tx + 78, 60 + f2); ctx.lineTo(tx + 92, 102);
            ctx.moveTo(tx + 82, 102); ctx.lineTo(tx + 96, 66 - f1); ctx.lineTo(tx + 110, 102);
            ctx.fill();

            // Mid bright orange flames
            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.moveTo(tx + 10, 98); ctx.lineTo(tx + 19, 66 + f1); ctx.lineTo(tx + 28, 98);
            ctx.moveTo(tx + 28, 98); ctx.lineTo(tx + 38, 72 - f2); ctx.lineTo(tx + 48, 98);
            ctx.moveTo(tx + 68, 102); ctx.lineTo(tx + 78, 70 + f2); ctx.lineTo(tx + 88, 102);
            ctx.fill();

            // Hot yellow flame cores
            ctx.fillStyle = '#fde047';
            ctx.fillRect(tx + 16, 82 + Math.floor(f1 * 0.5), 6, 16);
            ctx.fillRect(tx + 35, 86 - Math.floor(f2 * 0.5), 5, 12);
            ctx.fillRect(tx + 75, 84 + Math.floor(f2 * 0.5), 6, 16);
        }

        // Rising glowing embers drifting across the smoky sky
        for (let e = 0; e < 22; e++) {
            const ex = ((e * 41 - cameraX * 0.28 - frameCount * 0.45 + Math.sin(frameCount * 0.05 + e) * 10) % VIEW_W + VIEW_W) % VIEW_W;
            const ey = 142 - ((frameCount * 0.95 + e * 17) % 136);
            ctx.fillStyle = e % 3 === 0 ? '#fef08a' : (e % 3 === 1 ? '#fb923c' : '#ef4444');
            ctx.fillRect(Math.floor(ex), Math.floor(ey), e % 2 === 0 ? 2 : 3, 2);
        }

        // Fire-reflected jungle river below
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(0, 142, VIEW_W, 82);
        for (let wy = 144; wy < 224; wy += 6) {
            const shimmerX = (-(cameraX * (0.2 + (wy - 144) * 0.004)) + frameCount * 0.6) % 44;
            ctx.fillStyle = wy % 12 === 0 ? '#fb923c' : '#b45309';
            for (let sx = shimmerX - 44; sx < VIEW_W; sx += 44) {
                ctx.fillRect(sx, wy, 22, 2);
            }
        }
    }

    // =========================================================================
    // THEMED PROPS, LOOPS, TERRAIN, & PLATFORMS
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
            // Industrial steel support pylon with blinking hazard beacon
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
            // Jagged obsidian spire with glowing magma core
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

        // theme === 'jungle_fire' — Singed jungle palm with warm firelight highlights
        for (let seg = 0; seg < 6; seg++) {
            const tx = sx - Math.sin(seg * 0.4) * 4;
            const yPos = ty - 10 - seg * 9;
            ctx.fillStyle = seg % 2 === 0 ? '#5c2d16' : '#3b1c0e';
            ctx.fillRect(tx - 4, yPos, 8, 9);
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(tx + 2, yPos, 2, 9); // Rim firelight!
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

    function drawTerrainAndProps(ctx, stage, getTerrainY, flowers, sonic, cameraX, frameCount, VIEW_W, VIEW_H) {
        const t = THEMES[stage.theme] || THEMES.emerald;

        // Themed background props (palms, factory pylons, obsidian spires, singed palms)
        for (const px of stage.props) {
            const sx = Math.floor(px - cameraX);
            if (sx < -40 || sx > VIEW_W + 40) continue;
            const ty = getTerrainY(px);
            if (ty > 215) continue;
            drawThemedProp(ctx, stage.theme, sx, ty, px, frameCount);
        }

        // Loop-de-Loop Archways (supports 1 or 2 loops!)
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

        // Checkered Themed Terrain
        ctx.save();
        ctx.translate(-Math.floor(cameraX), 0);
        ctx.fillStyle = getDirtPattern(ctx, stage.theme);
        ctx.beginPath();
        const startX = Math.max(0, Math.floor(cameraX) - 8);
        const endX = Math.min(stage.length, Math.floor(cameraX) + VIEW_W + 16);
        ctx.moveTo(startX, VIEW_H);
        for (let x = startX; x <= endX; x += 6) {
            ctx.lineTo(x, getTerrainY(x));
        }
        ctx.lineTo(endX, VIEW_H);
        ctx.closePath();
        ctx.fill();

        // Top Surface Trim (Grass / Hazard Stripes / Magma Crust / Scorched Moss)
        for (let x = startX; x < endX; x += 6) {
            const y1 = getTerrainY(x);
            if (y1 > 215) continue;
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

        // Small Ground Accents (Sunflowers in Emerald Hill, Flickering Embers in Blazing Jungle)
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

        // Bridges & Floating Ledges
        for (const p of stage.platforms) {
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
