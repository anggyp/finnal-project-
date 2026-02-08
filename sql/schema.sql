-- Database schema for peminjaman app
CREATE DATABASE IF NOT EXISTS peminjaman_db;
USE peminjaman_db;

CREATE TABLE IF NOT EXISTS barang (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(255) NOT NULL,
  jumlah INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS peminjaman (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_peminjam VARCHAR(255) NOT NULL,
  barang_id INT NOT NULL,
  jumlah INT NOT NULL,
  tanggal_pinjam DATE NOT NULL,
  tanggal_kembali DATE,
  FOREIGN KEY (barang_id) REFERENCES barang(id)
);
