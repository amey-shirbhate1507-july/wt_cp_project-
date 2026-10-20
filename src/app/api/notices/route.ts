import { NextResponse } from 'next/server';
import pool from '@/lib/db';

const defaultNotices = [
  { id: 1, title: 'Annual Community Cleanliness Drive starting this Sunday', date_label: '2026-10-15' },
  { id: 2, title: 'Free Medical & Health Checkup Camp at District Hospital', date_label: '2026-10-18' },
  { id: 3, title: 'Legal Literacy Workshop for Women & Farmers', date_label: '2026-10-22' },
  { id: 4, title: 'Solar Energy Adoption Campaign in Rural Areas', date_label: '2026-10-25' },
];

const inMemoryNotices: any[] = [...defaultNotices];

export async function GET() {
  try {
    const [rows]: any = await pool.query('SELECT * FROM notices ORDER BY created_at DESC');
    return NextResponse.json(rows && rows.length > 0 ? rows : inMemoryNotices);
  } catch {
    // Graceful fallback to in-memory notices if MySQL is offline
    return NextResponse.json(inMemoryNotices);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, date_label, adminPassword } = body;

    // Simple hardcoded admin check for demo purposes
    if (adminPassword !== 'admin123') {
      return NextResponse.json({ error: 'Unauthorized. Invalid admin password.' }, { status: 401 });
    }

    if (!title || !date_label) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    try {
      const [result]: any = await pool.query(
        `INSERT INTO notices (title, date_label) VALUES (?, ?)`,
        [title, date_label]
      );

      return NextResponse.json({ 
        success: true, 
        message: 'Notice added successfully!',
        id: result.insertId
      }, { status: 201 });
    } catch {
      // In-memory fallback if MySQL is not available
      const newNotice = {
        id: inMemoryNotices.length + 1,
        title,
        date_label,
        created_at: new Date().toISOString(),
      };
      inMemoryNotices.unshift(newNotice);

      return NextResponse.json({ 
        success: true, 
        message: 'Notice added successfully!',
        id: newNotice.id
      }, { status: 201 });
    }

  } catch (error: any) {
    console.error('Failed to create notice:', error);
    return NextResponse.json({ error: 'Failed to create notice' }, { status: 500 });
  }
}
