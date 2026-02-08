PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS barang (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL,
  jumlah INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS peminjaman (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama_peminjam TEXT NOT NULL,
  barang_id INTEGER NOT NULL,
  jumlah INTEGER NOT NULL,
  tanggal_pinjam TEXT NOT NULL,
  tanggal_kembali TEXT,
  FOREIGN KEY (barang_id) REFERENCES barang(id)
);
