import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numericId = parseInt(id, 10);
    if (!Number.isFinite(numericId) || numericId <= 0) {
      return NextResponse.json({ success: false, message: 'Invalid issue ID' }, { status: 400 });
    }

    await ensureSchema();
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE issues SET upvotes = upvotes + 1 WHERE id = ?`,
      [numericId]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ success: false, message: 'Issue not found' }, { status: 404 });
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT upvotes FROM issues WHERE id = ? LIMIT 1`,
      [numericId]
    );

    return NextResponse.json({
      success: true,
      id: numericId,
      upvotes: rows[0]?.upvotes ?? 0,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: 'Failed to upvote issue', error: msg },
      { status: 500 }
    );
  }
}
