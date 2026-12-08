import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';

export async function GET(request: Request) {
  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const campaignId = searchParams.get('campaignId');

    if (campaignId) {
      const [rows] = await pool.query<RowDataPacket[]>(
        `SELECT * FROM donations WHERE campaign_id = ? ORDER BY created_at DESC LIMIT 50`,
        [campaignId]
      );
      return NextResponse.json({ success: true, donations: rows });
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM donations ORDER BY created_at DESC LIMIT 100`
    );
    return NextResponse.json({ success: true, donations: rows });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: 'Failed to load donations', error: msg },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { campaignId, donorName, donorPhone, amount, frequency } = body;

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return NextResponse.json(
        { success: false, message: 'A valid positive donation amount is required' },
        { status: 400 }
      );
    }

    const resolvedCampaignId = String(campaignId || 'general-donation').trim();
    const resolvedDonorName =
      typeof donorName === 'string' && donorName.trim()
        ? donorName.trim()
        : 'Anonymous Supporter';
    const resolvedDonorPhone = donorPhone
      ? String(donorPhone).replace(/\D/g, '').slice(-10)
      : null;
    const resolvedFrequency = frequency === 'monthly' ? 'monthly' : 'once';

    await ensureSchema();

    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [result] = await conn.query<ResultSetHeader>(
        `INSERT INTO donations (campaign_id, donor_name, donor_phone, amount, frequency, payment_status)
         VALUES (?, ?, ?, ?, ?, 'Recorded')`,
        [
          resolvedCampaignId,
          resolvedDonorName,
          resolvedDonorPhone,
          Math.round(numericAmount),
          resolvedFrequency,
        ]
      );

      await conn.query(
        `UPDATE campaigns
         SET raised_amount = raised_amount + ?, supporters_count = supporters_count + 1
         WHERE id = ?`,
        [Math.round(numericAmount), resolvedCampaignId]
      );

      await conn.commit();

      return NextResponse.json(
        {
          success: true,
          id: result.insertId,
          message: 'Donation recorded successfully!',
        },
        { status: 201 }
      );
    } catch (txErr) {
      await conn.rollback();
      throw txErr;
    } finally {
      conn.release();
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Donation API error:', msg);
    return NextResponse.json(
      { success: false, message: 'Failed to record donation', error: msg },
      { status: 500 }
    );
  }
}
