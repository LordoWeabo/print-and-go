// backend/src/config/passport.js

const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
// Tidak perlu mengimpor config dari index.js jika kita langsung pakai process.env
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID, // <-- Ganti ini
      clientSecret: process.env.GOOGLE_CLIENT_SECRET, // <-- Ganti ini
      callbackURL: process.env.GOOGLE_REDIRECT_URI, // <-- Ganti ini
    },
    (accessToken, refreshToken, profile, done) => {
      // ... (kode Anda yang lain di callback tetap sama)
      console.log('Google Profile:', profile);
      console.log('Access Token:', accessToken);
      console.log('Refresh Token:', refreshToken);
      done(null, profile);
    }
  )
);

// Passport session setup.
// Digunakan untuk serialize (menyimpan) pengguna ke sesi.
// Di sini kita menyimpan hanya ID pengguna (atau ID Google) ke sesi.
passport.serializeUser((user, done) => {
  done(null, user.id); // Simpan ID unik pengguna (misalnya: user.id dari database Anda)
});

// Digunakan untuk deserialize (mengambil) pengguna dari sesi.
// Fungsi ini akan mencari pengguna di database berdasarkan ID yang disimpan.
passport.deserializeUser(async (id, done) => {
  // Di sini Anda akan mencari pengguna di database Anda berdasarkan ID.
  // Misalnya: const user = await User.findById(id);
  // Untuk demo, kita akan mengembalikan objek user sederhana atau mencari dari profile yang disimpan
  console.log('Deserializing user with ID:', id);
  // Untuk demo, kita asumsikan ID yang diserialisasi adalah ID Google
  // Dalam aplikasi nyata, Anda akan mencari user dari database berdasarkan ID yang disimpan.
  done(null, { id: id, name: 'Demo User' }); // Mengembalikan objek pengguna
});