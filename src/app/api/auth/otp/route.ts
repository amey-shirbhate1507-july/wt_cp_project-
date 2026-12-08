import crypto from 'crypto';
import { NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';
import { recordUserLogin } from '@/lib/loginLogger';

interface OtpRecord {
  otp: string;
  expiresAt: number;
  attempts: number;
  lastSentAt: number;
}

interface SmsDispatchResult {
  sent: boolean;
  provider?: string;
  error?: string;
}

// In-memory mirror used when MySQL is unavailable
const globalForOtp = globalThis as typeof globalThis & {
  __sanjivaniOtpStore?: Map<string, OtpRecord>;
};
const otpStore = globalForOtp.__sanjivaniOtpStore ?? new Map<string, OtpRecord>();
globalForOtp.__sanjivaniOtpStore = otpStore;

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

async function getOtpRecord(mobile: string): Promise<OtpRecord | null> {
  try {
    await ensureSchema();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT otp_code, expires_at, attempts, last_sent_at
       FROM otp_verifications
       WHERE mobile_number = ?
       LIMIT 1`,
      [mobile]
    );
    if (rows.length > 0) {
      return {
        otp: String(rows[0].otp_code),
        expiresAt: Number(rows[0].expires_at),
        attempts: Number(rows[0].attempts),
        lastSentAt: Number(rows[0].last_sent_at),
      };
    }
    return null;
  } catch {
    return otpStore.get(mobile) ?? null;
  }
}

async function saveOtpRecord(mobile: string, record: OtpRecord): Promise<void> {
  otpStore.set(mobile, record);
  try {
    await ensureSchema();
    await pool.query(
      `INSERT INTO otp_verifications (mobile_number, otp_code, expires_at, attempts, last_sent_at)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         otp_code = VALUES(otp_code),
         expires_at = VALUES(expires_at),
         attempts = VALUES(attempts),
         last_sent_at = VALUES(last_sent_at)`,
      [mobile, record.otp, record.expiresAt, record.attempts, record.lastSentAt]
    );
  } catch {
    // Memory fallback already saved
  }
}

async function incrementOtpAttempts(mobile: string, nextAttempts: number): Promise<void> {
  const mem = otpStore.get(mobile);
  if (mem) mem.attempts = nextAttempts;
  try {
    await ensureSchema();
    await pool.query(`UPDATE otp_verifications SET attempts = ? WHERE mobile_number = ?`, [
      nextAttempts,
      mobile,
    ]);
  } catch {
    // Memory fallback already updated
  }
}

async function deleteOtpRecord(mobile: string): Promise<void> {
  otpStore.delete(mobile);
  try {
    await ensureSchema();
    await pool.query(`DELETE FROM otp_verifications WHERE mobile_number = ?`, [mobile]);
  } catch {
    // Memory fallback already deleted
  }
}

async function upsertUserAccount(name: string, mobile: string): Promise<void> {
  try {
    await ensureSchema();
    await pool.query(
      `INSERT INTO users (full_name, mobile_number, role)
       VALUES (?, ?, 'ROLE_USER')
       ON DUPLICATE KEY UPDATE full_name = VALUES(full_name)`,
      [name, mobile]
    );
  } catch {
    // Non-fatal if MySQL is offline
  }
}

// Dispatch real SMS via configured SMS provider (Fast2SMS, MSG91, or Twilio)
async function sendSmsToPhone(mobileNumber: string, otp: string): Promise<SmsDispatchResult> {
  const errors: string[] = [];

  const fast2SmsKey = process.env.FAST2SMS_API_KEY?.trim();
  if (fast2SmsKey) {
    const fast2SmsRoute = (process.env.FAST2SMS_ROUTE?.trim() || 'q').toLowerCase();
    try {
      const payload =
        fast2SmsRoute === 'otp'
          ? {
              route: 'otp',
              variables_values: otp,
              numbers: mobileNumber,
            }
          : {
              route: 'q',
              message: `Your Sanjivani verification OTP is ${otp}. Valid for 5 minutes.`,
              language: 'english',
              numbers: mobileNumber,
            };

      const response = await fetch('https://www.fast2sms.com/dev/bulkV2', {
        method: 'POST',
        headers: {
          authorization: fast2SmsKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok && data?.return) {
        return { sent: true, provider: 'Fast2SMS' };
      }
      const msg = Array.isArray(data?.message)
        ? data.message.join(', ')
        : data?.message || `HTTP ${response.status}`;
      errors.push(`Fast2SMS: ${msg}`);
    } catch (err: unknown) {
      errors.push(`Fast2SMS: ${getErrorMessage(err)}`);
    }
  }

  const msg91Key = process.env.MSG91_AUTH_KEY?.trim();
  const msg91TemplateId = process.env.MSG91_TEMPLATE_ID?.trim();
  if (msg91Key && msg91TemplateId) {
    try {
      const response = await fetch('https://control.msg91.com/api/v5/flow/', {
        method: 'POST',
        headers: {
          authkey: msg91Key,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          template_id: msg91TemplateId,
          short_url: '0',
          recipients: [{ mobiles: `91${mobileNumber}`, otp }],
        }),
      });
      const data = await response.json();
      if (response.ok && data?.type === 'success') {
        return { sent: true, provider: 'MSG91' };
      }
      errors.push(`MSG91: ${data?.message || `HTTP ${response.status}`}`);
    } catch (err: unknown) {
      errors.push(`MSG91: ${getErrorMessage(err)}`);
    }
  }

  const twilioSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const twilioAuth = process.env.TWILIO_AUTH_TOKEN?.trim();
  const twilioFrom = process.env.TWILIO_PHONE_NUMBER?.trim();
  if (twilioSid && twilioAuth && twilioFrom) {
    try {
      const authHeader = Buffer.from(`${twilioSid}:${twilioAuth}`).toString('base64');
      const bodyParams = new URLSearchParams();
      bodyParams.append('To', `+91${mobileNumber}`);
      bodyParams.append('From', twilioFrom);
      bodyParams.append('Body', `Your Sanjivani verification OTP is ${otp}. Valid for 5 minutes.`);

      const response = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${authHeader}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: bodyParams.toString(),
        }
      );
      if (response.ok) {
        return { sent: true, provider: 'Twilio' };
      }
      const data = await response.json().catch(() => null);
      errors.push(`Twilio: ${data?.message || `HTTP ${response.status}`}`);
    } catch (err: unknown) {
      errors.push(`Twilio: ${getErrorMessage(err)}`);
    }
  }

  return {
    sent: false,
    error: errors.length > 0 ? errors.join(' | ') : undefined,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, mobileNumber, otp, name } = body;

    if (!mobileNumber) {
      return NextResponse.json(
        { success: false, message: 'Mobile number is required' },
        { status: 400 }
      );
    }

    let cleaned = String(mobileNumber).replace(/\D/g, '');
    if (cleaned.length === 12 && cleaned.startsWith('91')) {
      cleaned = cleaned.slice(2);
    } else if (cleaned.length === 11 && cleaned.startsWith('0')) {
      cleaned = cleaned.slice(1);
    }

    const isValidIndianMobile = /^[6-9]\d{9}$/.test(cleaned);
    if (!isValidIndianMobile) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9',
        },
        { status: 400 }
      );
    }

    if (action === 'send') {
      const existing = await getOtpRecord(cleaned);

      if (existing && Date.now() - existing.lastSentAt < 30 * 1000) {
        const remainingSec = Math.ceil((30 * 1000 - (Date.now() - existing.lastSentAt)) / 1000);
        return NextResponse.json(
          {
            success: false,
            message: `Please wait ${remainingSec} seconds before requesting a new OTP`,
          },
          { status: 429 }
        );
      }

      const randomSixDigit = crypto.randomInt(100000, 1000000).toString();
      const expiresAt = Date.now() + 5 * 60 * 1000;

      await saveOtpRecord(cleaned, {
        otp: randomSixDigit,
        expiresAt,
        attempts: 0,
        lastSentAt: Date.now(),
      });

      const smsResult = await sendSmsToPhone(cleaned, randomSixDigit);

      return NextResponse.json({
        success: true,
        deliveryMode: smsResult.sent ? 'sms' : 'dev-fallback',
        provider: smsResult.provider,
        gatewayError: smsResult.error,
        message: smsResult.sent
          ? `OTP SMS sent to +91 ${cleaned} via ${smsResult.provider}`
          : `Test OTP generated for +91 ${cleaned} (no SMS gateway active)`,
        devOtp: !smsResult.sent ? randomSixDigit : undefined,
        expiresInSeconds: 300,
      });
    }

    if (action === 'verify') {
      const cleanedOtp = String(otp || '').trim();

      if (!cleanedOtp || cleanedOtp.length !== 6 || !/^\d{6}$/.test(cleanedOtp)) {
        return NextResponse.json(
          { success: false, message: 'Please enter a valid 6-digit OTP' },
          { status: 400 }
        );
      }

      const record = await getOtpRecord(cleaned);

      if (!record) {
        return NextResponse.json(
          {
            success: false,
            message: 'No active OTP found for this number. Please click "Generate OTP" first.',
          },
          { status: 400 }
        );
      }

      if (Date.now() > record.expiresAt) {
        await deleteOtpRecord(cleaned);
        return NextResponse.json(
          {
            success: false,
            message: 'The OTP has expired. Please request a new one.',
          },
          { status: 400 }
        );
      }

      if (record.attempts >= 5) {
        await deleteOtpRecord(cleaned);
        return NextResponse.json(
          {
            success: false,
            message: 'Too many incorrect attempts. Please request a new OTP.',
          },
          { status: 429 }
        );
      }

      if (record.otp !== cleanedOtp) {
        const nextAttempts = record.attempts + 1;
        await incrementOtpAttempts(cleaned, nextAttempts);
        const attemptsLeft = 5 - nextAttempts;
        return NextResponse.json(
          {
            success: false,
            message: `Incorrect OTP. ${attemptsLeft} attempt${attemptsLeft === 1 ? '' : 's'} remaining.`,
          },
          { status: 400 }
        );
      }

      await deleteOtpRecord(cleaned);

      const userName =
        typeof name === 'string' && name.trim() ? name.trim() : `User ${cleaned.slice(-4)}`;

      await upsertUserAccount(userName, cleaned);

      const loginRecord = await recordUserLogin({
        name: userName,
        mobileNumber: cleaned,
        loginMethod: 'otp',
      });

      return NextResponse.json({
        success: true,
        message: 'Phone number verified successfully!',
        token: `jwt-sanjivani-${Date.now()}-${cleaned}`,
        loginRecord,
        user: {
          name: userName,
          mobileNumber: cleaned,
          role: 'ROLE_USER',
        },
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid action specified' },
      { status: 400 }
    );
  } catch (error: unknown) {
    console.error('OTP API error:', getErrorMessage(error));
    return NextResponse.json(
      { success: false, message: 'Internal server error processing OTP' },
      { status: 500 }
    );
  }
}
