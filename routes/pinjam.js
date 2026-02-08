const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');

// Get all peminjaman
router.get('/', async (req, res) => {
  try {
    const rows = await prisma.peminjaman.findMany({ include: { barang: true } });
    const formatted = rows.map(r => ({ id: r.id, nama_peminjam: r.nama_peminjam, tanggal_pinjam: r.tanggal_pinjam, tanggal_kembali: r.tanggal_kembali, barang_nama: r.barang.nama, jumlah: r.jumlah }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete peminjaman and restore stock
router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    if (process.env.DB_USE_SQLITE === '1') {
      const dbx = await db.getDb();
      try {
        await dbx.run('BEGIN TRANSACTION');
        const rows = await dbx.all('SELECT barang_id, jumlah FROM peminjaman WHERE id = ?', [id]);
        if (!rows || rows.length === 0) {
          await dbx.run('ROLLBACK');
          return res.status(404).json({ message: 'Peminjaman tidak ditemukan' });
        }
        const { barang_id, jumlah } = rows[0];
        await dbx.run('UPDATE barang SET jumlah = jumlah + ? WHERE id = ?', [jumlah, barang_id]);
        await dbx.run('DELETE FROM peminjaman WHERE id = ?', [id]);
        await dbx.run('COMMIT');
        res.json({ message: 'Dihapus' });
      } catch (err) {
        await dbx.run('ROLLBACK');
        res.status(500).json({ error: err.message });
      }
    } else {
      const conn = await db.getConnection();
      try {
        await conn.beginTransaction();
        const [rows] = await conn.query('SELECT barang_id, jumlah FROM peminjaman WHERE id = ?', [id]);
        if (rows.length === 0) {
          await conn.rollback();
          return res.status(404).json({ message: 'Peminjaman tidak ditemukan' });
        }
        const { barang_id, jumlah } = rows[0];
        await conn.query('UPDATE barang SET jumlah = jumlah + ? WHERE id = ?', [jumlah, barang_id]);
        await conn.query('DELETE FROM peminjaman WHERE id = ?', [id]);
        await conn.commit();
        res.json({ message: 'Dihapus' });
      } catch (err) {
        await conn.rollback();
        res.status(500).json({ error: err.message });
      } finally {
        conn.release();
      }
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create peminjaman (transaction-safe)
router.post('/', async (req, res) => {
  try {
    const { nama_peminjam, barang_id, jumlah, tanggal_pinjam, tanggal_kembali } = req.body;
    // Use Prisma transaction
    try {
      const created = await prisma.$transaction(async (tx) => {
        const barang = await tx.barang.findUnique({ where: { id: Number(barang_id) } });
        if (!barang) throw new Error('Barang tidak ditemukan');
        if (barang.jumlah < Number(jumlah)) throw new Error('Stok tidak cukup');
        const p = await tx.peminjaman.create({ data: { nama_peminjam, barang_id: Number(barang_id), jumlah: Number(jumlah), tanggal_pinjam, tanggal_kembali } });
        await tx.barang.update({ where: { id: Number(barang_id) }, data: { jumlah: barang.jumlah - Number(jumlah) } });
        return p;
      });
      res.status(201).json({ id: created.id });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

