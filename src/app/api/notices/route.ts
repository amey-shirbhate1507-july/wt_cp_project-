import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';

const defaultNotices = [
  { id: 1, title: 'Annual Community Cleanliness Drive starting this Sunday', date_label: '2026-10-15' },
  { id: 2, title: 'Free Medical & Health Checkup Camp at District Hospital', date_label: '2026-10-18' },
  { id: 3, title: 'Legal Literacy Workshop for Women & Farmers', date_label: '2026-10-22' },
  { id: 4, title: 'Solar Energy Adoption Campaign in Rural Areas', date_label: '2026-10-25' },
];

const inMemoryNotices: Record<string, unknown>[] = [...defaultNotices];

export async function GET() {
  try {
    await ensureSchema();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM notices WHERE is_active = 1 ORDER BY created_at DESC'
    );
    return NextResponse.json(rows.length > 0 ? rows : inMemoryNotices);
  } catch {
    return NextResponse.json(inMemoryNotices);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, date_label, adminPassword } = body;

    const expectedSecret = process.env.ADMIN_SECRET || 'admin123';
    if (adminPassword !== expectedSecret) {
      return NextResponse.json({ error: 'Unauthorized. Invalid admin password.' }, { status: 401 });
    }

    if (!title || !date_label) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    try {
      await ensureSchema();
      const [result] = await pool.query<ResultSetHeader>(
        `INSERT INTO notices (title, date_label) VALUES (?, ?)`,
        [String(title).trim(), String(date_label).trim()]
      );

      return NextResponse.json(
        {
          success: true,
          message: 'Notice added successfully!',
          id: result.insertId,
        },
        { status: 201 }
      );
    } catch {
      const newNotice = {
        id: inMemoryNotices.length + 1,
        title,
        date_label,
        created_at: new Date().toISOString(),
      };
      inMemoryNotices.unshift(newNotice);

      return NextResponse.json(
        {
          success: true,
          message: 'Notice added successfully!',
          id: newNotice.id,
        },
        { status: 201 }
      );
    }
  } catch (error: unknown) {
    console.error('Failed to create notice:', error);
    return NextResponse.json({ error: 'Failed to create notice' }, { status: 500 });
  }
}
