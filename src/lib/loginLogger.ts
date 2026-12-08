import { promises as fs } from 'fs';
import path from 'path';
import type { RowDataPacket } from 'mysql2/promise';
import pool from '@/lib/db';
import { ensureSchema } from '@/lib/schema';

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

export async function getLoginHistory(): Promise<{ source: 'mysql' | 'file'; logs: LoginLogEntry[] }> {
  try {
    await ensureSchema();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, user_name, mobile_number, login_date, login_time, login_at, login_method
       FROM login_logs
       ORDER BY id DESC
       LIMIT 100`
    );
    const logs: LoginLogEntry[] = rows.map((r) => ({
      id: `db-${r.id}`,
      name: String(r.user_name),
      mobileNumber: String(r.mobile_number),
      loginDate: String(r.login_date),
      loginTime: String(r.login_time),
      loginAtIso: r.login_at instanceof Date ? r.login_at.toISOString() : String(r.login_at),
      loginMethod: r.login_method === 'password' ? 'password' : 'otp',
      dbSaved: true,
    }));
    return { source: 'mysql', logs };
  } catch {
    const logs = await readLoginHistoryFile();
    return { source: 'file', logs };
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
    await ensureSchema();
    await pool.query(
      `INSERT INTO login_logs (user_name, mobile_number, login_date, login_time, login_at, login_method)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [cleanName, cleanPhone, loginDate, loginTime, sqlDateTime, loginMethod]
    );
    dbSaved = true;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn('[LoginLogger] MySQL unavailable, saved to local file only:', msg);
  }

  // 2. Always persist to workspace file (login-logs/login-history.json)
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
