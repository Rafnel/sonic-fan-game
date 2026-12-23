# Sonic 2D Adventure

A browser-based 16-bit HTML5 platformer and 2D Chao Garden inspired by classic Sega Genesis *Sonic the Hedgehog* and *Sonic Adventure 1 & 2 Battle*, backed by Vercel Functions and Neon Serverless Postgres.

## Features

- **Emerald Hill Zone (Act 1)**: 16-bit Genesis-style Sonic sprites, slopes, loop-de-loop, springs, Badniks, Spin Dash, and FM-synth OST.
- **Server-Authoritative Accounts & Ring Bank**: Automatic player provisioning stored in Neon Postgres with HMAC-SHA256 signed `HttpOnly` session cookies; rings held upon crossing the Goal Signpost are banked to your account (`/api/me`, `/api/run/start`, `/api/run/bank`).
- **2D Chao Garden & Black Market**: Walk around a peaceful 2D Chao Garden, hatch Chao Eggs, pet and feed your Chao to raise SA2B stats (`Swim`, `Fly`, `Run`, `Power`, `Stamina`), trigger Hero/Dark/Neutral evolution, and spend banked rings in the Black Market (`/api/chao/buy`, `/api/chao/interact`).

## Controls

- **Move:** `Arrow Left` / `Arrow Right` or `A` / `D`
- **Crouch / Roll:** `Arrow Down` or `S`
- **Jump:** `Space`, `Z`, `X`, `Arrow Up`, or `W`
- **Spin Dash:** Hold `Down` + tap `Jump`
- **Pet Nearby Chao:** `P` (or `Q`) in the Chao Garden for instant petting with a floating heart
- **Chao Care / Black Market / Warp:** `E` / `F` / `Enter` or click directly on any Chao, Egg, or stall
- **Mobile Controls (Landscape & Portrait):** Full multi-touch Sonic-style sliding circular D-Pad, `JUMP`, one-tap `SPIN`/Roll (stage), contextual `♥ PET` & `★ CARE/SHOP/STAGE` buttons (Chao Garden), plus direct tap-to-interact on Chao, Eggs, Black Market, and menus.
