const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');

// Get all barang
router.get('/', async (req, res) => {
  try {
    const rows = await prisma.barang.findMany();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single barang
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const row = await prisma.barang.findUnique({ where: { id } });
    if (!row) return res.status(404).json({ message: 'Not found' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create barang
router.post('/', async (req, res) => {
  try {
    const { nama, jumlah } = req.body;
    const created = await prisma.barang.create({ data: { nama, jumlah: Number(jumlah) } });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update barang
router.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nama, jumlah } = req.body;
    const updated = await prisma.barang.update({ where: { id }, data: { nama, jumlah: Number(jumlah) } });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete barang
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.barang.delete({ where: { id } });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
