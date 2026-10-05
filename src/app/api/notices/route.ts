import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM notices ORDER BY created_at DESC');
    return NextResponse.json(rows);
  } catch (error: any) {
    console.error('Failed to fetch notices:', error);
    return NextResponse.json({ error: 'Failed to fetch notices' }, { status: 500 });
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

    const [result]: any = await pool.query(
      `INSERT INTO notices (title, date_label) VALUES (?, ?)`,
      [title, date_label]
    );

    return NextResponse.json({ 
      success: true, 
      message: 'Notice added successfully!',
      id: result.insertId
    }, { status: 201 });

  } catch (error: any) {
    console.error('Failed to create notice:', error);
    return NextResponse.json({ error: 'Failed to create notice' }, { status: 500 });
  }
}
