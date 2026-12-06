import { promises as fs } from 'fs';
import path from 'path';
import pool from '@/lib/db';

export interface LoginLogEntry {
  id: string;
  name: string;
  mobileNumber: string;
  loginDate: string;
  loginTime: string;
  loginAtIso: string;
  loginMethod: 'otp' | 'password';
  dbSaved: boolean;
}

const LOG_DIR = path.join(process.cwd(), 'login-logs');
const LOG_FILE = path.join(LOG_DIR, 'login-history.json');

function formatDateTimeParts(date: Date): {
  loginDate: string;
  loginTime: string;
  sqlDateTime: string;
  loginAtIso: string;
} {
  // Format in India Standard Time (Asia/Kolkata) so date & time match local user clock
  const dateFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
  const timeFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const pad = (n: number) => String(n).padStart(2, '0');
  const istMs = date.getTime() + 5.5 * 60 * 60 * 1000;
  const ist = new Date(istMs);
  const sqlDateTime = `${ist.getUTCFullYear()}-${pad(ist.getUTCMonth() + 1)}-${pad(ist.getUTCDate())} ${pad(ist.getUTCHours())}:${pad(ist.getUTCMinutes())}:${pad(ist.getUTCSeconds())}`;

  return {
    loginDate: dateFormatter.format(date),
    loginTime: timeFormatter.format(date),
    sqlDateTime,
    loginAtIso: date.toISOString(),
  };
}

export async function readLoginHistoryFile(): Promise<LoginLogEntry[]> {
  try {
    const raw = await fs.readFile(LOG_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function recordUserLogin(params: {
  name: string;
  mobileNumber: string;
  loginMethod?: 'otp' | 'password';
}): Promise<LoginLogEntry> {
  const cleanName = params.name.trim() || 'User';
  const cleanPhone = String(params.mobileNumber || '').replace(/\D/g, '').slice(-10);
  const loginMethod = params.loginMethod || 'otp';
  const now = new Date();
  const { loginDate, loginTime, sqlDateTime, loginAtIso } = formatDateTimeParts(now);

  let dbSaved = false;

  // 1. Try saving to MySQL database (login_logs table)
  try {
    const connection = await pool.getConnection();
    try {
      await connection.query(`
        CREATE TABLE IF NOT EXISTS login_logs (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_name VARCHAR(150) NOT NULL,
          mobile_number VARCHAR(20) NOT NULL,
          login_date VARCHAR(40) NOT NULL,
          login_time VARCHAR(40) NOT NULL,
          login_at DATETIME NOT NULL,
          login_method VARCHAR(30) DEFAULT 'otp',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await connection.query(
        `INSERT INTO login_logs (user_name, mobile_number, login_date, login_time, login_at, login_method)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [cleanName, cleanPhone, loginDate, loginTime, sqlDateTime, loginMethod]
      );
      dbSaved = true;
    } finally {
      connection.release();
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn('[LoginLogger] MySQL unavailable, saved to local file only:', msg);
  }

  // 2. Always persist to workspace file (login-logs/login-history.json) visible in VS Code
  const entry: LoginLogEntry = {
    id: `login-${now.getTime()}`,
    name: cleanName,
    mobileNumber: cleanPhone,
    loginDate,
    loginTime,
    loginAtIso,
    loginMethod,
    dbSaved,
  };

  try {
    await fs.mkdir(LOG_DIR, { recursive: true });
    const existing = await readLoginHistoryFile();
    existing.unshift(entry);
    await fs.writeFile(LOG_FILE, JSON.stringify(existing, null, 2) + '\n', 'utf-8');
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[LoginLogger] Failed writing login-history.json:', msg);
  }

  return entry;
}
