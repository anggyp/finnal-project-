require('dotenv').config();

if (process.env.DB_USE_SQLITE === '1') {
  const sqlite3 = require('sqlite3').verbose();
  const { open } = require('sqlite');

  const dbPromise = open({ filename: './data.sqlite', driver: sqlite3.Database });

  async function query(sql, params = []) {
    const db = await dbPromise;
    const t = sql.trim().split(/\s+/)[0].toUpperCase();
    if (t === 'INSERT') {
      const result = await db.run(sql, params);
      return [{ insertId: result.lastID, affectedRows: result.changes }];
    }
    if (t === 'UPDATE' || t === 'DELETE') {
      const result = await db.run(sql, params);
      return [{ affectedRows: result.changes }];
    }
    const rows = await db.all(sql, params);
    return [rows];
  }

  module.exports = {
    query,
    getDb: () => dbPromise,
  };
} else {
  const mysql = require('mysql2/promise');
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'peminjaman_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
  module.exports = pool;
}
