import fs from 'node:fs';
import path from 'node:path';
import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from 'pg';

declare global {
  // eslint-disable-next-line no-var
  var __pgcityPgPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __pgcityEnvLoaded: boolean | undefined;
}

function loadNearestEnv(): void {
  if (globalThis.__pgcityEnvLoaded) return;
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    const candidate = path.join(dir, '.env');
    if (fs.existsSync(candidate)) {
      const lines = fs.readFileSync(candidate, 'utf8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq = trimmed.indexOf('=');
        if (eq === -1) continue;
        const key = trimmed.slice(0, eq).trim();
        const val = trimmed.slice(eq + 1).trim();
        if (!process.env[key]) process.env[key] = val;
      }
      break;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  globalThis.__pgcityEnvLoaded = true;
}

export function getPool(): Pool {
  if (globalThis.__pgcityPgPool) {
    return globalThis.__pgcityPgPool;
  }

  loadNearestEnv();

  const pool = new Pool(
    process.env.PGCITY_DATABASE_URL && !process.env.PGCITY_PG_DATABASE
      ? {
          connectionString: process.env.PGCITY_DATABASE_URL,
          max: 12,
          idleTimeoutMillis: 30_000,
        }
      : {
          host: process.env.PGCITY_PG_HOST || '127.0.0.1',
          port: Number(process.env.PGCITY_PG_PORT || 5432),
          database: process.env.PGCITY_PG_DATABASE || 'pgcity_db',
          user: process.env.PGCITY_PG_USER || 'postgres',
          password: process.env.PGCITY_PG_PASSWORD || 'Rut@152003',
          max: 12,
          idleTimeoutMillis: 30_000,
        }
  );

  globalThis.__pgcityPgPool = pool;
  return pool;
}

export async function queryPg<T extends QueryResultRow = QueryResultRow>(
  sql: string,
  params: unknown[] = []
): Promise<QueryResult<T>> {
  const pool = getPool();
  return pool.query<T>(sql, params);
}

export async function withPgTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
