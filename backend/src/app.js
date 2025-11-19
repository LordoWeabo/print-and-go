// backend/src/app.js
require('dotenv').config(); // Memuat variabel lingkungan dari .env di awal

const express = require('express');
const cors = require('cors');
const passport = require('passport');
const session = require('express-session'); // Pastikan Anda menggunakan express-session
const cookieParser = require('cookie-parser'); // Tambahkan ini

// Pastikan jalur ini benar ke file konfigurasi Passport Anda
// Jika nama file Anda adalah 'passport.js' di folder config, maka ini benar.
require('./config/passport'); // Memuat konfigurasi Passport Anda (strategi Google)

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware Dasar
app.use(cors({
  origin: 'http://localhost:3000', // Izinkan frontend Next.js Anda
  credentials: true // Penting untuk mengirim cookies/sesi
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Tambahkan cookie-parser SEBELUM express-session (jika ingin parsing cookie lain selain sesi)
// express-session secara internal bisa menangani cookie sesinya sendiri,
// tetapi memiliki cookie-parser secara terpisah adalah praktik umum.
app.use(cookieParser());

// Konfigurasi Session
// Ini HARUS ditempatkan SEBELUM `passport.initialize()` dan `passport.session()`.
// Pastikan secret key kuat dan ambil dari .env.
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'your_super_secret_key_for_session', // Ganti dengan secret yang kuat dan simpan di .env
    name: 'connect.sid', // Nama default cookie sesi, bisa diubah jika ada konflik
    resave: false, // Disarankan false: Jangan menyimpan sesi jika tidak ada perubahan
    saveUninitialized: false, // Disarankan false: Jangan membuat sesi untuk permintaan yang tidak terinisialisasi
    cookie: {
      secure: process.env.NODE_ENV === 'production' && process.env.USE_HTTPS === 'true', // true di production jika HTTPS, false di development
      // Untuk pengembangan lokal (localhost) tanpa HTTPS, 'secure: false' adalah yang benar.
      // Jika Anda menggunakan HTTPS di produksi, pastikan USE_HTTPS='true' di .env
      httpOnly: true, // Mencegah akses cookie dari JavaScript sisi klien
      maxAge: 24 * 60 * 60 * 1000, // 24 jam
      sameSite: 'Lax' // Atau 'None' + secure: true jika ada masalah CORS/cookie lintas domain,
                      // tapi untuk localhost:3000 -> localhost:3001, 'Lax' atau default (Strict)
                      // biasanya bekerja jika kredensial disertakan. 'None' hanya jika secure: true.
                      // 'Lax' adalah default yang aman dan sering berfungsi untuk sub-domain atau port yang berbeda di localhost.
    }
  })
);

// Inisialisasi Passport
// Ini HARUS ditempatkan SETELAH middleware session.
app.use(passport.initialize());
app.use(passport.session()); // Digunakan untuk persistent login sessions

// Route Pengujian Sederhana
app.get('/', (req, res) => {
  res.send('Backend Print & Go API is running!');
});

// Import dan gunakan rute otentikasi
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes); // Semua rute otentikasi akan diawali dengan /api/auth

// --- Tambahan Debugging: Logging Semua Rute yang Terdaftar ---
console.log('--- Registered Express Routes ---');
app._router.stack.forEach(function(middleware){
  if (middleware.route){ // Rute langsung (seperti app.get('/'))
    console.log("ROUTE (Direct): ", middleware.route.stack[0].method.toUpperCase(), middleware.route.path);
  } else if (middleware.name === 'router') { // Router yang di-mount (seperti authRoutes)
    const mountPath = middleware.regexp.source.replace(/\\|\^|\$/g, ''); // Ambil path mount (/api/auth)
    middleware.handle.stack.forEach(function(handler){
      if (handler.route) {
        console.log("ROUTE (Mounted): ", handler.route.stack[0].method.toUpperCase(), mountPath + handler.route.path);
      }
    })
  }
});
console.log('--- End Registered Express Routes ---');
// -----------------------------------------------------------

// Menjalankan Server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
  console.log(`Access at: http://localhost:${PORT}`);
  // Log untuk memastikan SESSION_SECRET dimuat
  if (!process.env.SESSION_SECRET) {
    console.warn('WARNING: SESSION_SECRET is not set in .env. Using default secret!');
  } else {
    console.log('SESSION_SECRET is loaded.');
  }
});