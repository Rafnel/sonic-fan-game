import { neon } from '@neondatabase/serverless';

let _sql = null;
let _schemaPromise = null;

export function getSql() {
    if (!_sql) {
        const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
        if (!url) {
            throw new Error('DATABASE_URL is not configured');
        }
        _sql = neon(url);
    }
    return _sql;
}

async function safeDDL(fn) {
    try {
        await fn();
    } catch (err) {
        if (err && err.code === '23505') return; // Concurrent cold-start CREATE TABLE IF NOT EXISTS race
        throw err;
    }
}

export async function ensureSchema() {
    if (!_schemaPromise) {
        _schemaPromise = (async () => {
            const sql = getSql();
            const check = await sql`SELECT to_regclass('public.stage_character_progress') AS ready`;
            if (check[0] && check[0].ready) return;

            await safeDDL(() => sql`
                CREATE TABLE IF NOT EXISTS users (
                    id TEXT PRIMARY KEY,
                    player_tag TEXT UNIQUE NOT NULL,
                    rings INTEGER NOT NULL DEFAULT 0 CHECK (rings >= 0),
                    total_rings_earned INTEGER NOT NULL DEFAULT 0,
                    best_score INTEGER NOT NULL DEFAULT 0,
                    runs_completed INTEGER NOT NULL DEFAULT 0,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                )
            `);
            await safeDDL(() => sql`
                CREATE TABLE IF NOT EXISTS game_runs (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    stage_id TEXT NOT NULL DEFAULT 'ehz-1',
                    character TEXT NOT NULL DEFAULT 'sonic',
                    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                    banked_rings INTEGER NOT NULL DEFAULT 0,
                    completed BOOLEAN NOT NULL DEFAULT FALSE,
                    best_score INTEGER NOT NULL DEFAULT 0
                )
            `);
            await safeDDL(() => sql`
                ALTER TABLE game_runs ADD COLUMN IF NOT EXISTS stage_id TEXT NOT NULL DEFAULT 'ehz-1'
            `);
            await safeDDL(() => sql`
                ALTER TABLE game_runs ADD COLUMN IF NOT EXISTS character TEXT NOT NULL DEFAULT 'sonic'
            `);
            await safeDDL(() => sql`
                CREATE TABLE IF NOT EXISTS chao (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    name TEXT NOT NULL,
                    variant TEXT NOT NULL DEFAULT 'normal',
                    stage TEXT NOT NULL DEFAULT 'egg',
                    alignment INTEGER NOT NULL DEFAULT 0,
                    swim INTEGER NOT NULL DEFAULT 1,
                    fly INTEGER NOT NULL DEFAULT 1,
                    run INTEGER NOT NULL DEFAULT 1,
                    power INTEGER NOT NULL DEFAULT 1,
                    stamina INTEGER NOT NULL DEFAULT 10,
                    happiness INTEGER NOT NULL DEFAULT 60,
                    hunger INTEGER NOT NULL DEFAULT 75,
                    hat TEXT,
                    pos_x REAL NOT NULL DEFAULT 220,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                )
            `);
            await safeDDL(() => sql`
                CREATE TABLE IF NOT EXISTS user_inventory (
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    item_id TEXT NOT NULL,
                    quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
                    PRIMARY KEY (user_id, item_id)
                )
            `);
            await safeDDL(() => sql`
                CREATE TABLE IF NOT EXISTS garden_toys (
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    toy_id TEXT NOT NULL,
                    PRIMARY KEY (user_id, toy_id)
                )
            `);
            await safeDDL(() => sql`
                CREATE TABLE IF NOT EXISTS stage_progress (
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    stage_id TEXT NOT NULL,
                    cleared BOOLEAN NOT NULL DEFAULT TRUE,
                    best_time_ms INTEGER NOT NULL,
                    best_rings INTEGER NOT NULL DEFAULT 0,
                    best_score INTEGER NOT NULL DEFAULT 0,
                    best_rank TEXT NOT NULL DEFAULT 'F',
                    clears_count INTEGER NOT NULL DEFAULT 1,
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                    PRIMARY KEY (user_id, stage_id)
                )
            `);
            await safeDDL(() => sql`
                CREATE TABLE IF NOT EXISTS stage_character_progress (
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    stage_id TEXT NOT NULL,
                    character TEXT NOT NULL DEFAULT 'sonic',
                    cleared BOOLEAN NOT NULL DEFAULT TRUE,
                    best_time_ms INTEGER NOT NULL,
                    best_rings INTEGER NOT NULL DEFAULT 0,
                    best_score INTEGER NOT NULL DEFAULT 0,
                    best_rank TEXT NOT NULL DEFAULT 'F',
                    clears_count INTEGER NOT NULL DEFAULT 1,
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                    PRIMARY KEY (user_id, stage_id, character)
                )
            `);
            await safeDDL(() => sql`
                INSERT INTO stage_character_progress (
                    user_id, stage_id, character, cleared, best_time_ms, best_rings, best_score, best_rank, clears_count, updated_at
                )
                SELECT user_id, stage_id, 'sonic', cleared, best_time_ms, best_rings, best_score, best_rank, clears_count, updated_at
                FROM stage_progress
                ON CONFLICT (user_id, stage_id, character) DO NOTHING
            `);
        })().catch((err) => {
            _schemaPromise = null;
            throw err;
        });
    }
    return _schemaPromise;
}
