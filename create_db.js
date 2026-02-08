const fs = require('fs');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function run() {
  try {
    if (process.env.DB_USE_SQLITE === '1') {
      const sqlite3 = require('sqlite3').verbose();
      const { open } = require('sqlite');
      const db = await open({ filename: './data.sqlite', driver: sqlite3.Database });
      const sql = fs.readFileSync('sql/schema-sqlite.sql', 'utf8');
      await db.exec(sql);
      console.log('SQLite database and tables created/ensured.');
      await db.close();
    } else {
      const sql = fs.readFileSync('sql/schema.sql', 'utf8');
      const conn = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        multipleStatements: true,
      });

      await conn.query(sql);
      console.log('MySQL database and tables created/ensured.');
      await conn.end();
    }
  } catch (err) {
    console.error('Error creating database:');
    console.error(err);
    process.exit(1);
  }
}

run();
