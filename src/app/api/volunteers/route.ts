import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';

export async function GET() {
  try {
    await ensureSchema();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM volunteers ORDER BY created_at DESC LIMIT 100`
    );
    return NextResponse.json({ success: true, volunteers: rows });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: 'Failed to load volunteers', error: msg },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, interest } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and phone are required' },
        { status: 400 }
      );
    }

    await ensureSchema();

    const cleanedPhone = String(phone).replace(/\D/g, '').slice(-10);

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO volunteers (name, email, phone, interest)
       VALUES (?, ?, ?, ?)`,
      [
        String(name).trim(),
        String(email).trim(),
        cleanedPhone,
        interest ? String(interest).trim() : null,
      ]
    );

    return NextResponse.json(
      {
        success: true,
        id: result.insertId,
        message: 'Volunteer signup saved successfully!',
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Volunteers API error:', msg);
    return NextResponse.json(
      { success: false, message: 'Failed to save volunteer signup', error: msg },
      { status: 500 }
    );
  }
}
