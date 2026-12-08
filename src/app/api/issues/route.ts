import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';
import { Issue, mockIssues } from '@/app/data/mockIssues';

const inMemoryIssues: Issue[] = [...mockIssues];

export async function GET() {
  try {
    await ensureSchema();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM issues ORDER BY created_at DESC'
    );
    return NextResponse.json(rows.length > 0 ? rows : inMemoryIssues);
  } catch {
    return NextResponse.json(inMemoryIssues);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, category, author } = body;

    if (!title || !description || !category || !author) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    try {
      await ensureSchema();
      const [result] = await pool.query<ResultSetHeader>(
        `INSERT INTO issues (title, description, category, author, status, upvotes, comments)
         VALUES (?, ?, ?, ?, 'Submitted', 0, 0)`,
        [String(title).trim(), String(description).trim(), String(category).trim(), String(author).trim()]
      );

      return NextResponse.json(
        {
          success: true,
          message: 'Issue raised successfully!',
          id: result.insertId,
        },
        { status: 201 }
      );
    } catch {
      const newIssue: Issue = {
        id: String(inMemoryIssues.length + 1),
        title: String(title).trim(),
        description: String(description).trim(),
        category: String(category).trim(),
        author: String(author).trim(),
        timeAgo: 'Just now',
        status: 'Submitted',
        upvotes: 0,
        comments: 0,
      };
      inMemoryIssues.unshift(newIssue);

      return NextResponse.json(
        {
          success: true,
          message: 'Issue raised successfully!',
          id: newIssue.id,
        },
        { status: 201 }
      );
    }
  } catch (error: unknown) {
    console.error('Failed to create issue:', error);
    return NextResponse.json({ error: 'Failed to create issue' }, { status: 500 });
  }
}
