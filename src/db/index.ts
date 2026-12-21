import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

/**
 * This site is frontend-only: the database is optional infrastructure and
 * nothing in the UI depends on it.
 *
 * The pool is therefore only constructed when DATABASE_URL is actually
 * configured. Previously this module threw at import time, which made
 * `next build` fail on any deployment without the variable set
 * ("Failed to collect page data for /api/health"). Guarding it here keeps the
 * module safe to import everywhere while preserving the original behaviour
 * whenever a connection string is present.
 */
export const pool: Pool | null = databaseUrl
  ? (globalForDb.__arenaNextJsPostgresqlPool ??
    new Pool({ connectionString: databaseUrl }))
  : null;

if (pool && process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = pool ? drizzle(pool) : null;
