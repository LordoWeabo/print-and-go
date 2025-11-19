// src/app/login/page.js
"use client"; // Ini penting jika Anda menggunakan React hooks atau event handler di Next.js App Router

import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa'; // Hapus FaFacebook, FaApple
import { FcGoogle } from 'react-icons/fc'; // Import ikon Google
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // --- Fungsi untuk Login Google ---
  const handleGoogleLogin = () => {
    console.log('Ikon Google diklik! Mengarahkan ke backend...');
    window.location.href = 'http://localhost:3001/api/auth/google';
  };

  // --- Fungsi untuk Logout (opsional, untuk testing) ---
  const handleLogout = () => {
    window.location.href = 'http://localhost:3001/api/auth/logout';
  };

  // --- Fungsi untuk Cek Status Login (opsional, untuk testing) ---
  const checkLoginStatus = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/auth/current_user', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Penting agar browser mengirim cookie sesi ke backend
      });
      const data = await response.json();
      if (response.ok) {
        alert(`Logged in as: ${data.name || data.displayName || data.id}`);
        console.log('User data:', data);
      } else {
        alert(`Not logged in: ${data.message}`);
        console.log('Not logged in:', data);
      }
    } catch (error) {
      console.error('Error checking login status:', error);
      alert('Error checking login status');
    }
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

      <div className="space-y-4 w-full max-w-xs">
        {/* Input Username */}
        <div className="relative">
          <FaUser className="absolute left-3 top-3.5 text-gray-500" />
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-200 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Username / Email"
          />
        </div>

        {/* Input Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3.5 text-gray-500" />
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-10 py-2 rounded-full bg-gray-200 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-3 text-gray-500 focus:outline-none"
          >
            {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
          </button>
        </div>

        {/* Forgot Password */}
        <div className="text-right text-xs text-gray-700 -mt-2">
          <a href="#" className="hover:underline">
            Forgot password?
          </a>
        </div>

        {/* Tombol Login */}
        <button className="w-full bg-black text-white py-2 rounded-full hover:opacity-90 transition">
          Login
        </button>

        {/* OR */}
        <div className="text-center text-sm text-gray-500">or</div>

        {/* Sosial Login - Hanya Google */}
        <div className="flex justify-center space-x-6">
          <FcGoogle
            className="text-2xl cursor-pointer"
            onClick={handleGoogleLogin}
          />
        </div>

        {/* Tombol Logout dan Check Status (untuk debugging/demo) - Ini juga sudah hilang dari kode sebelumnya*/}

        {/* Sign Up disesuaikan: "Don’t have an account?" hitam, "Sign Up" bold */}
        <div className="text-center text-sm mt-2 text-black">
          Don’t have an account?{' '}
          <a href="/signup" className="font-bold hover:underline">
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;