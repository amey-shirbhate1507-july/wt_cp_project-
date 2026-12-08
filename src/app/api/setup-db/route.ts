import { NextResponse } from 'next/server';
import { ensureSchema } from '@/lib/schema';
import pool from '@/lib/db';
import type { RowDataPacket } from 'mysql2/promise';

export async function GET() {
  try {
    await ensureSchema(true);
    const [tables] = await pool.query<RowDataPacket[]>('SHOW TABLES');
    return NextResponse.json({
      success: true,
      message: 'MySQL database & all 12 tables initialized and seeded successfully!',
      tables: tables.map((row) => Object.values(row)[0]),
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Database setup error:', msg);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to setup MySQL database.',
        error: msg,
        troubleshooting:
          'Verify DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, and DB_NAME in .env.local and ensure MySQL server is running.',
      },
      { status: 500 }
    );
  }
}
