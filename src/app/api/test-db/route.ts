import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    // Attempt to get a connection from the pool
    const connection = await pool.getConnection();
    
    // Release the connection back to the pool
    connection.release();

    return NextResponse.json({ 
      success: true, 
      message: 'Successfully connected to MySQL database! 🎉',
      config: {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        user: process.env.DB_USER || 'root',
        database: process.env.DB_NAME || 'sanjivani_db'
      }
    });
  } catch (error: any) {
    console.error('Database connection error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to connect to the database.',
      error: error.message,
      troubleshooting: 'Please check your .env.local file credentials and make sure your MySQL server is running and the database exists.'
    }, { status: 500 });
  }
}
