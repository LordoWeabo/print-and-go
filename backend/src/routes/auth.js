// backend/src/routes/auth.js
const express = require('express');
const router = express.Router();
const passport = require('passport');

// Rute untuk login dengan Google
router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email']
  })
);

// Rute callback setelah autentikasi Google
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: 'http://localhost:3000/login' }), // Pastikan redirect failure ke halaman login frontend Anda
  (req, res) => {
    // Autentikasi berhasil, redirect ke dashboard atau halaman utama frontend
    res.redirect('http://localhost:3000/home'); // Redirect ke halaman utama frontend Anda
  }
);

// Rute untuk mendapatkan informasi user yang sedang login
router.get('/current_user', (req, res) => {
  if (req.user) {
    res.send(req.user);
  } else {
    res.status(401).send({ message: 'Not authenticated' });
  }
});

// Rute untuk logout
router.get('/logout', (req, res, next) => {
  req.logout((err) => { // Pastikan Anda memiliki callback error untuk req.logout
    if (err) {
      console.error('Passport logout error:', err);
      // Jika ada error di Passport logout, tetap coba hancurkan sesi
      req.session.destroy((destroyErr) => {
        if (destroyErr) {
          console.error('Session destroy error after passport logout failure:', destroyErr);
          return res.status(500).json({ message: 'Logout failed, session destruction error.' });
        }
        res.clearCookie('connect.sid'); // Hapus cookie sesi setelah sesi dihancurkan
        return res.status(500).json({ message: 'Logout failed partially (Passport error).' });
      });
    } else {
      // Passport logout berhasil, lanjutkan hancurkan sesi
      req.session.destroy((destroyErr) => {
        if (destroyErr) {
          console.error('Session destroy error:', destroyErr);
          return res.status(500).json({ message: 'Failed to destroy session during logout.' });
        }
        res.clearCookie('connect.sid'); // Hapus cookie sesi setelah sesi dihancurkan
        // Kirim respons sukses JSON. Frontend yang akan menangani redirect.
        res.status(200).json({ message: 'Logout successful' });
      });
    }
  });
});

module.exports = router;