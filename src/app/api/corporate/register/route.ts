import { NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';
import { hashPassword } from '@/lib/password';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      companyName,
      companyLocation,
      companyAdminName,
      companyAdminMobileNumber,
      companyAdminEmailAddress,
      password,
      role,
    } = body;

    if (
      !companyName ||
      !companyLocation ||
      !companyAdminName ||
      !companyAdminMobileNumber ||
      !companyAdminEmailAddress ||
      !password
    ) {
      return NextResponse.json(
        { success: false, message: 'All corporate registration fields are required' },
        { status: 400 }
      );
    }

    const cleanedMobile = String(companyAdminMobileNumber).replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit admin mobile number' },
        { status: 400 }
      );
    }

    await ensureSchema();

    const [existing] = await pool.query<RowDataPacket[]>(
      `SELECT id FROM corporates WHERE company_admin_mobile = ? LIMIT 1`,
      [cleanedMobile]
    );
    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, message: 'A corporate account with this mobile number already exists' },
        { status: 409 }
      );
    }

    const passwordHash = hashPassword(String(password));
    const resolvedRole = typeof role === 'string' && role.trim() ? role.trim() : 'ROLE_CORPORATE';

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO corporates (
        company_name,
        company_location,
        company_admin_name,
        company_admin_mobile,
        company_admin_email,
        password_hash,
        role
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        String(companyName).trim(),
        String(companyLocation).trim(),
        String(companyAdminName).trim(),
        cleanedMobile,
        String(companyAdminEmailAddress).trim(),
        passwordHash,
        resolvedRole,
      ]
    );

    return NextResponse.json(
      {
        id: result.insertId,
        companyName: String(companyName).trim(),
        companyLocation: String(companyLocation).trim(),
        companyAdminName: String(companyAdminName).trim(),
        companyAdminMobileNumber: cleanedMobile,
        companyAdminEmailAddress: String(companyAdminEmailAddress).trim(),
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Corporate registration error:', msg);
    return NextResponse.json(
      { success: false, message: 'Failed to register corporate account' },
      { status: 500 }
    );
  }
}
