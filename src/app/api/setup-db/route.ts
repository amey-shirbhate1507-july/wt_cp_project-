import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { mockIssues } from '@/app/data/mockIssues';

export async function GET() {
  try {
    const connection = await pool.getConnection();

    // 1. Create the tables
    await connection.query(`
      CREATE TABLE IF NOT EXISTS issues (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        category VARCHAR(100) NOT NULL,
        author VARCHAR(100) NOT NULL,
        authorAvatar VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        upvotes INT DEFAULT 0,
        comments INT DEFAULT 0,
        status VARCHAR(50) DEFAULT 'Submitted'
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS notices (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        date_label VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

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

    // 2. Check if the table is empty
    const [rows]: any = await connection.query('SELECT COUNT(*) as count FROM issues');
    
    // 3. If empty, insert the mock data
    if (rows[0].count === 0) {
      console.log('Seeding initial mock data...');
      for (const issue of mockIssues) {
        await connection.query(
          `INSERT INTO issues (title, description, category, author, upvotes, comments, status) 
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            issue.title, 
            issue.description, 
            issue.category, 
            issue.author, 
            issue.upvotes, 
            issue.comments, 
            issue.status || 'Submitted'
          ]
        );
      }
    }

    // 4. Seed notices
    const [noticeRows]: any = await connection.query('SELECT COUNT(*) as count FROM notices');
    if (noticeRows[0].count === 0) {
      console.log('Seeding initial notices...');
      const initialNotices = [
        { date: '15 Oct', title: 'Annual General Meeting scheduled at the Headquarters' },
        { date: '12 Oct', title: 'Blood Donation Camp organized in District A this weekend' },
        { date: '10 Oct', title: 'New Youth Wing recruitment drive starts next week' },
        { date: '08 Oct', title: 'Press conference by the Party President at 4 PM today' },
        { date: '05 Oct', title: 'Volunteer training program dates announced for all state units' },
        { date: '02 Oct', title: 'Policy draft on agriculture released for public feedback' }
      ];
      for (const notice of initialNotices) {
        await connection.query(
          `INSERT INTO notices (title, date_label) VALUES (?, ?)`,
          [notice.title, notice.date]
        );
      }
    }

    connection.release();

    return NextResponse.json({ 
      success: true, 
      message: 'Database table "issues" created and seeded successfully! 🎉' 
    });
  } catch (error: any) {
    console.error('Database setup error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to setup database.',
      error: error.message
    }, { status: 500 });
  }
}
