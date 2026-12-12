import pg from 'pg';
import { env } from './env.js';

const { Pool } = pg;

let pool = null;

if (env.databaseUrl) {
  pool = new Pool({
    connectionString: env.databaseUrl,
    ssl: env.nodeEnv === 'production' ? { rejectUnauthorized: false } : false,
  });
} else if (env.nodeEnv === 'production') {
  throw new Error('FATAL: DATABASE_URL is required in production. In-memory fallback is disabled.');
}

export async function query(text, params = []) {
  if (!isDbConfigured()) {
    throw new Error('PostgreSQL DATABASE_URL is not configured.');
  }
  return pool.query(text, params);
}

export async function verifyDbConnection() {
  if (!isDbConfigured()) return { connected: false, pgvector: false };
  await pool.query('SELECT 1');
  const ext = await pool.query(
    "SELECT extversion FROM pg_extension WHERE extname = 'vector'"
  );
  return {
    connected: true,
    pgvector: ext.rows.length > 0,
    pgvectorVersion: ext.rows[0]?.extversion || null,
  };
}

export function isDbConfigured() {
  if (process.env.DISABLE_DB_FOR_TESTS === 'true') return false;
  return Boolean(pool);
}
