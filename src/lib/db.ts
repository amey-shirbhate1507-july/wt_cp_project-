import mysql, { Pool, Connection } from 'mysql2/promise';

export function getDbConfig() {
  return {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME || 'sanjivani_db',
  };
}

const globalForDb = globalThis as typeof globalThis & {
  __sanjivaniMysqlPool?: Pool;
};

function createPool(): Pool {
  const cfg = getDbConfig();
  return mysql.createPool({
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    database: cfg.database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 4000,
  });
}

const pool: Pool = globalForDb.__sanjivaniMysqlPool ?? createPool();
if (process.env.NODE_ENV !== 'production') {
  globalForDb.__sanjivaniMysqlPool = pool;
}

/**
 * Opens a temporary MySQL connection without selecting a database,
 * used to auto-create the target database on first setup.
 */
export async function createServerConnection(): Promise<Connection> {
  const cfg = getDbConfig();
  return mysql.createConnection({
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    connectTimeout: 4000,
  });
}

export default pool;
