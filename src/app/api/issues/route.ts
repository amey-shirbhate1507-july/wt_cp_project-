import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { mockIssues } from '@/app/data/mockIssues';

// GET: Fetch all issues (for the Trending Issues section)
export async function GET() {
  try {
    const [rows]: any = await pool.query('SELECT * FROM issues ORDER BY created_at DESC');
    return NextResponse.json(rows && rows.length > 0 ? rows : mockIssues);
  } catch (error: any) {
    console.error('Database issues fallback:', error?.message || error);
    return NextResponse.json(mockIssues);
  }
}

// POST: Add a new issue (when user clicks "Raise Issue" and submits)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, category, author } = body;

    // Validate input
    if (!title || !description || !category || !author) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Insert into database
    const [result]: any = await pool.query(
      `INSERT INTO issues (title, description, category, author, status, upvotes, comments) 
       VALUES (?, ?, ?, ?, 'Submitted', 0, 0)`,
      [title, description, category, author]
    );

    return NextResponse.json({ 
      success: true, 
      message: 'Issue raised successfully!',
      id: result.insertId
    }, { status: 201 });

  } catch (error: any) {
    console.error('Failed to create issue:', error);
    return NextResponse.json({ error: 'Failed to create issue' }, { status: 500 });
  }
}
