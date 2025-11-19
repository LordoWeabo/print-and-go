// app/profile/page.jsx
"use client";

import React, { useState, useEffect } from "react";
import { Edit, Save, XCircle } from "lucide-react";
import Header from '../../components/Header';

export default function ProfilePage() {
  // Data profil awal (dummy)
  const initialProfileData = {
    username: 'Cometx Print',
    email: 'GalvinVillaneal@gmail.com',
    password: '*************', // Ini adalah representasi password tersimpan
    location: 'Jalan Anggrek Caira, Rt.04 Rw.06 No.2A, Kebon Jeruk, Jakarta Barat, Daerah Khusus Ibukota Jakarta 11530',
  };

  const [profileData, setProfileData] = useState(initialProfileData);
  // editedProfileData akan menyimpan nilai asli dari input, termasuk password yang bisa berubah
  const [editedProfileData, setEditedProfileData] = useState(initialProfileData);
  const [isEditing, setIsEditing] = useState(false);
  const [tempPassword, setTempPassword] = useState(''); // <-- State baru untuk password sementara

  // Fungsi untuk menangani perubahan pada input form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedProfileData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Fungsi untuk beralih ke mode edit
  const handleEditClick = () => {
    setIsEditing(true);
    setEditedProfileData({ // <-- Pastikan editedProfileData diinisialisasi dengan data profil asli
      ...profileData,
      password: '', // <-- Kosongkan password di editedProfileData saat masuk mode edit
                      // agar pengguna bisa mengetik password baru atau membiarkannya kosong.
    });
    setTempPassword(''); // <-- Kosongkan juga tempPassword
  };

  // Fungsi untuk menyimpan perubahan
  const handleSave = () => {
    // Di sini Anda akan mengirim editedProfileData ke backend Anda
    // Jika tempPassword tidak kosong, berarti pengguna ingin mengubah password
    const finalProfileData = { ...editedProfileData };
    if (tempPassword) {
      finalProfileData.password = tempPassword; // <-- Gunakan tempPassword jika ada
    } else {
      finalProfileData.password = profileData.password; // <-- Jika tidak diubah, gunakan password asli
    }

    setProfileData(finalProfileData); // <-- Update profil utama
    setIsEditing(false);
    alert("Profil berhasil disimpan! (Ini hanya simulasi, belum ke backend)");
    console.log("Data yang disimpan:", finalProfileData);
  };

  // Fungsi untuk membatalkan edit
  const handleCancel = () => {
    setIsEditing(false);
    setEditedProfileData(profileData); // <-- Kembalikan ke data asli
    setTempPassword(''); // <-- Kosongkan tempPassword
  };

  return (
    <div className="flex flex-col h-screen bg-white text-black">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Profil</h1> {/* <-- PERUBAHAN DI SINI: text-center */}

        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 max-w-2xl mx-auto">
          {isEditing ? (
            // Mode Edit
            <div className="grid grid-cols-1 gap-y-4 gap-x-8 text-lg">
              <div>
                <label htmlFor="username" className="block text-gray-600 font-semibold mb-1">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={editedProfileData.username}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-600 font-semibold mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={editedProfileData.email}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-gray-600 font-semibold mb-1">Password</label>
                <input
                  type="password" // <-- PERUBAHAN DI SINI: type="password"
                  id="password"
                  name="password"
                  value={tempPassword} // <-- PERUBAHAN DI SINI: gunakan tempPassword
                  onChange={(e) => setTempPassword(e.target.value)} // <-- PERUBAHAN DI SINI: update tempPassword
                  className="w-full p-2 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan password baru jika ingin mengubah"
                />
                <p className="text-sm text-gray-500 mt-1">Isi hanya jika ingin mengubah password.</p>
              </div>

              <div>
                <label htmlFor="location" className="block text-gray-600 font-semibold mb-1">Location</label>
                <textarea
                  id="location"
                  name="location"
                  value={editedProfileData.location}
                  onChange={handleChange}
                  rows="3"
                  className="w-full p-2 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-4 mt-8">
                <button
                  onClick={handleCancel}
                  className="flex items-center justify-center bg-gray-300 text-gray-800 py-3 px-6 rounded-lg text-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  <XCircle size={20} className="mr-2" /> Batal
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center justify-center bg-blue-600 text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                >
                  <Save size={20} className="mr-2" /> Simpan
                </button>
              </div>
            </div>
          ) : (
            // Mode Tampilan
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-lg">
                <div className="text-gray-600 font-semibold">Username</div>
                <div className="text-gray-900">{profileData.username}</div>

                <div className="text-gray-600 font-semibold">Email</div>
                <div className="text-gray-900">{profileData.email}</div>

                <div className="text-gray-600 font-semibold">Password</div>
                {/* Menampilkan password dalam bentuk bintang, tidak peduli isinya */}
                <div className="text-gray-900">
                  {profileData.password ? '*************' : '-'} {/* <-- PERUBAHAN DI SINI */}
                </div>

                <div className="text-gray-600 font-semibold">Location</div>
                <div className="text-gray-900 break-words">{profileData.location}</div>
              </div>

              <div className="mt-8">
                <button
                  onClick={handleEditClick}
                  className="flex items-center justify-center bg-blue-600 text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                >
                  <Edit size={20} className="mr-2" /> Edit Profil
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}