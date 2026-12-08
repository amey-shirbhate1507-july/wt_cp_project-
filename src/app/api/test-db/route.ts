import { NextResponse } from 'next/server';
import pool, { getDbConfig } from '@/lib/db';

export async function GET() {
  const cfg = getDbConfig();
  try {
    const connection = await pool.getConnection();
    try {
      await connection.query('SELECT 1');
    } finally {
      connection.release();
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully connected to MySQL database!',
      config: {
        host: cfg.host,
        port: cfg.port,
        user: cfg.user,
        database: cfg.database,
      },
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Database connection error:', msg);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to connect to the database.',
        error: msg,
        config: {
          host: cfg.host,
          port: cfg.port,
          user: cfg.user,
          database: cfg.database,
        },
        troubleshooting:
          'Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, and DB_NAME in .env.local and run GET /api/setup-db once MySQL is accessible.',
      },
      { status: 500 }
    );
  }
}
