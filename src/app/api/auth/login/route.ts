import { NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';
import { verifyPassword } from '@/lib/password';
import { recordUserLogin } from '@/lib/loginLogger';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { mobileNumber, password } = body;

    if (!mobileNumber || !password) {
      return NextResponse.json(
        { success: false, message: 'Mobile number and password are required' },
        { status: 400 }
      );
    }

    let cleaned = String(mobileNumber).replace(/\D/g, '');
    if (cleaned.length === 12 && cleaned.startsWith('91')) cleaned = cleaned.slice(2);
    else if (cleaned.length === 11 && cleaned.startsWith('0')) cleaned = cleaned.slice(1);

    await ensureSchema();

    // Check users, corporates, and vendors tables
    const [userRows] = await pool.query<RowDataPacket[]>(
      `SELECT full_name AS name, mobile_number AS mobile, password_hash, role FROM users WHERE mobile_number = ? LIMIT 1`,
      [cleaned]
    );
    const [corpRows] = await pool.query<RowDataPacket[]>(
      `SELECT company_admin_name AS name, company_admin_mobile AS mobile, password_hash, role FROM corporates WHERE company_admin_mobile = ? LIMIT 1`,
      [cleaned]
    );
    const [vendorRows] = await pool.query<RowDataPacket[]>(
      `SELECT name, mobile_number AS mobile, password_hash, role FROM vendors WHERE mobile_number = ? LIMIT 1`,
      [cleaned]
    );

    const account = userRows[0] || corpRows[0] || vendorRows[0];
    if (!account || !account.password_hash) {
      return NextResponse.json(
        { success: false, message: 'Invalid mobile number or password' },
        { status: 401 }
      );
    }

    const ok = verifyPassword(String(password), String(account.password_hash));
    if (!ok) {
      return NextResponse.json(
        { success: false, message: 'Invalid mobile number or password' },
        { status: 401 }
      );
    }

    const userName = String(account.name || `User ${cleaned.slice(-4)}`);
    const role = String(account.role || 'ROLE_USER');

    await recordUserLogin({
      name: userName,
      mobileNumber: cleaned,
      loginMethod: 'password',
    });

    return NextResponse.json({
      token: `jwt-sanjivani-${Date.now()}-${cleaned}`,
      roles: [role],
      user: {
        name: userName,
        mobileNumber: cleaned,
      },
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Password login error:', msg);
    return NextResponse.json(
      { success: false, message: 'Database unavailable or login error' },
      { status: 500 }
    );
  }
}
