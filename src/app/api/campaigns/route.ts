import { NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';
import { campaigns as fallbackCampaigns } from '@/app/data/campaigns';

export async function GET() {
  try {
    await ensureSchema();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM campaigns ORDER BY is_urgent DESC, created_at ASC`
    );
    return NextResponse.json({
      success: true,
      source: 'mysql',
      campaigns: rows.length > 0 ? rows : fallbackCampaigns,
    });
  } catch {
    return NextResponse.json({
      success: true,
      source: 'fallback',
      campaigns: fallbackCampaigns,
    });
  }
}
