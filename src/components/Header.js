// src/components/Header.js
"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LogOut, User, Settings, BarChart2, Edit } from "lucide-react";
import { useRouter } from "next/navigation";

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  const currentUser = {
    name: "Jovan",
    email: "xdking73@gmail.com",
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNavigate = (path) => {
    setIsDropdownOpen(false);
    router.push(path);
  };

  return (
    <header className="flex justify-between items-center px-4 py-3 bg-white shadow-md relative">
      {/* KIRI: Logo Kustom Gabungan (logopg.png + textpg.png) */}
      <Link href="/home" className="flex items-center space-x-1 cursor-pointer">
        {/* Ikon Printer/Awan (logopg.png) */}
        <Image src="/logopg.png" alt="Printer Cloud Icon" width={32} height={32} />
        {/* Teks "Print & Go" (textpg.png) */}
        <Image src="/textpg.png" alt="Print & Go Text Logo" width={110} height={32} />
      </Link>

      {/* KANAN: User Info + Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center space-x-2 hover:bg-gray-100 px-3 py-2 rounded-md transition"
        >
          <User className="text-gray-600" size={24} />
          <span>{currentUser.name}</span>
          <ChevronDown className="text-gray-600" size={16} />
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg z-50 py-2 border-0"> {/* Mengganti border dengan shadow-lg dan border-0 */}
            {/* Bagian Atas Profil di Dropdown */}
            <div className="flex items-center px-4 py-3 border-b border-gray-100">
              <User size={48} className="text-gray-600 mr-3" />
              <div>
                <p className="font-semibold text-gray-800">{currentUser.name}</p>
                <p className="text-sm text-gray-500">{currentUser.email}</p>
              </div>
              {/* Icon Edit Profile di samping info user */}
              <button
                onClick={() => handleNavigate("/profile")}
                className="ml-auto p-1 rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <Edit size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Navigasi Utama di Dropdown */}
            <nav className="py-2">
              <button
                onClick={() => handleNavigate("/settings")}
                className="flex w-full items-center px-4 py-2 hover:bg-gray-100 text-left"
              >
                <Settings className="w-5 h-5 mr-2 text-gray-600" />
                Settings
              </button>

              <button
                onClick={() => handleNavigate("/insight")}
                className="flex w-full items-center px-4 py-2 hover:bg-gray-100 text-left"
              >
                <BarChart2 className="w-5 h-5 mr-2 text-gray-600" />
                Insight
              </button>
            </nav>

            {/* Logout Button */}
            <div className="border-t border-gray-100 py-2">
              <button
                onClick={() => {
                  // Tambahkan logika logout Anda di sini
                  console.log("Melakukan proses logout...");
                  setIsDropdownOpen(false);
                  router.push("/login"); // Redirect ke halaman login setelah logout
                }}
                className="flex w-full items-center px-4 py-2 hover:bg-gray-100 text-left"
              >
                <LogOut className="w-5 h-5 mr-2 text-gray-600" />
                Log out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;