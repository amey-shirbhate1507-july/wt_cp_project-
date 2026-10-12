import mysql from 'mysql2/promise';

// Create a connection pool to reuse connections
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME || 'sanjivani_db',
  waitForConnections: false,
  connectionLimit: 5,
  queueLimit: 0,
  connectTimeout: 1000,
});

export default pool;
