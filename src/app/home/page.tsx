// app/home/page.jsx
"use client"; // Pastikan ini ada di baris paling atas

import React, { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import Header from '../../components/Header'; // Pastikan path ini benar

export default function HomePage() {
  const [inputCode, setInputCode] = useState("");
  const [qrCodeValue, setQrCodeValue] = useState("");

  const printPageUrl = "http://192.168.18.89:3000/print";

  useEffect(() => {
    setQrCodeValue(printPageUrl);
  }, [printPageUrl]);

  const handleEnterCode = () => {
    console.log("Kode yang dimasukkan:", inputCode);
    alert(`Mencoba mencetak dengan kode: ${inputCode}. (Ini hanya simulasi!)`);
  };

  return (
    <div className="flex flex-col h-screen bg-white text-black">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4 overflow-y-auto">
        <div className="flex flex-col items-center text-center space-y-6">
          <h1 className="text-3xl font-bold text-black">
            Scan untuk Unggah File <br /> dan Cetak Sekarang!
          </h1>
          <div className="p-4 bg-white border border-gray-300 rounded-lg shadow-lg">
            <QRCodeSVG
              value={qrCodeValue}
              size={256}
              level={"H"}
              imageSettings={{
                src: "/logo.png",
                x: undefined,
                y: undefined,
                height: 40,
                width: 40,
                excavate: true,
              }}
            />
          </div>
          <p className="text-gray-600 text-sm">Pindai QR ini dari ponsel Anda.</p>
          <div className="flex flex-col items-center space-y-4 w-full max-w-sm mt-8">
            <h2 className="text-xl font-semibold text-black">Sudah Unggah dan Bayar?</h2>
            <p className="text-gray-700">Masukkan kode cetak Anda di bawah ini:</p>
            <div className="flex w-full space-x-2">
              <input
                type="text"
                placeholder="Masukkan Kode Cetak Anda"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                className="flex-1 bg-gray-200 px-4 py-2 rounded-full text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleEnterCode}
                className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-full shadow-md transition-colors duration-200 font-semibold"
              >
                Cetak!
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}