const pool = require('./db');

async function seed() {
  try {
    // sample barang
    const items = [
      { nama: 'Laptop', jumlah: 10 },
      { nama: 'Proyektor', jumlah: 5 },
      { nama: 'Kabel HDMI', jumlah: 20 },
      { nama: 'Kursi Lipat', jumlah: 30 }
    ];

    if (process.env.DB_USE_SQLITE === '1') {
      const dbx = await pool.getDb();
      const dbConn = await dbx;
      let count = 0;
      for (const it of items) {
        const r = await dbConn.run('INSERT INTO barang (nama, jumlah) VALUES (?, ?)', [it.nama, it.jumlah]);
        count += r.changes || 1;
      }
      console.log('Seed selesai, rows inserted:', count);
    } else {
      const [result] = await pool.query('INSERT INTO barang (nama, jumlah) VALUES ?', [items]);
      console.log('Seed selesai, rows inserted:', result.affectedRows);
    }
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
