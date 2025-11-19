// src/components/LogoutButton.js
"use client"; // Pastikan ini ada di baris paling atas

import React from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from "lucide-react";

const LogoutButton = ({ children, className = '', onClick }) => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/auth/logout', {
        method: 'GET',
        credentials: 'include',
      });

      if (response.ok) {
        console.log('Logout successful. Redirecting to login page.');
        if (onClick) {
          onClick();
        }
        router.push('/login');
      } else {
        const errorData = await response.json().catch(() => ({ message: 'No error message from server' }));
        console.error('Logout failed:', errorData.message || response.statusText);
        alert('Logout failed: ' + (errorData.message || 'Silakan coba lagi.'));
      }
    } catch (error) {
      console.error('Error during logout (Failed to fetch/network error):', error);
      alert('Terjadi kesalahan saat logout: Tidak dapat terhubung ke server atau masalah jaringan.');
    }
  };

  return (
    <button
      onClick={handleLogout}
      className={`transition-colors duration-200 ${className}`}
    >
      {children || <LogOut size={24} />}
    </button>
  );
};

export default LogoutButton;