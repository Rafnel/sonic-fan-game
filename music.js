/* ============================================================================
 * SONIC 2D ADVENTURE — 16-BIT GENESIS MULTI-STAGE SOUNDTRACK ENGINE
 * 8 Distinct Multi-Section Soundtracks (A-B-A-C / Bridge, ~35-50s per loop):
 *   ehz-1 : Emerald Hill Act 1 (Upbeat Tropical Funk, G Major, 132 BPM)
 *   ehz-2 : Emerald Hill Act 2 (Sunny Coastal Dash, D Major, 140 BPM)
 *   ifz-1 : Iron Factory Act 1 (Chemical Plant Synth-Bass, E Minor, 144 BPM)
 *   ifz-2 : Iron Factory Act 2 (Metropolis Reactor Groove, F# Minor, 148 BPM)
 *   lcz-1 : Lava Cavern Act 1  (Lava Reef Atmospheric Rock, D Minor, 134 BPM)
 *   lcz-2 : Lava Cavern Act 2  (Molten Core Rush, C Minor, 148 BPM)
 *   bjz-1 : Blazing Jungle Act 1 (Angel Island Wildfire, A Minor, 146 BPM)
 *   bjz-2 : Blazing Jungle Act 2 (Heroic Inferno Finale, E Minor -> G Major, 154 BPM)
 * ============================================================================ */
window.SonicMusic = (() => {
    'use strict';

    // Chromatic note frequency helper (MIDI-style: 'C4', 'Fs3', 'Bb4', etc.)
    const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    function freq(note) {
        if (!note || note === '-') return 0;
        const m = /^([A-G])([#sb]?)(\d)$/.exec(note);
        if (!m) return 0;
        let semi = SEMI[m[1]];
        if (m[2] === '#' || m[2] === 's') semi += 1;
        else if (m[2] === 'b') semi -= 1;
        const oct = Number(m[3]);
        const midi = (oct + 1) * 12 + semi;
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    // Parse compact space-separated step strings into exact 64-step (4-bar) frequency arrays
    function parseSeq(str) {
        const arr = str.trim().split(/\s+/).map(freq);
        while (arr.length < 64) arr.push(0);
        return arr.slice(0, 64);
    }

    // Build a full multi-section arrangement (e.g. ['A','A','B','C','A','B'] -> 384+ steps!)
    function arrange(sections, order) {
        const out = [];
        for (const key of order) {
            const arr = sections[key];
            if (arr) out.push(...arr);
        }
        return out;
    }

    // =========================================================================
    // 8 DISTINCT STAGE SOUNDTRACKS
    // =========================================================================
    const TRACKS = {
        // 1. EMERALD HILL ACT 1 — Bright, bouncy Sonic 2 tropical funk (G Major, 132 BPM)
        'ehz-1': {
            bpm: 132,
            leadWave: 'square',
            harmonyWave: 'triangle',
            bassWave: 'sawtooth',
            drumStyle: 'funk',
            lead: arrange({
                A: parseSeq(`
                    G5 - E5 D5 - B4 D5 - E5 - G5 - D5 - - -
                    C5 - D5 E5 - C5 A4 - B4 - D5 - G4 - - -
                    G5 - E5 D5 - B4 D5 - E5 - A5 - G5 - Fs5 -
                    E5 - D5 C5 - B4 A4 - D5 - - - - - B4 D5
                `),
                B: parseSeq(`
                    E5 - - G5 - E5 D5 - C5 - - E5 - D5 C5 -
                    D5 - - G5 - Fs5 D5 - B4 - - - - - B4 D5
                    C5 - - E5 - G5 A5 - G5 - - E5 - D5 C5 -
                    D5 - E5 - Fs5 - A5 - G5 - - - - - - -
                `),
                C: parseSeq(`
                    B5 - A5 G5 - E5 G5 - A5 - G5 Fs5 - D5 Fs5 -
                    G5 - Fs5 E5 - C5 E5 - D5 - B4 - G4 - B4 D5
                    E5 G5 A5 - G5 - E5 - D5 E5 G5 - E5 - D5 -
                    C5 - D5 E5 Fs5 - A5 - G5 - - - D5 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    G2 - G3 G2 - G2 B2 - C3 - C3 - G2 - D3 -
                    C3 - G2 C3 - C3 A2 - G2 - B2 - D3 - G2 -
                    G2 - G3 G2 - G2 B2 - C3 - A2 - B2 - D3 -
                    C3 - C3 - A2 - A2 - D3 - A2 D3 Fs3 - D3 -
                `),
                B: parseSeq(`
                    C3 - G2 C3 - C3 E3 - C3 - G2 C3 - C3 A2 -
                    G2 - D3 G2 - G2 B2 - G2 - D3 - B2 - G2 -
                    C3 - G2 C3 - C3 E3 - A2 - E3 A2 - A2 C3 -
                    D3 - A2 D3 - D3 Fs3 - G2 - G3 - D3 - B2 -
                `),
                C: parseSeq(`
                    E3 - B2 E3 - E3 B2 - D3 - A2 D3 - D3 A2 -
                    C3 - G2 C3 - C3 G2 - G2 - B2 - D3 - G2 -
                    C3 - C3 - E3 - C3 - G2 - B2 - D3 - G2 -
                    A2 - A2 - D3 - Fs3 - G2 - G3 - D3 - Fs3 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        },

        // 2. EMERALD HILL ACT 2 — Faster, syncopated coastal dash (D Major, 140 BPM)
        'ehz-2': {
            bpm: 140,
            leadWave: 'square',
            harmonyWave: 'square',
            bassWave: 'sawtooth',
            drumStyle: 'funk',
            lead: arrange({
                A: parseSeq(`
                    A5 - Fs5 E5 D5 - B4 D5 E5 - Fs5 - A5 - - -
                    G5 - Fs5 E5 - D5 B4 - A4 - D5 - Fs5 - - -
                    A5 - Fs5 E5 D5 - Fs5 A5 B5 - A5 - Fs5 - E5 -
                    D5 - E5 Fs5 - G5 Fs5 E5 D5 - - - - - A4 B4
                `),
                B: parseSeq(`
                    B5 - - A5 - Fs5 D5 - G5 - - Fs5 - E5 D5 -
                    E5 - - G5 - Fs5 E5 - Fs5 - - - - - D5 E5
                    Fs5 - A5 - B5 - A5 - G5 - Fs5 - E5 - D5 -
                    E5 - Fs5 G5 A5 - Cs5 - D5 - - - - - - -
                `),
                C: parseSeq(`
                    D6 - Cs6 B5 - A5 Fs5 - G5 - A5 B5 - A5 G5 -
                    Fs5 - E5 D5 - B4 D5 - E5 - - - A4 - Cs5 E5
                    Fs5 A5 B5 - A5 - Fs5 - E5 G5 A5 - G5 - E5 -
                    D5 - Fs5 A5 Cs6 - E6 - D6 - - - A5 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    D3 - D4 D3 - D3 Fs3 - G3 - G3 - D3 - A2 -
                    G2 - D3 G2 - G2 B2 - D3 - Fs3 - A2 - D3 -
                    D3 - D4 D3 - D3 Fs3 - G3 - E3 - Fs3 - A2 -
                    B2 - B2 - G2 - A2 - D3 - A2 D3 Fs3 - A2 -
                `),
                B: parseSeq(`
                    G2 - D3 G2 - G2 B2 - G2 - D3 G2 - G2 E2 -
                    A2 - E3 A2 - A2 Cs3 - D3 - A2 - Fs2 - D2 -
                    B2 - Fs3 B2 - B2 D3 - G2 - D3 G2 - G2 B2 -
                    A2 - A2 - A2 - Cs3 - D3 - D4 - A2 - Fs2 -
                `),
                C: parseSeq(`
                    B2 - Fs3 B2 - B2 Fs3 - G2 - D3 G2 - G2 D3 -
                    D3 - A2 D3 - D3 B2 - A2 - E3 - A2 - Cs3 -
                    D3 - Fs3 - G3 - B2 - A2 - Cs3 - E3 - A2 -
                    G2 - G2 - A2 - Cs3 - D3 - D4 - A2 - Fs2 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        },

        // 3. IRON FACTORY ACT 1 — Chemical Plant style driving synth-bass (E Minor, 144 BPM)
        'ifz-1': {
            bpm: 144,
            leadWave: 'sawtooth',
            harmonyWave: 'square',
            bassWave: 'square',
            drumStyle: 'electro',
            lead: arrange({
                A: parseSeq(`
                    E5 - G5 B5 - A5 G5 - Fs5 - E5 D5 - E5 - -
                    E5 - G5 B5 - D6 C6 - B5 - A5 G5 - Fs5 - -
                    E5 - G5 B5 - A5 G5 - A5 - B5 C6 - B5 A5 -
                    G5 - Fs5 E5 - D5 Fs5 - E5 - - - - - B4 D5
                `),
                B: parseSeq(`
                    C6 - - B5 - G5 E5 - D6 - - C6 - A5 Fs5 -
                    B5 - - A5 - G5 Fs5 - E5 - G5 - B5 - - -
                    C6 - B5 A5 - G5 Fs5 - G5 - A5 B5 - A5 G5 -
                    Fs5 - G5 A5 - B5 - Ds5 - E5 - - - - - - -
                `),
                C: parseSeq(`
                    E5 E5 G5 - E5 - B5 - A5 G5 Fs5 - E5 - D5 -
                    C5 C5 E5 - C5 - G5 - Fs5 E5 D5 - B4 - - -
                    E5 G5 B5 - D6 - C6 - B5 A5 G5 - Fs5 - A5 -
                    B5 - A5 G5 Fs5 - Ds5 - E5 - - - B4 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    E2 E2 E3 E2 G2 E2 B2 E2 D2 D2 D3 D2 Fs2 D2 A2 D2
                    C2 C2 C3 C2 E2 C2 G2 C2 B1 B1 B2 B1 Ds2 B1 Fs2 B1
                    E2 E2 E3 E2 G2 E2 B2 E2 A2 A2 A3 A2 C3 A2 E3 A2
                    G2 G2 B2 G2 D2 D2 Fs2 D2 E2 E2 E3 E2 B2 G2 E2 D2
                `),
                B: parseSeq(`
                    C2 C2 C3 C2 G2 C2 E2 C2 D2 D2 D3 D2 A2 D2 Fs2 D2
                    E2 E2 E3 E2 B2 E2 G2 E2 E2 E2 G2 B2 E3 B2 G2 E2
                    A2 A2 A3 A2 E2 A2 C3 A2 G2 G2 G3 G2 D2 G2 B2 G2
                    B1 B1 B2 B1 Fs2 B1 Ds2 B1 E2 E2 E3 E2 B2 G2 Fs2 D2
                `),
                C: parseSeq(`
                    E2 - E3 E2 - G2 B2 - D2 - D3 D2 - Fs2 A2 -
                    C2 - C3 C2 - E2 G2 - B1 - B2 B1 - Ds2 Fs2 -
                    E2 - G2 - A2 - C3 - B2 - G2 - D2 - Fs2 -
                    B1 - B2 - Ds2 - Fs2 - E2 - E3 - B2 - G2 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        },

        // 4. IRON FACTORY ACT 2 — Metropolis / Reactor dark industrial funk (F# Minor, 148 BPM)
        'ifz-2': {
            bpm: 148,
            leadWave: 'sawtooth',
            harmonyWave: 'square',
            bassWave: 'sawtooth',
            drumStyle: 'electro',
            lead: arrange({
                A: parseSeq(`
                    Fs5 - A5 Cs6 - B5 A5 - Gs5 - Fs5 E5 - Fs5 - -
                    Cs6 - B5 A5 - Gs5 Fs5 - E5 - Gs5 B5 - A5 - -
                    Fs5 - A5 Cs6 - D6 Cs6 - B5 - A5 Gs5 - Fs5 - -
                    E5 - Fs5 Gs5 - B5 - Cs5 - Fs5 - - - - - Cs5 E5
                `),
                B: parseSeq(`
                    D6 - - Cs6 - A5 Fs5 - E6 - - D6 - B5 Gs5 -
                    Cs6 - - B5 - A5 Gs5 - Fs5 - A5 - Cs6 - - -
                    D6 - Cs6 B5 - A5 Gs5 - A5 - B5 Cs6 - B5 A5 -
                    Gs5 - A5 B5 - Cs6 - Es5 - Fs5 - - - - - - -
                `),
                C: parseSeq(`
                    Fs5 A5 Cs6 - A5 Fs5 E5 - D5 Fs5 A5 - Fs5 D5 Cs5 -
                    B4 D5 Fs5 - A5 - Gs5 - Cs5 E5 Gs5 - B5 - - -
                    Fs5 - Gs5 A5 - B5 Cs6 - D6 - Cs6 B5 - A5 Gs5 -
                    Fs5 - E5 D5 Cs5 - Es5 - Fs5 - - - Cs5 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    Fs2 Fs2 Fs3 Fs2 A2 Fs2 Cs3 Fs2 E2 E2 E3 E2 Gs2 E2 B2 E2
                    D2 D2 D3 D2 Fs2 D2 A2 D2 Cs2 Cs2 Cs3 Cs2 E2 Cs2 Gs2 Cs2
                    Fs2 Fs2 Fs3 Fs2 A2 Fs2 Cs3 Fs2 B2 B2 B3 B2 D3 B2 Fs3 B2
                    E2 E2 Gs2 E2 Cs2 Cs2 Es2 Cs2 Fs2 Fs2 Fs3 Fs2 Cs3 A2 Fs2 E2
                `),
                B: parseSeq(`
                    D2 D2 D3 D2 A2 D2 Fs2 D2 E2 E2 E3 E2 B2 E2 Gs2 E2
                    Fs2 Fs2 Fs3 Fs2 Cs3 Fs2 A2 Fs2 Fs2 A2 Cs3 Fs3 Cs3 A2 Fs2 E2
                    D2 D2 D3 D2 A2 D2 Fs2 D2 B1 B1 B2 B1 Fs2 B1 D2 B1
                    Cs2 Cs2 Cs3 Cs2 Gs2 Cs2 Es2 Cs2 Fs2 Fs2 Fs3 Fs2 Cs3 A2 Fs2 E2
                `),
                C: parseSeq(`
                    Fs2 - Fs3 Fs2 - A2 Cs3 - D2 - D3 D2 - Fs2 A2 -
                    B1 - B2 B1 - D2 Fs2 - Cs2 - Cs3 Cs2 - E2 Gs2 -
                    Fs2 - A2 - B2 - D3 - E2 - Gs2 - Cs3 - B2 -
                    D2 - D3 - Cs2 - Es2 - Fs2 - Fs3 - Cs3 - A2 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        },

        // 5. LAVA CAVERN ACT 1 — Lava Reef brooding rock & dramatic chorus (D Minor, 134 BPM)
        'lcz-1': {
            bpm: 134,
            leadWave: 'sawtooth',
            harmonyWave: 'triangle',
            bassWave: 'sawtooth',
            drumStyle: 'rock',
            lead: arrange({
                A: parseSeq(`
                    D5 - - F5 - A5 G5 - F5 - E5 D5 - C5 D5 -
                    D5 - - F5 - A5 Bb5 - A5 - G5 F5 - E5 - -
                    D5 - F5 A5 - G5 F5 - E5 - F5 G5 - F5 E5 -
                    C5 - D5 E5 - G5 - Cs5 - D5 - - - - - A4 C5
                `),
                B: parseSeq(`
                    Bb5 - - A5 - G5 F5 - C6 - - Bb5 - A5 G5 -
                    A5 - - G5 - F5 E5 - D5 - F5 - A5 - - -
                    Bb5 - A5 G5 - F5 E5 - F5 - G5 A5 - G5 F5 -
                    E5 - F5 G5 - A5 - Cs5 - D5 - - - - - - -
                `),
                C: parseSeq(`
                    A5 - A5 Bb5 - A5 G5 - F5 - G5 A5 - G5 F5 -
                    E5 - E5 F5 - E5 D5 - Cs5 - E5 A5 - G5 - -
                    D5 F5 A5 - Bb5 - A5 - G5 F5 E5 - C5 - E5 -
                    F5 - E5 D5 Cs5 - E5 - D5 - - - A4 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    D2 - D3 D2 - F2 A2 - C2 - C3 C2 - E2 G2 -
                    Bb1 - Bb2 Bb1 - D2 F2 - A1 - A2 A1 - Cs2 E2 -
                    D2 - D3 D2 - F2 A2 - G2 - G3 G2 - Bb2 D3 -
                    C2 - C3 C2 - A1 - Cs2 - D2 - D3 D2 - A2 F2 -
                `),
                B: parseSeq(`
                    Bb1 - Bb2 Bb1 - F2 D2 - C2 - C3 C2 - G2 E2 -
                    D2 - D3 D2 - A2 F2 - D2 - F2 A2 D3 A2 F2 D2
                    G2 - G3 G2 - D2 Bb1 - F2 - F3 F2 - C2 A1 -
                    A1 - A2 A1 - E2 Cs2 - D2 - D3 D2 - A2 F2 -
                `),
                C: parseSeq(`
                    D2 D2 D3 - D2 - F2 - Bb1 Bb1 Bb2 - Bb1 - D2 -
                    C2 C2 C3 - C2 - E2 - A1 A1 A2 - Cs2 - E2 -
                    D2 - F2 - G2 - Bb2 - C2 - E2 - A1 - Cs2 -
                    Bb1 - G2 - A1 - Cs2 - D2 - D3 - A2 - F2 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        },

        // 6. LAVA CAVERN ACT 2 — Molten Core intense volcanic sprint (C Minor, 148 BPM)
        'lcz-2': {
            bpm: 148,
            leadWave: 'sawtooth',
            harmonyWave: 'square',
            bassWave: 'sawtooth',
            drumStyle: 'rock',
            lead: arrange({
                A: parseSeq(`
                    C5 - Eb5 G5 - F5 Eb5 - D5 - C5 Bb4 - C5 - -
                    G5 - F5 Eb5 - D5 C5 - Bb4 - D5 F5 - Eb5 - -
                    C5 - Eb5 G5 - Ab5 G5 - F5 - Eb5 D5 - C5 - -
                    Bb4 - C5 D5 - F5 - B4 - C5 - - - - - G4 Bb4
                `),
                B: parseSeq(`
                    Ab5 - - G5 - Eb5 C5 - Bb5 - - Ab5 - G5 F5 -
                    G5 - - F5 - Eb5 D5 - C5 - Eb5 - G5 - - -
                    Ab5 - G5 F5 - Eb5 D5 - Eb5 - F5 G5 - F5 Eb5 -
                    D5 - Eb5 F5 - G5 - B4 - C5 - - - - - - -
                `),
                C: parseSeq(`
                    C6 - Bb5 Ab5 - G5 F5 - Eb5 - F5 G5 - F5 Eb5 -
                    D5 - Eb5 F5 - G5 Ab5 - G5 - - - B4 - D5 G5
                    C6 G5 Eb5 - Bb5 F5 D5 - Ab5 Eb5 C5 - G5 D5 B4 -
                    C5 - Eb5 G5 B5 - D6 - C6 - - - G5 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    C2 C2 C3 C2 Eb2 C2 G2 C2 Bb1 Bb1 Bb2 Bb1 D2 Bb1 F2 Bb1
                    Ab1 Ab1 Ab2 Ab1 C2 Ab1 Eb2 Ab1 G1 G1 G2 G1 B1 G1 D2 G1
                    C2 C2 C3 C2 Eb2 C2 G2 C2 F2 F2 F3 F2 Ab2 F2 C3 F2
                    Bb1 Bb1 D2 Bb1 G1 G1 B1 G1 C2 C2 C3 C2 G2 Eb2 C2 Bb1
                `),
                B: parseSeq(`
                    Ab1 Ab1 Ab2 Ab1 Eb2 Ab1 C2 Ab1 Bb1 Bb1 Bb2 Bb1 F2 Bb1 D2 Bb1
                    C2 C2 C3 C2 G2 C2 Eb2 C2 C2 Eb2 G2 C3 G2 Eb2 C2 Bb1
                    F2 F2 F3 F2 C2 F2 Ab2 F2 Eb2 Eb2 Eb3 Eb2 Bb1 Eb2 G2 Eb2
                    G1 G1 G2 G1 D2 G1 B1 G1 C2 C2 C3 C2 G2 Eb2 C2 Bb1
                `),
                C: parseSeq(`
                    C2 - C3 C2 - Eb2 G2 - Ab1 - Ab2 Ab1 - C2 Eb2 -
                    F2 - F3 F2 - Ab2 C3 - G1 - G2 G1 - B1 D2 -
                    C2 - Eb2 - Bb1 - D2 - Ab1 - C2 - G1 - B1 -
                    F2 - Ab2 - G1 - B1 - C2 - C3 - G2 - Eb2 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        },

        // 7. BLAZING JUNGLE ACT 1 — Angel Island Act 2 wildfire urgency (A Minor, 146 BPM)
        'bjz-1': {
            bpm: 146,
            leadWave: 'square',
            harmonyWave: 'sawtooth',
            bassWave: 'sawtooth',
            drumStyle: 'tribal',
            lead: arrange({
                A: parseSeq(`
                    A5 - E5 A5 - C6 B5 - A5 - G5 E5 - D5 E5 -
                    A5 - E5 A5 - D6 C6 - B5 - A5 G5 - E5 - -
                    A5 - C6 E6 - D6 C6 - B5 - A5 G5 - A5 - -
                    F5 - G5 A5 - B5 - Gs5 - A5 - - - - - E5 G5
                `),
                B: parseSeq(`
                    F5 - - A5 - C6 B5 - G5 - - B5 - D6 C6 -
                    E5 - - A5 - C6 E6 - D6 - C6 B5 - A5 - -
                    F5 - A5 C6 - B5 A5 - G5 - B5 D6 - C6 B5 -
                    A5 - G5 F5 - E5 - Gs5 - A5 - - - - - - -
                `),
                C: parseSeq(`
                    E6 - D6 C6 - B5 A5 - G5 - A5 B5 - A5 G5 -
                    F5 - G5 A5 - G5 F5 - E5 - - - Gs4 - B4 E5
                    A5 C6 E6 - D6 - C6 - B5 A5 G5 - E5 - G5 -
                    F5 - A5 C6 B5 - Gs5 - A5 - - - E5 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    A2 - A3 A2 A2 C3 E3 - G2 - G3 G2 G2 B2 D3 -
                    F2 - F3 F2 F2 A2 C3 - E2 - E3 E2 E2 Gs2 B2 -
                    A2 - A3 A2 A2 C3 E3 - D2 - D3 D2 D2 F2 A2 -
                    F2 - G2 - E2 - Gs2 - A2 - A3 A2 - E3 C3 -
                `),
                B: parseSeq(`
                    F2 - F3 F2 F2 C3 A2 - G2 - G3 G2 G2 D3 B2 -
                    A2 - A3 A2 A2 E3 C3 - A2 C3 E3 A3 E3 C3 A2 G2
                    F2 - F3 F2 F2 C3 A2 - G2 - G3 G2 G2 D3 B2 -
                    E2 - E3 E2 E2 B2 Gs2 - A2 - A3 A2 - E3 C3 -
                `),
                C: parseSeq(`
                    A2 A2 A3 - C3 - E3 - G2 G2 G3 - B2 - D3 -
                    F2 F2 F3 - A2 - C3 - E2 E2 E3 - Gs2 - B2 -
                    A2 - C3 - D2 - F2 - G2 - B2 - E2 - G2 -
                    F2 - F3 - E2 - Gs2 - A2 - A3 - E3 - C3 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        },

        // 8. BLAZING JUNGLE ACT 2 — Heroic Finale Speedway (E Minor -> G Major lift, 154 BPM)
        'bjz-2': {
            bpm: 154,
            leadWave: 'square',
            harmonyWave: 'sawtooth',
            bassWave: 'sawtooth',
            drumStyle: 'tribal',
            lead: arrange({
                A: parseSeq(`
                    E5 - G5 B5 - E6 D6 - B5 - A5 G5 - Fs5 G5 -
                    E5 - G5 B5 - G6 Fs6 - E6 - D6 B5 - A5 - -
                    C6 - B5 A5 - G5 Fs5 - G5 - A5 B5 - D6 B5 -
                    A5 - G5 Fs5 - B5 - Ds5 - E5 - - - - - B4 D5
                `),
                B: parseSeq(`
                    G5 - - B5 - D6 C6 - A5 - - C6 - E6 D6 -
                    B5 - - D6 - G6 Fs6 - E6 - D6 B5 - G5 - -
                    C6 - E6 G6 - Fs6 E6 - D6 - B5 G5 - A5 B5 -
                    A5 - B5 C6 - D6 - Fs5 - G5 - - - - - - -
                `),
                C: parseSeq(`
                    E6 G6 Fs6 - E6 - D6 - B5 D6 C6 - B5 - A5 -
                    G5 B5 A5 - G5 - Fs5 - E5 - G5 B5 - E6 - -
                    C6 - D6 E6 - Fs6 G6 - A6 - G6 Fs6 - E6 D6 -
                    E6 - D6 B5 A5 - Fs5 - E5 - - - B4 - - -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B']),
            bass: arrange({
                A: parseSeq(`
                    E2 E2 E3 E2 G2 E2 B2 E2 D2 D2 D3 D2 Fs2 D2 A2 D2
                    C2 C2 C3 C2 E2 C2 G2 C2 B1 B1 B2 B1 Ds2 B1 Fs2 B1
                    C2 C2 C3 C2 E2 C2 G2 C2 G2 G2 G3 G2 B2 G2 D3 G2
                    A2 A2 C3 A2 B1 B1 Ds2 B1 E2 E2 E3 E2 B2 G2 E2 D2
                `),
                B: parseSeq(`
                    G2 G2 G3 G2 B2 G2 D3 G2 A2 A2 A3 A2 C3 A2 E3 A2
                    B2 B2 B3 B2 D3 B2 Fs3 B2 E2 E2 G2 B2 E3 B2 G2 E2
                    C2 C2 C3 C2 E2 C2 G2 C2 G2 G2 G3 G2 B2 G2 D3 G2
                    D2 D2 D3 D2 Fs2 D2 A2 D2 G2 G2 G3 G2 D3 B2 G2 Fs2
                `),
                C: parseSeq(`
                    E2 - E3 E2 - G2 B2 - D2 - D3 D2 - Fs2 A2 -
                    C2 - C3 C2 - E2 G2 - E2 - G2 B2 E3 B2 G2 E2
                    C2 - E2 - D2 - Fs2 - G2 - B2 - D3 - A2 -
                    C2 - C3 - B1 - Ds2 - E2 - E3 - B2 - G2 -
                `)
            }, ['A', 'A', 'B', 'C', 'A', 'B'])
        }
    };

    function getTrack(stageId) {
        return TRACKS[stageId] || TRACKS['ehz-1'];
    }

    function playStep(audio, track, step) {
        const len = track.lead.length;
        const idx = step % len;
        const lNote = track.lead[idx];
        const bNote = track.bass[idx % track.bass.length];
        const stepSec = (60 / track.bpm) / 4;
        const hasFM = typeof audio.playFM === 'function';

        // 1. Lead melody — Genesis YM2612 FM brass/lead + harmony shimmer
        if (lNote) {
            if (hasFM) {
                const modIdx = track.leadWave === 'sawtooth' ? 195 : 135;
                audio.playFM(lNote, stepSec * 1.55, {
                    ratio: track.leadWave === 'sawtooth' ? 2.0 : 1.0,
                    modIndex: modIdx,
                    modDecay: 0.1,
                    vol: 0.088,
                    attack: 0.005,
                    pan: -0.15
                });
                if (step % 4 === 0) {
                    audio.playFM(lNote * 0.5, stepSec * 1.25, {
                        ratio: 2.0,
                        modIndex: 60,
                        modDecay: 0.06,
                        vol: 0.04,
                        pan: 0.2
                    });
                }
            } else {
                audio.playTone(lNote, track.leadWave, stepSec * 1.65, 0.068);
                audio.playTone(lNote * 0.5, track.harmonyWave, stepSec * 1.4, 0.028);
            }
        }

        // 2. Driving Genesis FM slap/synth bass
        if (bNote) {
            if (hasFM) {
                audio.playFM(bNote, stepSec * 1.1, {
                    ratio: 2.0,
                    modIndex: track.bassWave === 'square' ? 310 : 240,
                    modDecay: 0.045,
                    vol: 0.13,
                    attack: 0.004
                });
            } else {
                audio.playTone(bNote, track.bassWave, stepSec * 1.15, 0.062);
                audio.playTone(bNote * 0.5, 'triangle', stepSec * 1.15, 0.048);
            }
        }

        // 3. Genre-tuned percussion groove per zone!
        const barStep = step % 16;
        const style = track.drumStyle;
        if (style === 'funk') {
            if (barStep === 0 || barStep === 6 || barStep === 10) audio.playTone(95, 'sine', 0.08, 0.14, 34);
            if (barStep === 4 || barStep === 12) audio.playNoise(0.06, 0.075, 2600, false);
            if (barStep % 2 === 1) audio.playNoise(0.022, 0.022, 6800, false);
        } else if (style === 'electro') {
            if (barStep === 0 || barStep === 4 || barStep === 8 || barStep === 12) audio.playTone(110, 'sine', 0.07, 0.15, 36);
            if (barStep === 4 || barStep === 12 || barStep === 14) audio.playNoise(0.055, 0.08, 3000, false);
            if (barStep % 2 === 0) audio.playNoise(0.018, 0.025, 7400, false);
        } else if (style === 'rock') {
            if (barStep === 0 || barStep === 3 || barStep === 8 || barStep === 10) audio.playTone(88, 'sine', 0.09, 0.16, 30);
            if (barStep === 4 || barStep === 12) audio.playNoise(0.08, 0.09, 2200, false);
            if (barStep === 14 || barStep === 15) audio.playTone(140, 'triangle', 0.05, 0.07, 70);
        } else {
            // 'tribal' — frantic Angel Island / finale drums!
            if (barStep === 0 || barStep === 3 || barStep === 6 || barStep === 10) audio.playTone(100, 'sine', 0.08, 0.15, 34);
            if (barStep === 4 || barStep === 12) audio.playNoise(0.065, 0.085, 2500, false);
            if (barStep === 2 || barStep === 7 || barStep === 11 || barStep === 14) audio.playTone(165, 'triangle', 0.04, 0.06, 90);
            if (barStep % 2 === 1) audio.playNoise(0.02, 0.024, 6800, false);
        }
    }

    return {
        TRACKS,
        getTrack,
        playStep
    };
})();
