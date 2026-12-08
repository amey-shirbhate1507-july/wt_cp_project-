import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';

export async function GET(request: Request) {
  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const campaignId = searchParams.get('campaignId') || 'general';

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, campaign_id, author_name, comment_text, created_at
       FROM campaign_comments
       WHERE campaign_id = ?
       ORDER BY created_at DESC
       LIMIT 50`,
      [campaignId]
    );
    return NextResponse.json({ success: true, comments: rows });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: 'Failed to load comments', error: msg },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { campaignId, authorName, commentText } = body;

    if (!commentText || !String(commentText).trim()) {
      return NextResponse.json(
        { success: false, message: 'Comment text is required' },
        { status: 400 }
      );
    }

    await ensureSchema();

    const resolvedCampaignId = String(campaignId || 'general').trim();
    const resolvedAuthor =
      typeof authorName === 'string' && authorName.trim() ? authorName.trim() : 'Supporter';

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO campaign_comments (campaign_id, author_name, comment_text)
       VALUES (?, ?, ?)`,
      [resolvedCampaignId, resolvedAuthor, String(commentText).trim()]
    );

    return NextResponse.json(
      {
        success: true,
        id: result.insertId,
        comment: {
          id: result.insertId,
          campaign_id: resolvedCampaignId,
          author_name: resolvedAuthor,
          comment_text: String(commentText).trim(),
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Comments API error:', msg);
    return NextResponse.json(
      { success: false, message: 'Failed to post comment', error: msg },
      { status: 500 }
    );
  }
}
