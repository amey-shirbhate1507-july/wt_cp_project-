import crypto from 'crypto';
import { NextResponse } from 'next/server';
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

// Persist OTP storage across Next.js dev HMR reloads via globalThis
const globalForOtp = globalThis as typeof globalThis & {
  __sanjivaniOtpStore?: Map<string, OtpRecord>;
};
const otpStore = globalForOtp.__sanjivaniOtpStore ?? new Map<string, OtpRecord>();
globalForOtp.__sanjivaniOtpStore = otpStore;

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

// Dispatch real SMS via configured SMS provider (Fast2SMS, MSG91, or Twilio)
async function sendSmsToPhone(mobileNumber: string, otp: string): Promise<SmsDispatchResult> {
  const errors: string[] = [];

  // Option 1: Fast2SMS (Indian SMS Gateway - Quick SMS 'q' or OTP 'otp' route)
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
        console.log(`[Fast2SMS] Successfully sent OTP SMS to +91 ${mobileNumber} (route=${fast2SmsRoute})`);
        return { sent: true, provider: 'Fast2SMS' };
      }
      const msg = Array.isArray(data?.message) ? data.message.join(', ') : data?.message || `HTTP ${response.status}`;
      console.warn('[Fast2SMS] Gateway rejected request:', msg);
      errors.push(`Fast2SMS: ${msg}`);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      console.error('[Fast2SMS] Failed to send SMS:', msg);
      errors.push(`Fast2SMS: ${msg}`);
    }
  }

  // Option 2: MSG91 Flow / OTP API (Indian SMS Gateway)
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
          recipients: [
            {
              mobiles: `91${mobileNumber}`,
              otp,
            },
          ],
        }),
      });
      const data = await response.json();
      if (response.ok && data?.type === 'success') {
        console.log(`[MSG91] Successfully sent OTP SMS to +91 ${mobileNumber}`);
        return { sent: true, provider: 'MSG91' };
      }
      const msg = data?.message || `HTTP ${response.status}`;
      console.warn('[MSG91] Gateway rejected request:', msg);
      errors.push(`MSG91: ${msg}`);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      console.error('[MSG91] Failed to send SMS:', msg);
      errors.push(`MSG91: ${msg}`);
    }
  }

  // Option 3: Twilio SMS (Global SMS Gateway)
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
        console.log(`[Twilio] Successfully sent OTP SMS to +91 ${mobileNumber}`);
        return { sent: true, provider: 'Twilio' };
      }
      const data = await response.json().catch(() => null);
      const msg = data?.message || `HTTP ${response.status}`;
      console.warn('[Twilio] Gateway rejected request:', msg);
      errors.push(`Twilio: ${msg}`);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      console.error('[Twilio] Failed to send SMS:', msg);
      errors.push(`Twilio: ${msg}`);
    }
  }

  // No external SMS gateway key configured or gateway call failed -> development fallback
  console.log(`\n======================================================`);
  console.log(`[OTP DISPATCH - TEST FALLBACK] Phone: +91 ${mobileNumber}`);
  console.log(`Verification Code: ${otp} (valid for 5 minutes)`);
  if (errors.length > 0) {
    console.log(`Gateway error(s): ${errors.join(' | ')}`);
  } else {
    console.log(`To deliver real SMS to handsets, add FAST2SMS_API_KEY, MSG91_AUTH_KEY, or TWILIO_* in .env.local`);
  }
  console.log(`======================================================\n`);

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

    // Normalize digits (strip +91 or leading 0 if pasted)
    let cleaned = String(mobileNumber).replace(/\D/g, '');
    if (cleaned.length === 12 && cleaned.startsWith('91')) {
      cleaned = cleaned.slice(2);
    } else if (cleaned.length === 11 && cleaned.startsWith('0')) {
      cleaned = cleaned.slice(1);
    }

    // Strict validation for Indian 10-digit mobile number starting with 6, 7, 8, or 9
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

    // ACTION: Send OTP
    if (action === 'send') {
      const existing = otpStore.get(cleaned);

      // Cooldown check: prevent spamming resend within 30 seconds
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

      // Cryptographically secure 6-digit OTP
      const randomSixDigit = crypto.randomInt(100000, 1000000).toString();
      const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes expiration

      otpStore.set(cleaned, {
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
        // Exposed only when real SMS gateway is not active so local testing works without blocking
        devOtp: !smsResult.sent ? randomSixDigit : undefined,
        expiresInSeconds: 300,
      });
    }

    // ACTION: Verify OTP
    if (action === 'verify') {
      const cleanedOtp = String(otp || '').trim();

      if (!cleanedOtp || cleanedOtp.length !== 6 || !/^\d{6}$/.test(cleanedOtp)) {
        return NextResponse.json(
          { success: false, message: 'Please enter a valid 6-digit OTP' },
          { status: 400 }
        );
      }

      const record = otpStore.get(cleaned);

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
        otpStore.delete(cleaned);
        return NextResponse.json(
          {
            success: false,
            message: 'The OTP has expired. Please request a new one.',
          },
          { status: 400 }
        );
      }

      if (record.attempts >= 5) {
        otpStore.delete(cleaned);
        return NextResponse.json(
          {
            success: false,
            message: 'Too many incorrect attempts. Please request a new OTP.',
          },
          { status: 429 }
        );
      }

      if (record.otp !== cleanedOtp) {
        record.attempts += 1;
        const attemptsLeft = 5 - record.attempts;
        return NextResponse.json(
          {
            success: false,
            message: `Incorrect OTP. ${attemptsLeft} attempt${attemptsLeft === 1 ? '' : 's'} remaining.`,
          },
          { status: 400 }
        );
      }

      // Successful verification: delete OTP to prevent replay attacks
      otpStore.delete(cleaned);

      const userName = typeof name === 'string' && name.trim() ? name.trim() : `User ${cleaned.slice(-4)}`;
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
