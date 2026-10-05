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
      message: 'Successfully connected to XAMPP MySQL database! 🎉' 
    });
  } catch (error: any) {
    console.error('Database connection error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to connect to the database.',
      error: error.message
    }, { status: 500 });
  }
}
