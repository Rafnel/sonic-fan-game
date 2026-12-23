/* ============================================================================
 * SONIC 2D ADVENTURE — OVERHAULED 16-BIT SEGA GENESIS SONIC 2 / 3 TAILS SPRITES
 * 56x44 high-detail pixel art (drawn at -28, -28 so feet sit flush at y=+16):
 *   - Long, flowing, curved twin fox tails with jagged orange-to-white tips
 *   - Iconic horizontal spinning propeller tail vortex when sprinting
 *   - Authentic Sonic 3 Superman-pose helicopter flight with 42px overhead rotor
 *   - Exhausted tired float-down with droopy ears, panting mouth & sweat drops
 * ============================================================================ */
window.TailsSprites = (() => {
    'use strict';

    // Authentic Sega Genesis Sonic 2 / Sonic 3 Tails Palette
    const C = {
        hi:     '#FFD058', // Bright golden-yellow highlight
        main:   '#F89818', // Core vibrant Sonic 2/3 Tails orange
        mid:    '#D86808', // Warm orange mid-shadow
        dark:   '#782800', // Deep Genesis outline brown-orange
        black:  '#080814', // Crisp black (eyes, nose, pupils)
        white:  '#FFFFFF', // Pure white (muzzle, cheek fluff, chest, tail tips, gloves, shoe front)
        wShade: '#C8D4E8', // Cool light-gray shading on white fur/gloves
        wMid:   '#90A0B8', // Deeper gray crease on gloves/shoes
        shoeR:  '#E81818', // Iconic Sonic 2/3 red heel half of Tails's sneakers
        shoeHi: '#FF5050', // Sneaker red highlight
        shoeD:  '#800810', // Crimson sneaker shadow
        sole:   '#687490', // Sneaker gray sole
        blurA:  '#FFE898', // Bright motion-blur streak
        blurB:  '#F8B040', // Warm motion-blur streak
        sweat:  '#58D8FF', // Blue sweat drop when tired
        sweatW: '#E8FCFF',
        mouth:  '#C82848'  // Open panting mouth when tired
    };

    function makeCanvas(w, h, drawFn) {
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const ctx = off.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        drawFn(ctx);
        return off;
    }

    function px(ctx, x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    // Draw a single long, curved, fluffy Sonic 2/3 fox tail from (baseX, baseY) sweeping left by ~22px!
    function drawFluffyTail(ctx, baseX, baseY, curveY, liftY) {
        // 7 overlapping sculpted segments from base (right) to big fluffy white tip (left)
        const segs = [
            { dx: -2,  dy: 0,                  w: 5, h: 4, white: false },
            { dx: -6,  dy: curveY * 0.25,      w: 6, h: 6, white: false },
            { dx: -10, dy: curveY * 0.55,      w: 7, h: 7, white: false },
            { dx: -14, dy: curveY * 0.85,      w: 7, h: 8, white: false },
            { dx: -18, dy: liftY * 0.65,       w: 7, h: 7, white: true  },
            { dx: -21, dy: liftY * 0.9,        w: 6, h: 6, white: true  },
            { dx: -24, dy: liftY,              w: 4, h: 4, white: true  }
        ];

        // 1. Crisp dark outline pass
        for (const s of segs) {
            px(ctx, baseX + s.dx - 1, baseY + s.dy - 1, s.w + 2, s.h + 2, C.dark);
        }
        // 2. Main orange + jagged white-tip fill pass
        for (let i = 0; i < segs.length; i++) {
            const s = segs[i];
            const x = baseX + s.dx;
            const y = baseY + s.dy;
            if (!s.white) {
                px(ctx, x, y, s.w, s.h, C.main);
                px(ctx, x + 1, y, Math.max(2, s.w - 2), 2, C.hi);             // Top golden sheen
                px(ctx, x, y + s.h - 2, s.w, 2, C.mid);                       // Underside shadow
            } else {
                px(ctx, x, y, s.w, s.h, C.white);
                px(ctx, x, y + s.h - 2, s.w, 2, C.wShade);                    // Soft underside gray
                // Classic jagged orange-to-white fur seam on transition segment
                if (i === 4) {
                    px(ctx, x + s.w - 2, y + 1, 2, 2, C.main);
                    px(ctx, x + s.w - 1, y + 4, 1, 2, C.mid);
                }
            }
        }
    }

    // Draw BOTH long fluffy twin tails behind Tails (idle / walk / crouch / victory)
    function drawLongTwinTails(ctx, baseX, baseY, phase = 0) {
        const w1 = Math.sin(phase) * 2.5;
        const w2 = Math.cos(phase + 0.8) * 2.5;
        // Back/upper tail sweeping gracefully up-left
        drawFluffyTail(ctx, baseX, baseY - 2, -4 + w1, -7 + w1);
        // Front/lower tail sweeping gracefully out-left
        drawFluffyTail(ctx, baseX + 1, baseY + 2, 2 + w2, -1 + w2);
    }

    // Iconic Sonic 2 & Sonic 3 SPINNING HELICOPTER PROPELLER TAIL while running fast!
    // Draws a round, whirling pinwheel/rotor disc behind Tails's back (not a flat horizontal spear!)
    function drawSprintPropellerTail(ctx, baseX, baseY, frame) {
        const f = frame % 4;
        // Rotor hub connecting to Tails's lower back
        px(ctx, baseX - 3, baseY - 2, 5, 5, C.dark);
        px(ctx, baseX - 2, baseY - 1, 4, 3, C.main);

        // Propeller disc center sits behind Tails's lower back
        const rx = baseX - 12;
        const ry = baseY - 1;

        // Soft circular motion-blur halo (outer spinning rotor silhouette, ~20x20!)
        px(ctx, rx - 8, ry - 9, 16, 18, C.dark);
        px(ctx, rx - 10, ry - 7, 20, 14, C.dark);
        px(ctx, rx - 7, ry - 8, 14, 16, C.mid);
        px(ctx, rx - 9, ry - 6, 18, 12, C.main);

        // Inner swirling orange-gold rotor core
        px(ctx, rx - 7, ry - 6, 14, 12, C.main);
        px(ctx, rx - 5, ry - 7, 10, 14, C.main);
        px(ctx, rx - 5, ry - 5, 10, 10, C.hi);
        px(ctx, rx - 3, ry - 3, 6,  6,  C.blurA);

        // 4-frame rotating twin-blade propeller arcs (white fluffy tips whirling around the circle!)
        if (f === 0) {
            // Blades vertical-diagonal (top-left & bottom-right white fluffy tips!)
            px(ctx, rx - 8, ry - 8, 7, 5, C.white);
            px(ctx, rx - 7, ry - 4, 4, 2, C.wShade);
            px(ctx, rx + 1, ry + 3, 7, 5, C.white);
            px(ctx, rx + 2, ry + 7, 5, 1, C.wShade);
            // Motion-blur crescent streaks on opposing quadrants
            px(ctx, rx + 3, ry - 7, 5, 3, C.blurA);
            px(ctx, rx - 8, ry + 4, 5, 3, C.blurA);
            // Crisp propeller air-swirl arcs
            px(ctx, rx - 11, ry - 4, 2, 5, C.white);
            px(ctx, rx + 9,  ry - 1, 2, 5, C.blurA);
        } else if (f === 1) {
            // Blades horizontal-diagonal (top-right & bottom-left white fluffy tips!)
            px(ctx, rx + 1, ry - 8, 7, 5, C.white);
            px(ctx, rx + 2, ry - 4, 4, 2, C.wShade);
            px(ctx, rx - 8, ry + 3, 7, 5, C.white);
            px(ctx, rx - 7, ry + 7, 5, 1, C.wShade);
            // Motion-blur streaks
            px(ctx, rx - 8, ry - 6, 5, 3, C.blurA);
            px(ctx, rx + 3, ry + 3, 5, 3, C.blurA);
            px(ctx, rx - 5, ry - 10, 6, 2, C.white);
            px(ctx, rx - 1, ry + 8,  6, 2, C.blurA);
        } else if (f === 2) {
            // Blades vertical (top & bottom fluffy tips sweeping wide!)
            px(ctx, rx - 4, ry - 9, 8, 5, C.white);
            px(ctx, rx - 3, ry - 5, 6, 2, C.wShade);
            px(ctx, rx - 4, ry + 4, 8, 5, C.white);
            px(ctx, rx - 3, ry + 8, 6, 1, C.wShade);
            // Side motion-blur arcs
            px(ctx, rx - 10, ry - 3, 4, 6, C.blurA);
            px(ctx, rx + 6,  ry - 3, 4, 6, C.blurA);
            px(ctx, rx - 11, ry - 1, 2, 3, C.white);
        } else {
            // Blades horizontal (left & right fluffy tips sweeping wide!)
            px(ctx, rx - 10, ry - 3, 6, 6, C.white);
            px(ctx, rx - 9,  ry + 2, 5, 1, C.wShade);
            px(ctx, rx + 4,  ry - 3, 6, 6, C.white);
            px(ctx, rx + 5,  ry + 2, 5, 1, C.wShade);
            // Top & bottom motion-blur arcs
            px(ctx, rx - 4, ry - 8, 8, 3, C.blurA);
            px(ctx, rx - 4, ry + 5, 8, 3, C.blurA);
            px(ctx, rx - 3, ry - 10, 5, 2, C.white);
        }

        // Hub highlight dot in center of the spinning propeller
        px(ctx, rx - 1, ry - 1, 3, 3, C.main);
        px(ctx, rx,     ry - 1, 1, 1, C.white);

        // Trailing Genesis speed wind-lines behind the rotor
        px(ctx, rx - 14, ry - 5 + (f % 2) * 2, 3, 1, C.white);
        px(ctx, rx - 13, ry + 4 - (f % 2) * 2, 3, 1, C.blurA);
    }

    // Iconic Sonic 3 OVERHEAD HELICOPTER ROTOR TAILS (42px wide spinning disc!)
    function drawOverheadHelicopter(ctx, cx, cy, frame, tired = false) {
        // Rotor shaft connecting neatly to Tails's upper back
        px(ctx, cx - 2, cy + 2, 5, 5, C.dark);
        px(ctx, cx - 1, cy + 2, 3, 5, C.main);

        const f = frame % 4;
        if (f === 0) {
            // Wide full-extension twin blades (left + right, 42px span!)
            px(ctx, cx - 21, cy - 2, 42, 6, C.dark);
            px(ctx, cx - 20, cy - 1, 40, 4, C.main);
            px(ctx, cx - 14, cy - 1, 28, 2, C.hi);
            // Big white fluffy blade tips on both ends!
            px(ctx, cx - 20, cy - 1, 8, 4, C.white);
            px(ctx, cx + 12, cy - 1, 8, 4, C.white);
            px(ctx, cx - 20, cy + 2, 8, 1, C.wShade);
            px(ctx, cx + 12, cy + 2, 8, 1, C.wShade);
        } else if (f === 1) {
            // 45-degree foreshortened spin + bright motion-blur arcs
            px(ctx, cx - 15, cy - 2, 30, 5, C.dark);
            px(ctx, cx - 14, cy - 1, 28, 3, C.hi);
            px(ctx, cx - 14, cy - 1, 6,  3, C.white);
            px(ctx, cx + 8,  cy - 1, 6,  3, C.white);
            if (!tired) {
                px(ctx, cx - 21, cy, 6, 2, C.blurA);
                px(ctx, cx + 15, cy, 6, 2, C.blurA);
            }
        } else if (f === 2) {
            // End-on crossing blade + translucent spinning disc streak
            px(ctx, cx - 6, cy - 3, 12, 6, C.dark);
            px(ctx, cx - 5, cy - 2, 10, 4, C.white);
            px(ctx, cx - 4, cy - 1, 8,  2, C.hi);
            px(ctx, cx - 19, cy - 1, 13, 2, tired ? C.mid : C.blurB);
            px(ctx, cx + 6,  cy - 1, 13, 2, tired ? C.mid : C.blurB);
            if (!tired) {
                px(ctx, cx - 21, cy, 5, 1, C.white);
                px(ctx, cx + 16, cy, 5, 1, C.white);
            }
        } else {
            // Reverse 45-degree spin
            px(ctx, cx - 16, cy - 2, 32, 5, C.dark);
            px(ctx, cx - 15, cy - 1, 30, 3, C.main);
            px(ctx, cx - 15, cy - 1, 7,  3, C.white);
            px(ctx, cx + 8,  cy - 1, 7,  3, C.white);
            px(ctx, cx - 8,  cy - 1, 16, 1, C.hi);
        }
    }

    // Sculpted, cute Sonic 2 / Sonic 3 Fox Head (smooth rounded silhouette, expressive eyes, 3 cheek tufts!)
    function drawHead(ctx, hx, hy, opts = {}) {
        const { blink = false, tired = false, hurt = false, lookUp = false } = opts;
        const droop = tired ? 3 : 0;

        // Back pointed fox ear (angled gracefully back-up)
        px(ctx, hx - 9, hy - 14 + droop, 6, 7, C.dark);
        px(ctx, hx - 8, hy - 15 + droop, 4, 2, C.dark);
        px(ctx, hx - 8, hy - 14 + droop, 4, 6, C.main);
        px(ctx, hx - 7, hy - 13 + droop, 2, 4, C.white);

        // Front pointed fox ear (prominent Sonic 2/3 triangle!)
        px(ctx, hx - 2, hy - 16 + droop, 7, 8, C.dark);
        px(ctx, hx - 1, hy - 17 + droop, 4, 2, C.dark);
        px(ctx, hx - 1, hy - 16 + droop, 5, 7, C.main);
        px(ctx, hx,     hy - 15 + droop, 3, 5, C.hi);
        px(ctx, hx,     hy - 14 + droop, 2, 4, C.white);

        // Rounded fox cranium (sculpted corners, no boxy rectangle!)
        px(ctx, hx - 8, hy - 8, 16, 11, C.dark);
        px(ctx, hx - 7, hy - 9, 14, 13, C.dark);
        px(ctx, hx - 6, hy - 10, 11, 1, C.dark);
        px(ctx, hx - 7, hy - 8, 14, 10, C.main);
        px(ctx, hx - 6, hy - 9, 12, 10, C.main);
        px(ctx, hx - 5, hy - 9, 9,  4,  C.hi);     // Warm crown highlight
        px(ctx, hx - 7, hy - 2, 5,  4,  C.mid);    // Back-head shading

        // Iconic 3-tuft forehead bang curving forward!
        px(ctx, hx + 6, hy - 10, 4, 2, C.dark);
        px(ctx, hx + 6, hy - 9,  4, 2, C.hi);
        px(ctx, hx + 7, hy - 7,  4, 2, C.main);
        px(ctx, hx + 6, hy - 5,  3, 2, C.mid);

        // Layered 3-tuft white cheek fluff & rounded muzzle!
        px(ctx, hx - 9, hy - 1, 6,  5, C.dark);
        px(ctx, hx - 8, hy - 1, 6,  4, C.white);   // Upper cheek tuft
        px(ctx, hx - 10, hy + 1, 5, 2, C.white);   // Mid whisker spike
        px(ctx, hx - 8, hy + 3, 5,  2, C.wShade);  // Lower cheek tuft
        px(ctx, hx - 4, hy,     13, 5, C.white);   // Full white muzzle
        px(ctx, hx - 3, hy + 4, 11, 2, C.wShade);  // Chin shadow
        px(ctx, hx + 8, hy + 1, 3,  3, C.white);   // Snout tip

        // Cute button black fox nose
        px(ctx, hx + 10, hy - 1, 3, 2, C.black);
        px(ctx, hx + 10, hy - 1, 1, 1, C.wShade);

        // Tall expressive Sonic 2/3 eyes
        const ey = lookUp ? hy - 6 : hy - 5;
        if (blink) {
            px(ctx, hx + 1, ey + 2, 7, 1, C.dark);
        } else if (tired) {
            px(ctx, hx + 1, ey + 1, 7, 4, C.white);
            px(ctx, hx + 1, ey,     7, 2, C.main);  // Heavy drooping eyelids
            px(ctx, hx + 1, ey + 1, 7, 1, C.dark);
            px(ctx, hx + 3, ey + 2, 2, 3, C.black);
            px(ctx, hx + 6, ey + 2, 2, 3, C.black);
            // Panting open mouth
            px(ctx, hx + 4, hy + 2, 4, 3, C.mouth);
            px(ctx, hx + 5, hy + 2, 2, 1, C.white);
        } else if (hurt) {
            px(ctx, hx + 1, ey, 7, 5, C.white);
            px(ctx, hx + 2, ey + 1, 2, 2, C.black);
            px(ctx, hx + 5, ey + 1, 2, 2, C.black);
            px(ctx, hx + 4, hy + 2, 3, 2, C.mouth);
        } else {
            px(ctx, hx + 1, ey, 7, 5, C.white);
            px(ctx, hx + 2, ey + 1, 2, 4, C.black);
            px(ctx, hx + 5, ey + 1, 2, 4, C.black);
            px(ctx, hx + 2, ey + 1, 1, 1, C.white);
            px(ctx, hx + 5, ey + 1, 1, 1, C.white);
        }
    }

    // Iconic Sonic 2 / Sonic 3 red-and-white half-and-half sneaker
    function drawSneaker(ctx, sx, sy) {
        px(ctx, sx - 1, sy - 1, 10, 5, C.dark);
        // Back half RED (with highlight), front half WHITE!
        px(ctx, sx,     sy,     4, 3, C.shoeR);
        px(ctx, sx + 1, sy,     2, 1, C.shoeHi);
        px(ctx, sx + 4, sy,     5, 3, C.white);
        px(ctx, sx + 4, sy + 2, 5, 1, C.wShade);
        px(ctx, sx,     sy + 3, 9, 1, C.sole);
    }

    function drawTorso(ctx, bx, by) {
        px(ctx, bx - 5, by, 10, 10, C.dark);
        px(ctx, bx - 4, by + 1, 8, 8, C.main);
        // Fluffy white chest fur
        px(ctx, bx,     by + 1, 4, 6, C.white);
        px(ctx, bx + 1, by + 6, 3, 2, C.wShade);
    }

    function drawGlove(ctx, gx, gy) {
        px(ctx, gx - 1, gy - 1, 6, 6, C.dark);
        px(ctx, gx, gy, 4, 4, C.white);
        px(ctx, gx, gy + 3, 4, 1, C.wShade);
    }

    function bakeAll() {
        const S = {};
        // All standard sprites are 56x44 (drawn at -28, -28 so feet at y=44 sit flush at y=+16!)
        const CX = 31; // Body center X (leaves 30px behind him for long flowing twin tails!)

        // 1. Idle, Blink & Waiting Wag
        const makeIdle = (blink, wag) => makeCanvas(56, 44, (ctx) => {
            drawLongTwinTails(ctx, CX - 4, 32, wag);
            drawTorso(ctx, CX, 26);
            drawGlove(ctx, CX - 7, 30);
            drawGlove(ctx, CX + 3, 30);
            px(ctx, CX - 3, 36, 3, 4, C.main);
            px(ctx, CX + 1, 36, 3, 4, C.main);
            drawSneaker(ctx, CX - 6, 40);
            drawSneaker(ctx, CX,     40);
            drawHead(ctx, CX + 1, 21, { blink });
        });
        S.idle = makeIdle(false, 0);
        S.idleBlink = makeIdle(true, 0.5);
        S.wait = [makeIdle(false, 0), makeIdle(false, 1.8)];

        // 2. Walk (4 frames with long flowing twin tails!)
        S.walk = [0, 1, 2, 3].map((f) => makeCanvas(56, 44, (ctx) => {
            const bob = f % 2 === 0 ? 0 : -1;
            const stride = [[-4, 4], [0, 0], [4, -4], [0, 0]][f];
            drawLongTwinTails(ctx, CX - 5, 32 + bob, f * 1.5);
            drawTorso(ctx, CX, 26 + bob);
            drawGlove(ctx, CX + stride[1], 29 + bob);
            px(ctx, CX - 2 + stride[0], 36 + bob, 3, 4, C.main);
            px(ctx, CX + 1 + stride[1], 36 + bob, 3, 4, C.main);
            drawSneaker(ctx, CX - 5 + stride[0], 40 + bob);
            drawSneaker(ctx, CX - 1 + stride[1], 40 + bob);
            drawHead(ctx, CX + 2, 21 + bob);
        }));

        // 3. Full-Speed Sprint (4 frames — Iconic Sonic 2/3 Horizontal Propeller Tail!)
        S.sprint = [0, 1, 2, 3].map((f) => makeCanvas(56, 44, (ctx) => {
            const bob = f % 2 === 0 ? 0 : -1;
            drawSprintPropellerTail(ctx, CX - 4, 31 + bob, f);
            // Aerodynamic forward-leaning torso
            px(ctx, CX - 3, 27 + bob, 11, 9, C.dark);
            px(ctx, CX - 2, 28 + bob, 9,  7, C.main);
            px(ctx, CX + 3, 28 + bob, 4,  5, C.white);
            // Swept-back arm
            drawGlove(ctx, CX - 6, 29 + bob);
            // Blazing figure-8 sneaker blur
            const lOff = f % 2 === 0 ? -5 : 4;
            const rOff = f % 2 === 0 ? 5 : -4;
            drawSneaker(ctx, CX - 2 + lOff, 40 + bob);
            drawSneaker(ctx, CX + 1 + rOff, 39 + bob);
            drawHead(ctx, CX + 5, 22 + bob);
        }));

        // 4. Flying — Authentic Sonic 3 Superman-Pose Helicopter Flight (4 frames!)
        S.fly = [0, 1, 2, 3].map((f) => makeCanvas(56, 44, (ctx) => {
            const hover = f % 2 === 0 ? 0 : -1;
            // Big 42px spinning helicopter rotor directly above his upper back!
            drawOverheadHelicopter(ctx, 25, 7 + hover, f, false);

            // Horizontal forward-tilted flying torso (classic Sonic 3 pose!)
            px(ctx, 16, 20 + hover, 16, 9, C.dark);
            px(ctx, 17, 21 + hover, 14, 7, C.main);
            px(ctx, 24, 23 + hover, 7,  5, C.white); // White belly/chest facing forward-down

            // Arms swept gracefully out/down
            drawGlove(ctx, 28, 25 + hover);
            drawGlove(ctx, 17, 25 + hover);

            // Trailing legs & red/white sneakers kicking gently behind!
            const kick = f % 2 === 0 ? 0 : 2;
            px(ctx, 12, 23 + hover, 6, 3, C.main);
            drawSneaker(ctx, 7,  24 + hover + kick);
            drawSneaker(ctx, 11, 28 + hover - kick);

            // Determined fox head tilted forward!
            drawHead(ctx, 35, 19 + hover, { lookUp: true });
        }));

        // 5. Flying Tired — Exhausted Float Down (4 frames: droopy ears, panting, sweat drops!)
        S.flyTired = [0, 1, 2, 3].map((f) => makeCanvas(56, 44, (ctx) => {
            const wobble = f % 2 === 0 ? 0 : 1;
            // Slower wobbling helicopter tails overhead
            drawOverheadHelicopter(ctx, 28, 8 + wobble, Math.floor(f / 2) * 2, true);
            // Limp vertical exhausted body
            drawTorso(ctx, 28, 24 + wobble);
            // Drooping arms
            drawGlove(ctx, 21, 29 + wobble);
            drawGlove(ctx, 32, 29 + wobble);
            // Limp dangling sneakers
            px(ctx, 25, 34 + wobble, 3, 4, C.main);
            px(ctx, 29, 34 + wobble, 3, 4, C.main);
            drawSneaker(ctx, 22, 38 + wobble);
            drawSneaker(ctx, 28, 39 + wobble);
            // Tired head (droopy ears, half-shut eyes, panting mouth!)
            drawHead(ctx, 30, 20 + wobble, { tired: true });
            // Animated Genesis blue sweat drops!
            const sy = 12 + (f % 3) * 3;
            px(ctx, 41, sy, 3, 4, C.sweat);
            px(ctx, 42, sy + 1, 1, 2, C.sweatW);
            if (f % 2 === 0) {
                px(ctx, 18, sy + 2, 2, 3, C.sweat);
            }
        }));

        // 6. Spin Ball (26x26, 4 frames — golden-orange with bright white twin-tail swirl)
        S.ball = [0, 1, 2, 3].map((f) => makeCanvas(26, 26, (ctx) => {
            px(ctx, 4, 2, 18, 22, C.dark);
            px(ctx, 2, 4, 22, 18, C.dark);
            px(ctx, 5, 3, 16, 20, C.main);
            px(ctx, 3, 5, 20, 16, C.main);
            px(ctx, 6, 5, 14, 14, C.hi);
            if (f === 0) { px(ctx, 6, 6, 6, 4, C.white); px(ctx, 14, 16, 6, 4, C.white); }
            else if (f === 1) { px(ctx, 14, 6, 6, 4, C.white); px(ctx, 6, 16, 6, 4, C.white); }
            else if (f === 2) { px(ctx, 10, 4, 6, 5, C.white); px(ctx, 10, 17, 6, 5, C.white); }
            else { px(ctx, 4, 10, 5, 6, C.white); px(ctx, 17, 10, 5, 6, C.white); }
        }));

        // 6b. Iconic Sonic 2 / Sonic 3 Twin Tails hanging out of Tails's Spin Ball! (30x24, anchored at right edge x=28, y=12)
        S.ballTails = [0, 1, 2, 3].map((f) => makeCanvas(30, 24, (ctx) => {
            const phase = f * (Math.PI / 2);
            const w1 = Math.sin(phase) * 2.5;
            const w2 = Math.cos(phase + 0.6) * 2.5;
            // Upper fluffy fox tail streaming out behind the ball
            drawFluffyTail(ctx, 28, 10, -3 + w1, -5 + w1);
            // Lower fluffy fox tail streaming out behind the ball
            drawFluffyTail(ctx, 28, 14,  3 + w2,  5 + w2);
        }));

        // 7. Spin Dash (2 frames, 38x28)
        S.spindash = [0, 1].map((f) => makeCanvas(38, 28, (ctx) => {
            px(ctx, 8, 6, 22, 20, C.dark);
            px(ctx, 10, 7, 18, 18, C.main);
            px(ctx, 12, 9, 14, 12, C.hi);
            px(ctx, f === 0 ? 12 : 18, 11, 6, 4, C.white);
            px(ctx, f === 0 ? 18 : 12, 17, 6, 4, C.white);
        }));

        // 8. Crouch, Skid, Hurt, Spring, Victory (all 56x44!)
        S.crouch = makeCanvas(56, 44, (ctx) => {
            drawLongTwinTails(ctx, CX - 5, 36, 0.4);
            drawTorso(ctx, CX, 31);
            drawSneaker(ctx, CX - 5, 40);
            drawSneaker(ctx, CX + 1, 40);
            drawHead(ctx, CX + 2, 27);
        });

        S.skid = [0, 1].map((f) => makeCanvas(56, 44, (ctx) => {
            drawLongTwinTails(ctx, CX - 6, 30, f * 1.8);
            drawTorso(ctx, CX - 1, 26);
            drawGlove(ctx, CX + 4, 28);
            drawSneaker(ctx, CX - 4, 40);
            drawSneaker(ctx, CX + 2, 40);
            drawHead(ctx, CX - 1, 21);
        }));

        S.hurt = [0, 1].map((f) => makeCanvas(56, 44, (ctx) => {
            drawLongTwinTails(ctx, CX - 6, 30, f * 2.2);
            drawTorso(ctx, CX - 1, 26);
            drawGlove(ctx, CX - 8, 24);
            drawGlove(ctx, CX + 5, 24);
            drawSneaker(ctx, CX - 6, 38);
            drawSneaker(ctx, CX + 2, 36);
            drawHead(ctx, CX - 1, 20, { hurt: true });
        }));

        S.spring = [0, 1].map((f) => makeCanvas(56, 44, (ctx) => {
            drawLongTwinTails(ctx, CX - 4, 34, f * 2.0);
            drawTorso(ctx, CX, 24);
            drawGlove(ctx, CX - 7, 22);
            drawGlove(ctx, CX + 4, 22);
            drawSneaker(ctx, CX - 5, 38);
            drawSneaker(ctx, CX + 1, 38);
            drawHead(ctx, CX, 18, { lookUp: true });
        }));

        S.victory = [0, 1].map((f) => makeCanvas(56, 44, (ctx) => {
            const bounce = f === 0 ? 0 : -2;
            drawLongTwinTails(ctx, CX - 4, 32 + bounce, f * 1.6);
            drawTorso(ctx, CX, 26 + bounce);
            drawGlove(ctx, CX - 7, 22 + bounce);
            drawGlove(ctx, CX + 5, 20 + bounce);
            drawSneaker(ctx, CX - 6, 40 + bounce);
            drawSneaker(ctx, CX,     40 + bounce);
            drawHead(ctx, CX + 1, 21 + bounce);
        }));

        // 9. Crisp 16x16 Tails HUD Life Icon & UI Portrait
        S.lifeIcon = makeCanvas(16, 16, (ctx) => {
            px(ctx, 1, 1, 4, 5, C.dark); px(ctx, 2, 2, 2, 3, C.white);
            px(ctx, 11, 1, 4, 5, C.dark); px(ctx, 12, 2, 2, 3, C.white);
            px(ctx, 2, 4, 12, 10, C.dark);
            px(ctx, 3, 5, 10, 8,  C.main);
            px(ctx, 4, 5, 8,  3,  C.hi);
            px(ctx, 1, 9, 4, 4, C.white);
            px(ctx, 11, 9, 4, 4, C.white);
            px(ctx, 4, 10, 8, 4, C.white);
            px(ctx, 4, 6, 3, 4, C.white); px(ctx, 5, 7, 2, 3, C.black);
            px(ctx, 9, 6, 3, 4, C.white); px(ctx, 9, 7, 2, 3, C.black);
            px(ctx, 7, 10, 2, 2, C.black);
        });

        return S;
    }

    return { bakeAll };
})();
