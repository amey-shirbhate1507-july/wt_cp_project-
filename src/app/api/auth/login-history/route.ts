import { NextResponse } from 'next/server';
import { readLoginHistoryFile, recordUserLogin } from '@/lib/loginLogger';

export async function GET() {
  const logs = await readLoginHistoryFile();
  return NextResponse.json({ success: true, count: logs.length, logs });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, mobileNumber, loginMethod } = body;

    if (!mobileNumber) {
      return NextResponse.json(
        { success: false, message: 'Mobile number is required' },
        { status: 400 }
      );
    }

    const entry = await recordUserLogin({
      name: typeof name === 'string' && name.trim() ? name.trim() : 'User',
      mobileNumber: String(mobileNumber),
      loginMethod: loginMethod === 'password' ? 'password' : 'otp',
    });

    return NextResponse.json({ success: true, entry });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to log login';
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
