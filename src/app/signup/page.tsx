// src/app/signup/page.js
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa'; // Hapus FaFacebook, FaApple
import { FcGoogle } from 'react-icons/fc';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

const SignUp = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi sederhana
    if (!username || !email || !password || !confirmPassword) {
      alert('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    // TODO: Ganti dengan API call ke backend untuk pendaftaran pengguna
    console.log('Attempting account creation:', { username, email });

    // Setelah simulasi sukses, redirect ke login
    router.push('/login');
  };

  // --- Fungsi untuk Login Google (Opsional, jika Anda ingin menawarkan Google Sign-up juga) ---
  const handleGoogleSignUp = () => {
    console.log('Ikon Google diklik di halaman Sign Up! Mengarahkan ke backend...');
    // Arahkan browser ke endpoint Google OAuth di backend Anda
    window.location.href = 'http://localhost:3001/api/auth/google';
    // Catatan: Endpoint yang sama (/api/auth/google) dapat digunakan untuk login dan sign-up Google.
    // Logic di backend (passport.js) akan menentukan apakah pengguna baru dibuat atau yang sudah ada dicari.
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
      <img
        src="/logo.png"
        alt="Logo Print & Go"
        className="w-90 h-90 mb-4"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          console.warn('Logo PNG gagal dimuat. Pastikan file ada di folder public.');
        }}
      />

      <form onSubmit={handleSignUp} className="space-y-4 w-full max-w-xs">
        {/* Username */}
        <div className="relative">
          <FaUser className="absolute left-3 top-3.5 text-gray-500" />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-200 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Username"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <FaEnvelope className="absolute left-3 top-3.5 text-gray-500" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-200 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Email"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3.5 text-gray-500" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-10 py-2 rounded-full bg-gray-200 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Password"
          />
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3.5 text-gray-500" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full pl-10 pr-10 py-2 rounded-full bg-gray-200 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Confirm Password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-3 text-gray-500 focus:outline-none"
          >
            {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
          </button>
        </div>

        {/* Sign Up Button */}
        <button type="submit" className="w-full bg-black text-white py-2 rounded-full hover:opacity-90 transition">
          Sign Up
        </button>
      </form>

      {/* OR */}
      <div className="text-center text-sm text-gray-500 mt-4">or</div>

      {/* Social Media - Hanya Google */}
      <div className="flex justify-center space-x-6 mt-2">
        <FcGoogle
          className="text-2xl cursor-pointer"
          onClick={handleGoogleSignUp} // Tambahkan onClick untuk Google Sign-up
        />
      </div>

      {/* Sudah punya akun */}
      <div className="text-center text-sm mt-4 text-black">
        Already have an account?{' '}
        <a href="/login" className="font-bold hover:underline">
          Login
        </a>
      </div>
    </div>
  );
};

export default SignUp;