import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';

export async function GET(request: Request) {
  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const mobile = searchParams.get('mobile');

    if (mobile) {
      const cleaned = mobile.replace(/\D/g, '').slice(-10);
      const [rows] = await pool.query<RowDataPacket[]>(
        `SELECT * FROM helpdesk_requests WHERE mobile_number = ? ORDER BY created_at DESC`,
        [cleaned]
      );
      return NextResponse.json({ success: true, requests: rows });
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM helpdesk_requests ORDER BY created_at DESC LIMIT 100`
    );
    return NextResponse.json({ success: true, requests: rows });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: 'Failed to load helpdesk requests', error: msg },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, mobileNumber, problem, stateName } = body;

    if (!name || !mobileNumber || !problem) {
      return NextResponse.json(
        { success: false, message: 'Name, mobile number, and problem description are required' },
        { status: 400 }
      );
    }

    const cleanedMobile = String(mobileNumber).replace(/\D/g, '').slice(-10);
    if (!cleanedMobile) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid mobile number' },
        { status: 400 }
      );
    }

    await ensureSchema();

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO helpdesk_requests (name, mobile_number, problem_description, state_name, status)
       VALUES (?, ?, ?, ?, 'Open')`,
      [
        String(name).trim(),
        cleanedMobile,
        String(problem).trim(),
        stateName ? String(stateName).trim() : null,
      ]
    );

    return NextResponse.json(
      {
        success: true,
        id: result.insertId,
        message: 'Party Help Desk request saved successfully!',
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Helpdesk API error:', msg);
    return NextResponse.json(
      { success: false, message: 'Failed to save helpdesk request', error: msg },
      { status: 500 }
    );
  }
}
