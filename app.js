const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(bodyParser.json());

// serve static frontend
app.use(express.static('public'));

const port = process.env.PORT || 3000;

// Routes
const barangRoutes = require('./routes/barang');
const pinjamRoutes = require('./routes/pinjam');

app.use('/api/barang', barangRoutes);
app.use('/api/pinjam', pinjamRoutes);

app.get('/', (req, res) => res.send('Aplikasi Pinjamin Aza - Sistem Peminjaman Barang'));

app.listen(port, () => {
	const url = `http://localhost:${port}`;
	console.log(`Server running on port ${port}`);
	console.log(`Open the app: ${url}`);
});

module.exports = app;
