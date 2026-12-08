import type { Connection, RowDataPacket } from 'mysql2/promise';
import pool, { createServerConnection, getDbConfig } from '@/lib/db';
import { mockIssues } from '@/app/data/mockIssues';
import { campaigns } from '@/app/data/campaigns';

const globalForSchema = globalThis as typeof globalThis & {
  __sanjivaniSchemaInitialized?: boolean;
  __sanjivaniSchemaPromise?: Promise<void> | null;
};

async function runSchemaAndSeeds(conn: Connection, dbName: string): Promise<void> {
  const safeDbName = dbName.replace(/[^a-zA-Z0-9_]/g, '') || 'sanjivani_db';
  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${safeDbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await conn.query(`USE \`${safeDbName}\``);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      mobile_number VARCHAR(20) NOT NULL UNIQUE,
      email VARCHAR(190) NULL,
      password_hash VARCHAR(255) NULL,
      role VARCHAR(50) NOT NULL DEFAULT 'ROLE_USER',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS otp_verifications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      mobile_number VARCHAR(20) NOT NULL UNIQUE,
      otp_code VARCHAR(10) NOT NULL,
      expires_at BIGINT NOT NULL,
      attempts INT NOT NULL DEFAULT 0,
      last_sent_at BIGINT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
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

  await conn.query(`
    CREATE TABLE IF NOT EXISTS corporates (
      id INT AUTO_INCREMENT PRIMARY KEY,
      company_name VARCHAR(200) NOT NULL,
      company_location VARCHAR(200) NOT NULL,
      company_admin_name VARCHAR(150) NOT NULL,
      company_admin_mobile VARCHAR(20) NOT NULL UNIQUE,
      company_admin_email VARCHAR(190) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) NOT NULL DEFAULT 'ROLE_CORPORATE',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS vendors (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      location VARCHAR(200) NOT NULL,
      mobile_number VARCHAR(20) NOT NULL UNIQUE,
      email_address VARCHAR(190) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) NOT NULL DEFAULT 'ROLE_VENDOR',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS helpdesk_requests (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      mobile_number VARCHAR(20) NOT NULL,
      problem_description TEXT NOT NULL,
      state_name VARCHAR(100) NULL,
      status VARCHAR(40) NOT NULL DEFAULT 'Open',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS issues (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      category VARCHAR(100) NOT NULL,
      author VARCHAR(100) NOT NULL,
      authorAvatar VARCHAR(255) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      upvotes INT NOT NULL DEFAULT 0,
      comments INT NOT NULL DEFAULT 0,
      status VARCHAR(50) NOT NULL DEFAULT 'Submitted'
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS notices (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      date_label VARCHAR(50) NOT NULL,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS campaigns (
      id VARCHAR(120) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      goal_amount BIGINT NOT NULL DEFAULT 0,
      raised_amount BIGINT NOT NULL DEFAULT 0,
      supporters_count INT NOT NULL DEFAULT 0,
      is_urgent TINYINT(1) NOT NULL DEFAULT 0,
      is_verified TINYINT(1) NOT NULL DEFAULT 1,
      image_url VARCHAR(255) NULL,
      short_description TEXT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS donations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      campaign_id VARCHAR(120) NOT NULL,
      donor_name VARCHAR(150) NOT NULL DEFAULT 'Anonymous Supporter',
      donor_phone VARCHAR(20) NULL,
      amount BIGINT NOT NULL,
      frequency VARCHAR(20) NOT NULL DEFAULT 'once',
      payment_status VARCHAR(30) NOT NULL DEFAULT 'Recorded',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_donations_campaign (campaign_id)
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS campaign_comments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      campaign_id VARCHAR(120) NOT NULL,
      author_name VARCHAR(150) NOT NULL DEFAULT 'Supporter',
      comment_text TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_comments_campaign (campaign_id)
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS volunteers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(190) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      interest VARCHAR(150) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed initial issues if empty
  const [issueRows] = await conn.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM issues');
  if ((issueRows[0]?.count ?? 0) === 0) {
    for (const issue of mockIssues) {
      await conn.query(
        `INSERT INTO issues (title, description, category, author, upvotes, comments, status)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          issue.title,
          issue.description,
          issue.category,
          issue.author,
          issue.upvotes,
          issue.comments,
          issue.status || 'Submitted',
        ]
      );
    }
  }

  // Seed initial notices if empty
  const [noticeRows] = await conn.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM notices');
  if ((noticeRows[0]?.count ?? 0) === 0) {
    const initialNotices = [
      { date: '15 Oct', title: 'Annual General Meeting scheduled at the Headquarters' },
      { date: '12 Oct', title: 'Blood Donation Camp organized in District A this weekend' },
      { date: '10 Oct', title: 'New Youth Wing recruitment drive starts next week' },
      { date: '08 Oct', title: 'Press conference by the Party President at 4 PM today' },
      { date: '05 Oct', title: 'Volunteer training program dates announced for all state units' },
      { date: '02 Oct', title: 'Policy draft on agriculture released for public feedback' },
    ];
    for (const notice of initialNotices) {
      await conn.query(`INSERT INTO notices (title, date_label) VALUES (?, ?)`, [
        notice.title,
        notice.date,
      ]);
    }
  }

  // Seed campaigns if empty
  const [campaignRows] = await conn.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM campaigns');
  if ((campaignRows[0]?.count ?? 0) === 0) {
    for (const c of campaigns) {
      await conn.query(
        `INSERT INTO campaigns (id, title, category, goal_amount, raised_amount, supporters_count, is_urgent, is_verified, image_url, short_description)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          c.id,
          c.title,
          c.category,
          c.goalAmount,
          c.raisedAmount,
          c.supporters,
          c.urgency ? 1 : 0,
          c.verified ? 1 : 0,
          c.image,
          c.shortDescription,
        ]
      );
    }
  }
}

/**
 * Ensures the MySQL database, all 12 tables, and initial seed records exist.
 * Caches success for the lifetime of the server process; retries cleanly if DB was offline.
 */
export async function ensureSchema(force = false): Promise<void> {
  if (!force && globalForSchema.__sanjivaniSchemaInitialized) {
    return;
  }
  if (!force && globalForSchema.__sanjivaniSchemaPromise) {
    return globalForSchema.__sanjivaniSchemaPromise;
  }

  const promise = (async () => {
    const cfg = getDbConfig();
    const serverConn = await createServerConnection();
    try {
      await runSchemaAndSeeds(serverConn, cfg.database);
      // Also verify pool connectivity against the newly created DB
      const poolConn = await pool.getConnection();
      poolConn.release();
      globalForSchema.__sanjivaniSchemaInitialized = true;
    } finally {
      await serverConn.end();
      globalForSchema.__sanjivaniSchemaPromise = null;
    }
  })();

  globalForSchema.__sanjivaniSchemaPromise = promise;
  return promise;
}
