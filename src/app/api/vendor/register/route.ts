import { NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';
import { hashPassword } from '@/lib/password';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, location, mobileNumber, emailAddress, password } = body;

    if (!name || !location || !mobileNumber || !emailAddress || !password) {
      return NextResponse.json(
        { success: false, message: 'All vendor registration fields are required' },
        { status: 400 }
      );
    }

    const cleanedMobile = String(mobileNumber).replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit mobile number' },
        { status: 400 }
      );
    }

    await ensureSchema();

    const [existing] = await pool.query<RowDataPacket[]>(
      `SELECT id FROM vendors WHERE mobile_number = ? LIMIT 1`,
      [cleanedMobile]
    );
    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, message: 'A vendor with this mobile number is already registered' },
        { status: 409 }
      );
    }

    const passwordHash = hashPassword(String(password));

    await pool.query(
      `INSERT INTO vendors (name, location, mobile_number, email_address, password_hash, role)
       VALUES (?, ?, ?, ?, ?, 'ROLE_VENDOR')`,
      [
        String(name).trim(),
        String(location).trim(),
        cleanedMobile,
        String(emailAddress).trim(),
        passwordHash,
      ]
    );

    return NextResponse.json('Vendor registered successfully!', { status: 201 });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Vendor registration error:', msg);
    return NextResponse.json(
      { success: false, message: 'Failed to register vendor' },
      { status: 500 }
    );
  }
}
