# Pinjamin Aza - Aplikasi Peminjaman Barang

Pinjamin Aza adalah sistem web untuk manajemen peminjaman barang. Panduan singkat menjalankan aplikasi di Visual Studio Code.

## Struktur folder

- `app.js` - entry point aplikasi
- `db.js` - konfigurasi koneksi MySQL (pool)
- `routes/barang.js` - CRUD untuk barang
- `routes/pinjam.js` - endpoint peminjaman (transaction)
- `sql/schema.sql` - script untuk membuat database dan tabel
- `.env.example` - contoh variabel lingkungan
- `package.json` - dependensi dan perintah npm

## Langkah instalasi

1. Pastikan Anda memiliki Node.js dan MySQL terpasang.
2. Buka folder proyek di Visual Studio Code.
3. Salin `.env.example` menjadi `.env` dan isi konfigurasi database.
4. Install dependensi:

```bash
npm install
```

5. Buat database dan tabel dengan menjalankan script SQL di `sql/schema.sql`.
   - Anda bisa menggunakan MySQL Workbench, phpMyAdmin, atau CLI:

```bash
mysql -u root -p < sql/schema.sql
```

6. Jalankan server:

```bash
npm run dev
# atau
npm start
```

## Menambahkan seed data

Setelah membuat tabel, Anda bisa menjalankan seed untuk menambahkan barang contoh:

```bash
node seeds.js
```

## Perintah terminal lengkap (Windows PowerShell)

```powershell
cd "c:\Users\Lenovo Thinkpad T450\Documents\finnal project\express-peminjaman"
copy .env.example .env
npm install
mysql -u root -p < sql/schema.sql
node seeds.js
npm run dev
```

## Catatan akhir

## Endpoint API (dasar)

- GET `/api/barang` - daftar barang
- GET `/api/barang/:id` - lihat barang
- POST `/api/barang` - tambah barang { nama, jumlah }
- PUT `/api/barang/:id` - update barang { nama, jumlah }
- DELETE `/api/barang/:id` - hapus barang
- GET `/api/pinjam` - daftar peminjaman
- POST `/api/pinjam` - buat peminjaman { nama_peminjam, barang_id, jumlah, tanggal_pinjam, tanggal_kembali }

## Catatan

- Pastikan `DB_USER`, `DB_PASSWORD`, dan `DB_NAME` di `.env` sesuai.
- Endpoint tidak memiliki autentikasi; pertimbangkan menambah middleware untuk produksi.

Selamat mencoba!
