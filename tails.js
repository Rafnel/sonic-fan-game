/* ============================================================================
 * SONIC 2D ADVENTURE — AUTHENTIC SEGA GENESIS SONIC 2 TAILS PIXEL-ART ENGINE
 * 16-bit 4-tone Genesis palette, twin-tail helicopter flight, tired sweat-drop
 * animation, spinning pinwheel sprint tail, and 16x16 HUD / catalog portraits!
 * ============================================================================ */
window.TailsSprites = (() => {
    'use strict';

    // Authentic Sega Genesis Sonic 2 Tails Palette
    const C = {
        hi:     '#FFC048', // Bright golden-orange highlight
        main:   '#F08818', // Core Genesis Tails orange
        mid:    '#D06410', // Mid orange shadow
        dark:   '#783008', // Deep brown-orange outline/shadow
        black:  '#080814', // Crisp black (eyes, nose, pupils)
        white:  '#FFFFFF', // Pure white (muzzle, cheek tufts, chest, tail tips, gloves, shoe front)
        wShade: '#D0DCE8', // Cool light-gray shading on white fur/gloves
        shoeR:  '#E01418', // Iconic Sonic 2 red heel half of Tails's sneakers
        shoeD:  '#780810', // Crimson sneaker shadow
        sole:   '#687490', // Gray sneaker sole
        sweat:  '#60D8FF', // Blue sweat drop when tired!
        sweatW: '#E0F8FF',
        mouth:  '#C83048'  // Open panting mouth when tired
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

    // Draw Tails's signature Sonic 2 Fox Head (facing right, centered around hx, hy)
    function drawHead(ctx, hx, hy, opts = {}) {
        const { blink = false, tired = false, hurt = false, lookUp = false } = opts;
        const earDroop = tired ? 3 : 0;

        // Back triangular fox ear (left-top)
        px(ctx, hx - 7, hy - 14 + earDroop, 5, 6, C.dark);
        px(ctx, hx - 6, hy - 13 + earDroop, 4, 5, C.main);
        px(ctx, hx - 5, hy - 12 + earDroop, 2, 3, C.white);

        // Front triangular fox ear (right-top)
        px(ctx, hx - 1, hy - 15 + earDroop, 6, 7, C.dark);
        px(ctx, hx,     hy - 14 + earDroop, 5, 6, C.main);
        px(ctx, hx + 1, hy - 13 + earDroop, 3, 4, C.hi);
        px(ctx, hx + 1, hy - 12 + earDroop, 2, 3, C.white);

        // Main rounded fox cranium (4-tone Genesis shading)
        px(ctx, hx - 8, hy - 8, 16, 12, C.dark);
        px(ctx, hx - 7, hy - 9, 14, 13, C.dark);
        px(ctx, hx - 7, hy - 8, 14, 11, C.main);
        px(ctx, hx - 6, hy - 9, 12, 11, C.main);
        px(ctx, hx - 5, hy - 8, 9,  4,  C.hi);     // Top-head specular highlight
        px(ctx, hx - 7, hy - 1, 6,  4,  C.mid);    // Lower back shading

        // Iconic 3-tuft forehead bang sticking out front-top!
        px(ctx, hx + 6, hy - 9, 4, 2, C.hi);
        px(ctx, hx + 7, hy - 7, 4, 2, C.main);
        px(ctx, hx + 6, hy - 5, 3, 2, C.mid);

        // Fluffy white cheek tufts & muzzle (iconic Sonic 2 side whiskers!)
        px(ctx, hx - 8, hy - 1, 5, 4, C.white);    // Back cheek fluff
        px(ctx, hx - 9, hy + 1, 4, 2, C.wShade);   // Whisker tip
        px(ctx, hx - 4, hy,     13, 5, C.white);   // Lower face & muzzle
        px(ctx, hx - 3, hy + 4, 11, 2, C.wShade);  // Chin shading
        px(ctx, hx + 8, hy + 1, 3,  2, C.white);   // Snout tip

        // Cute black fox nose
        px(ctx, hx + 9, hy - 1, 3, 2, C.black);
        px(ctx, hx + 10, hy - 1, 1, 1, C.wShade);

        // Eyes (Sonic 2 tall vertical white eyes with crisp black pupils)
        const ey = lookUp ? hy - 6 : hy - 5;
        if (blink) {
            px(ctx, hx + 1, ey + 2, 6, 1, C.dark);
        } else if (tired) {
            // Half-closed exhausted eyes + panting open mouth!
            px(ctx, hx + 1, ey + 1, 6, 4, C.white);
            px(ctx, hx + 1, ey,     6, 2, C.main);   // Droopy heavy eyelids
            px(ctx, hx + 1, ey + 1, 6, 1, C.dark);
            px(ctx, hx + 3, ey + 2, 2, 3, C.black);
            px(ctx, hx + 6, ey + 2, 1, 3, C.black);
            // Open panting mouth
            px(ctx, hx + 4, hy + 2, 4, 3, C.mouth);
            px(ctx, hx + 5, hy + 2, 2, 1, C.white);
        } else if (hurt) {
            px(ctx, hx + 1, ey, 6, 5, C.white);
            px(ctx, hx + 2, ey + 1, 2, 2, C.black);
            px(ctx, hx + 5, ey + 1, 2, 2, C.black);
            px(ctx, hx + 4, hy + 2, 3, 2, C.mouth);
        } else {
            px(ctx, hx + 1, ey, 6, 5, C.white);
            px(ctx, hx + 2, ey + 1, 2, 4, C.black);
            px(ctx, hx + 5, ey + 1, 2, 4, C.black);
            px(ctx, hx + 2, ey + 1, 1, 1, C.white); // Eye sparkle
            px(ctx, hx + 5, ey + 1, 1, 1, C.white);
        }
    }

    // Draw Tails's iconic red-and-white half-and-half Sonic 2 sneaker
    function drawSneaker(ctx, sx, sy, flip = false) {
        px(ctx, sx - 1, sy - 1, 9, 5, C.dark);
        // Back half RED, front half WHITE (signature Tails shoes!)
        if (!flip) {
            px(ctx, sx,     sy, 4, 3, C.shoeR);
            px(ctx, sx + 4, sy, 4, 3, C.white);
            px(ctx, sx + 4, sy + 2, 4, 1, C.wShade);
        } else {
            px(ctx, sx,     sy, 4, 3, C.white);
            px(ctx, sx + 4, sy, 4, 3, C.shoeR);
        }
        px(ctx, sx, sy + 3, 8, 1, C.sole);
    }

    // Draw Tails's fluffy twin tails behind him (standing / walking)
    function drawTwinTails(ctx, tx, ty, phase = 0) {
        const wagA = Math.round(Math.sin(phase) * 2);
        const wagB = Math.round(Math.cos(phase) * 2);

        // Upper tail
        px(ctx, tx - 12, ty - 4 + wagA, 11, 5, C.dark);
        px(ctx, tx - 11, ty - 3 + wagA, 10, 3, C.main);
        px(ctx, tx - 9,  ty - 3 + wagA, 5,  1, C.hi);
        px(ctx, tx - 12, ty - 3 + wagA, 4,  3, C.white); // Fluffy white tip!

        // Lower tail
        px(ctx, tx - 11, ty + 1 + wagB, 11, 5, C.dark);
        px(ctx, tx - 10, ty + 2 + wagB, 10, 3, C.main);
        px(ctx, tx - 11, ty + 2 + wagB, 4,  3, C.white); // Fluffy white tip!
    }

    // Draw Tails's iconic Sonic 2 spinning pinwheel tail blur (when sprinting!)
    function drawPinwheelTail(ctx, tx, ty, frame) {
        const rot = frame % 4;
        // Circular orange-and-white motion blur behind Sonic-speed Tails!
        px(ctx, tx - 12, ty - 5, 11, 10, C.dark);
        px(ctx, tx - 11, ty - 4, 9,  8,  C.main);
        px(ctx, tx - 10, ty - 3, 7,  6,  C.hi);
        if (rot === 0 || rot === 2) {
            px(ctx, tx - 11, ty - 3, 4, 3, C.white);
            px(ctx, tx - 6,  ty + 1, 4, 3, C.white);
        } else {
            px(ctx, tx - 6,  ty - 3, 4, 3, C.white);
            px(ctx, tx - 11, ty + 1, 4, 3, C.white);
        }
    }

    // Draw Tails's iconic Sonic 2 / Sonic 3 overhead HELICOPTER ROTOR TAILS!
    function drawHelicopterTails(ctx, cx, cy, frame, tired = false) {
        // Tail hub connecting to Tails's lower back/top
        px(ctx, cx - 2, cy + 2, 4, 5, C.mid);

        const f = frame % 4;
        if (f === 0) {
            // Full wide horizontal spread (left orange+white, right orange+white)
            px(ctx, cx - 17, cy - 2, 34, 5, C.dark);
            px(ctx, cx - 16, cy - 1, 32, 3, C.main);
            px(ctx, cx - 12, cy - 1, 24, 1, C.hi);
            px(ctx, cx - 16, cy - 1, 6,  3, C.white);
            px(ctx, cx + 10, cy - 1, 6,  3, C.white);
        } else if (f === 1) {
            // Mid-spin motion blur
            px(ctx, cx - 12, cy - 2, 24, 4, C.dark);
            px(ctx, cx - 11, cy - 1, 22, 2, C.hi);
            px(ctx, cx - 11, cy - 1, 5,  2, C.white);
            px(ctx, cx + 6,  cy - 1, 5,  2, C.white);
            if (!tired) {
                px(ctx, cx - 16, cy, 4, 1, C.wShade);
                px(ctx, cx + 12, cy, 4, 1, C.wShade);
            }
        } else if (f === 2) {
            // Narrow end-on blade + translucent speed streaks
            px(ctx, cx - 5, cy - 2, 10, 4, C.dark);
            px(ctx, cx - 4, cy - 1, 8,  2, C.white);
            px(ctx, cx - 15, cy - 1, 9, 2, tired ? C.mid : C.hi);
            px(ctx, cx + 6,  cy - 1, 9, 2, tired ? C.mid : C.hi);
        } else {
            // Mid-spin reverse
            px(ctx, cx - 13, cy - 2, 26, 4, C.dark);
            px(ctx, cx - 12, cy - 1, 24, 2, C.main);
            px(ctx, cx - 12, cy - 1, 5,  2, C.white);
            px(ctx, cx + 7,  cy - 1, 5,  2, C.white);
        }
    }

    function drawTorso(ctx, bx, by) {
        px(ctx, bx - 5, by, 10, 10, C.dark);
        px(ctx, bx - 4, by + 1, 8, 8, C.main);
        // Fluffy white chest tuft
        px(ctx, bx,     by + 1, 4, 6, C.white);
        px(ctx, bx + 1, by + 6, 3, 2, C.wShade);
    }

    function bakeAll() {
        const S = {};

        // 1. Idle & Blink (40x40, feet flush at y=40 -> drawn at -20, -24)
        const makeIdle = (blink, wag) => makeCanvas(40, 40, (ctx) => {
            drawTwinTails(ctx, 18, 28, wag);
            drawTorso(ctx, 20, 22);
            // Gloved hands at sides
            px(ctx, 14, 26, 4, 4, C.white); px(ctx, 14, 29, 4, 1, C.wShade);
            px(ctx, 23, 26, 4, 4, C.white); px(ctx, 23, 29, 4, 1, C.wShade);
            // Legs & red/white sneakers flush at y=40
            px(ctx, 17, 32, 3, 4, C.main);
            px(ctx, 21, 32, 3, 4, C.main);
            drawSneaker(ctx, 14, 36);
            drawSneaker(ctx, 20, 36);
            drawHead(ctx, 21, 17, { blink });
        });
        S.idle = makeIdle(false, 0);
        S.idleBlink = makeIdle(true, 0.5);
        S.wait = [makeIdle(false, 0), makeIdle(false, 1.5)];

        // 2. Walk (4 frames)
        S.walk = [0, 1, 2, 3].map((f) => makeCanvas(40, 40, (ctx) => {
            const bob = f % 2 === 0 ? 0 : -1;
            const stride = [[-4, 4], [0, 0], [4, -4], [0, 0]][f];
            drawTwinTails(ctx, 17, 28 + bob, f * 1.4);
            drawTorso(ctx, 20, 22 + bob);
            // Swinging arm
            px(ctx, 20 + stride[1], 25 + bob, 4, 4, C.white);
            // Legs & sneakers
            px(ctx, 18 + stride[0], 32 + bob, 3, 4, C.main);
            px(ctx, 21 + stride[1], 32 + bob, 3, 4, C.main);
            drawSneaker(ctx, 15 + stride[0], 36 + bob);
            drawSneaker(ctx, 19 + stride[1], 36 + bob);
            drawHead(ctx, 22, 17 + bob);
        }));

        // 3. Full-Speed Sprint (4 frames with Sonic 2 spinning pinwheel tail!)
        S.sprint = [0, 1, 2, 3].map((f) => makeCanvas(40, 40, (ctx) => {
            const bob = f % 2 === 0 ? 0 : -1;
            drawPinwheelTail(ctx, 15, 27 + bob, f);
            // Forward-leaning torso
            drawTorso(ctx, 22, 23 + bob);
            // Arms swept back
            px(ctx, 14, 25 + bob, 5, 3, C.white);
            // Fast spinning sneaker blur
            const lOff = f % 2 === 0 ? -4 : 3;
            const rOff = f % 2 === 0 ? 4 : -3;
            drawSneaker(ctx, 17 + lOff, 36 + bob);
            drawSneaker(ctx, 21 + rOff, 35 + bob);
            drawHead(ctx, 25, 18 + bob);
        }));

        // 4. Flying — Healthy Helicopter Flight (4 frames!)
        S.fly = [0, 1, 2, 3].map((f) => makeCanvas(40, 40, (ctx) => {
            const hover = f % 2 === 0 ? 0 : -1;
            // Overhead spinning helicopter twin tails!
            drawHelicopterTails(ctx, 19, 5 + hover, f, false);
            // Slightly horizontal flying body
            px(ctx, 13, 21 + hover, 12, 8, C.dark);
            px(ctx, 14, 22 + hover, 10, 6, C.main);
            px(ctx, 18, 23 + hover, 5,  4, C.white);
            // Outstretched gliding arms
            px(ctx, 23, 22 + hover, 5, 3, C.white);
            px(ctx, 12, 23 + hover, 4, 3, C.white);
            // Dangling red/white sneakers kicking gently
            const kick = f % 2 === 0 ? 0 : 2;
            drawSneaker(ctx, 11, 30 + hover + kick);
            drawSneaker(ctx, 18, 31 + hover - kick);
            // Determined fox head facing forward
            drawHead(ctx, 23, 18 + hover, { lookUp: true });
        }));

        // 5. Flying Tired — Exhausted Float Down (4 frames with panting & sweat drops!)
        S.flyTired = [0, 1, 2, 3].map((f) => makeCanvas(40, 40, (ctx) => {
            const wobble = f % 2 === 0 ? 0 : 1;
            // Slower wobbling helicopter tails overhead
            drawHelicopterTails(ctx, 19, 6 + wobble, Math.floor(f / 2) * 2, true);
            // Limp vertical body
            drawTorso(ctx, 19, 22 + wobble);
            // Drooping tired arms
            px(ctx, 14, 27 + wobble, 3, 4, C.white);
            px(ctx, 23, 27 + wobble, 3, 4, C.white);
            // Limp dangling feet
            drawSneaker(ctx, 14, 34 + wobble);
            drawSneaker(ctx, 20, 35 + wobble);
            // Tired head (droopy ears, half-shut eyes, panting mouth!)
            drawHead(ctx, 21, 18 + wobble, { tired: true });
            // Animated Genesis blue sweat drops!
            const sy = 11 + (f % 3) * 3;
            px(ctx, 29, sy, 3, 4, C.sweat);
            px(ctx, 30, sy + 1, 1, 2, C.sweatW);
            if (f % 2 === 0) {
                px(ctx, 11, sy + 2, 2, 3, C.sweat);
            }
        }));

        // 6. Spin Ball (26x26, 4 frames — golden-orange with white twin-tail swirl)
        S.ball = [0, 1, 2, 3].map((f) => makeCanvas(26, 26, (ctx) => {
            px(ctx, 4, 2, 18, 22, C.dark);
            px(ctx, 2, 4, 22, 18, C.dark);
            px(ctx, 5, 3, 16, 20, C.main);
            px(ctx, 3, 5, 20, 16, C.main);
            px(ctx, 6, 5, 14, 14, C.hi);
            // Rotating white tail-tip streaks
            if (f === 0) { px(ctx, 6, 6, 6, 4, C.white); px(ctx, 14, 16, 6, 4, C.white); }
            else if (f === 1) { px(ctx, 14, 6, 6, 4, C.white); px(ctx, 6, 16, 6, 4, C.white); }
            else if (f === 2) { px(ctx, 10, 4, 6, 5, C.white); px(ctx, 10, 17, 6, 5, C.white); }
            else { px(ctx, 4, 10, 5, 6, C.white); px(ctx, 17, 10, 5, 6, C.white); }
        }));

        // 7. Spin Dash (2 frames, 38x28)
        S.spindash = [0, 1].map((f) => makeCanvas(38, 28, (ctx) => {
            px(ctx, 8, 6, 22, 20, C.dark);
            px(ctx, 10, 7, 18, 18, C.main);
            px(ctx, 12, 9, 14, 12, C.hi);
            px(ctx, f === 0 ? 12 : 18, 11, 6, 4, C.white);
            px(ctx, f === 0 ? 18 : 12, 17, 6, 4, C.white);
        }));

        // 8. Crouch, Skid, Hurt, Spring, Victory
        S.crouch = makeCanvas(40, 40, (ctx) => {
            drawTwinTails(ctx, 17, 32, 0.4);
            drawTorso(ctx, 20, 27);
            drawSneaker(ctx, 15, 36);
            drawSneaker(ctx, 21, 36);
            drawHead(ctx, 22, 23);
        });

        S.skid = [0, 1].map((f) => makeCanvas(40, 40, (ctx) => {
            drawTwinTails(ctx, 16, 26, f * 1.6);
            drawTorso(ctx, 19, 22);
            px(ctx, 24, 24, 5, 4, C.white);
            drawSneaker(ctx, 16, 36);
            drawSneaker(ctx, 22, 36);
            drawHead(ctx, 19, 17);
        }));

        S.hurt = [0, 1].map((f) => makeCanvas(40, 40, (ctx) => {
            drawTwinTails(ctx, 16, 26, f * 2);
            drawTorso(ctx, 19, 22);
            px(ctx, 12, 20, 4, 4, C.white);
            px(ctx, 25, 20, 4, 4, C.white);
            drawSneaker(ctx, 14, 34);
            drawSneaker(ctx, 22, 32);
            drawHead(ctx, 19, 16, { hurt: true });
        }));

        S.spring = [0, 1].map((f) => makeCanvas(40, 40, (ctx) => {
            drawTwinTails(ctx, 18, 30, f * 1.8);
            drawTorso(ctx, 20, 20);
            px(ctx, 13, 18, 4, 4, C.white);
            px(ctx, 24, 18, 4, 4, C.white);
            drawSneaker(ctx, 15, 34);
            drawSneaker(ctx, 21, 34);
            drawHead(ctx, 20, 14, { lookUp: true });
        }));

        S.victory = [0, 1].map((f) => makeCanvas(40, 40, (ctx) => {
            const bounce = f === 0 ? 0 : -2;
            drawTwinTails(ctx, 18, 28 + bounce, f * 1.5);
            drawTorso(ctx, 20, 22 + bounce);
            px(ctx, 12, 18 + bounce, 4, 4, C.white);
            px(ctx, 25, 16 + bounce, 4, 4, C.white);
            drawSneaker(ctx, 14, 36 + bounce);
            drawSneaker(ctx, 20, 36 + bounce);
            drawHead(ctx, 21, 17 + bounce);
        }));

        // 9. Crisp 16x16 Tails HUD Life Icon & UI Portrait
        S.lifeIcon = makeCanvas(16, 16, (ctx) => {
            // Ears
            px(ctx, 1, 1, 4, 5, C.dark); px(ctx, 2, 2, 2, 3, C.white);
            px(ctx, 11, 1, 4, 5, C.dark); px(ctx, 12, 2, 2, 3, C.white);
            // Head
            px(ctx, 2, 4, 12, 10, C.dark);
            px(ctx, 3, 5, 10, 8,  C.main);
            px(ctx, 4, 5, 8,  3,  C.hi);
            // Fluffy white cheeks & muzzle
            px(ctx, 1, 9, 4, 4, C.white);
            px(ctx, 11, 9, 4, 4, C.white);
            px(ctx, 4, 10, 8, 4, C.white);
            // Eyes & nose
            px(ctx, 4, 6, 3, 4, C.white); px(ctx, 5, 7, 2, 3, C.black);
            px(ctx, 9, 6, 3, 4, C.white); px(ctx, 9, 7, 2, 3, C.black);
            px(ctx, 7, 10, 2, 2, C.black);
        });

        return S;
    }

    return { bakeAll };
})();
