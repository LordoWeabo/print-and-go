"use client";

import React, { useState, useEffect, useCallback } from 'react'; // Menambahkan useCallback
import { FileText, Upload, Settings, DollarSign, CheckCircle, ArrowLeft, XCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const STEPS = {
  INTRODUCTION: 'introduction',
  UPLOAD_DOCUMENT: 'upload_document',
  PRINT_SETTINGS: 'print_settings',
  PAYMENT_SUMMARY: 'payment_summary',
  PAYMENT_SUCCESS: 'payment_success',
};

export default function PrintFlowPage() {
  const [currentStep, setCurrentStep] = useState(STEPS.INTRODUCTION);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [printCopies, setPrintCopies] = useState(1);
  const [printColor, setPrintColor] = useState('hitamputih'); // 'hitamputih' or 'warna'
  const [paperSize, setPaperSize] = useState('A4');
  const [printSides, setPrintSides] = useState('1 sisi'); // '1 sisi' or '2 sisi'
  const [qrisPayload, setQrisPayload] = useState(null); // Data QRIS dari backend
  const [paymentAmount, setPaymentAmount] = useState(0); // Akan dihitung dinamis
  const [serviceFee, setServiceFee] = useState(1000); // Contoh: Rp 1.000
  const [bwPricePerSheet, setBwPricePerSheet] = useState(300); // Contoh: Rp 300
  const [colorPricePerSheet, setColorPricePerSheet] = useState(500); // Contoh: Rp 500
  const [generatedPrintCode, setGeneratedPrintCode] = useState(null); // Kode cetak yang dihasilkan

  // Fungsi untuk menghasilkan kode 6 digit acak
  const generateRandomPrintCode = useCallback(() => {
    const min = 100000; // Smallest 6-digit number
    const max = 999999; // Largest 6-digit number
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }, []);

  // Effect untuk menghitung ulang paymentAmount setiap kali setting cetak berubah
  useEffect(() => {
    const pricePerSheet = printColor === 'hitamputih' ? bwPricePerSheet : colorPricePerSheet;
    const calculatedAmount = (printCopies * pricePerSheet) + serviceFee;
    setPaymentAmount(calculatedAmount);
  }, [printCopies, printColor, bwPricePerSheet, colorPricePerSheet, serviceFee]);


  // --- Fungsi Handle Navigasi ---
  const handleNext = async () => { // Menggunakan async karena mungkin ada fetch API
    switch (currentStep) {
      case STEPS.INTRODUCTION:
        setCurrentStep(STEPS.UPLOAD_DOCUMENT);
        break;
      case STEPS.UPLOAD_DOCUMENT:
        if (!uploadedFile) {
          alert("Mohon unggah dokumen terlebih dahulu.");
          return;
        }
        setCurrentStep(STEPS.PRINT_SETTINGS);
        break;
      case STEPS.PRINT_SETTINGS:
        // Di sini, Anda akan memanggil API backend Anda untuk membuat transaksi QRIS
        // dan mendapatkan payload QRIS yang sebenarnya.
        try {
          // Contoh simulasi:
          // const response = await fetch('/api/create-qris-transaction', {
          //   method: 'POST',
          //   headers: { 'Content-Type': 'application/json' },
          //   body: JSON.stringify({
          //     fileName: uploadedFile.name,
          //     copies: printCopies,
          //     color: printColor,
          //     paperSize: paperSize,
          //     sides: printSides,
          //     amount: paymentAmount, // Kirim jumlah yang sudah dihitung
          //   }),
          // });
          // const data = await response.json();
          // if (response.ok) {
          //   setQrisPayload(data.qrCodePayload); // Asumsi backend mengembalikan payload QRIS
          //   // backend juga akan menyimpan informasi file dan generate unique ID untuk transaksi
          // } else {
          //   alert("Gagal membuat transaksi QRIS: " + (data.message || "Unknown error"));
          //   return; // Jangan lanjutkan jika gagal
          // }

          // Untuk simulasi tanpa backend:
          setQrisPayload("ContohPayloadQRISUntukPrintAndGo-" + Date.now()); // Payload QRIS dummy
          setCurrentStep(STEPS.PAYMENT_SUMMARY);

        } catch (error) {
          console.error("Error creating QRIS transaction:", error);
          alert("Terjadi kesalahan saat membuat transaksi pembayaran.");
        }
        break;
      case STEPS.PAYMENT_SUMMARY:
        // Di sini Anda akan menunggu callback/webhook dari payment gateway.
        // Setelah callback diterima dan status pembayaran success,
        // backend akan mengenerate kode cetak dan memberitahukannya kepada client (misalnya via WebSocket atau polling).
        // Untuk simulasi, kita langsung generate dan tampilkan kode:
        const code = generateRandomPrintCode();
        setGeneratedPrintCode(code.toString()); // Simpan sebagai string
        setCurrentStep(STEPS.PAYMENT_SUCCESS);
        break;
      default:
        break;
    }
  };

  const handleBack = () => {
    switch (currentStep) {
      case STEPS.UPLOAD_DOCUMENT:
        setCurrentStep(STEPS.INTRODUCTION);
        setUploadedFile(null); // Reset file saat kembali
        break;
      case STEPS.PRINT_SETTINGS:
        setCurrentStep(STEPS.UPLOAD_DOCUMENT);
        break;
      case STEPS.PAYMENT_SUMMARY:
        setCurrentStep(STEPS.PRINT_SETTINGS);
        setQrisPayload(null); // Reset QRIS payload saat kembali
        break;
      // Di halaman sukses, mungkin tidak ada tombol back atau kembali ke awal
      case STEPS.PAYMENT_SUCCESS:
        // setCurrentStep(STEPS.PAYMENT_SUMMARY); // Ini opsional, bisa juga langsung reset ke INTRODUCTION
        // Untuk alur mobile yang seamless, lebih baik kembali ke INTRO atau langsung "Pesan lagi"
        // setQrisPayload(null);
        // setGeneratedPrintCode(null);
        // setCurrentStep(STEPS.INTRODUCTION);
        break;
      default:
        break;
    }
  };

  // --- Render Setiap Langkah ---
  const renderStepContent = () => {
    switch (currentStep) {
      case STEPS.INTRODUCTION:
        return (
          <div className="flex flex-col items-center text-center p-6 sm:p-8">
            <img src="/logo.png" alt="Print & Go" className="w-40 h-40 sm:w-48 sm:h-48 mb-6" /> {/* Logo lebih besar dan responsif */}
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">Self-Service Printing</h1>
            <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-sm px-2">
              Selamat datang! Cetak dokumen jadi lebih mudah, cepat, dan praktis dengan layanan self-service printing. Mulai mencetak tanpa antrean lama dan tanpa repot.
            </p>
            <button onClick={handleNext} className="w-full max-w-xs bg-blue-600 text-white py-3 px-8 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
              Mulai Cetak
            </button>
          </div>
        );

      case STEPS.UPLOAD_DOCUMENT:
        return (
          <div className="flex flex-col items-center text-center p-4 sm:p-6 w-full">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Unggah dokumen Anda</h1>
            <div
              className="border-2 border-dashed border-gray-300 rounded-xl p-8 mb-6 w-full max-w-sm flex flex-col items-center justify-center cursor-pointer min-h-[180px] bg-white"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files[0]) {
                  setUploadedFile(e.dataTransfer.files[0]);
                }
              }}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <Upload className="text-blue-500 mb-4" size={48} />
              <p className="text-gray-600 text-sm mb-2">Pilih file atau seret & lepas di sini</p>
              <p className="text-xs text-gray-400">(PDF, DOCX, JPG)</p>
              <input
                id="fileInput"
                type="file"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files[0]) {
                    setUploadedFile(e.target.files[0]);
                  }
                }}
              />
            </div>
            {uploadedFile && (
              <div className="flex items-center justify-between space-x-2 bg-gray-100 p-3 rounded-lg mb-6 w-full max-w-sm">
                <div className="flex items-center space-x-2 overflow-hidden">
                  <FileText size={20} className="text-blue-500 flex-shrink-0" />
                  <span className="text-gray-800 text-sm truncate">{uploadedFile.name}</span>
                </div>
                <button onClick={() => setUploadedFile(null)} className="flex-shrink-0 p-1">
                  <XCircle size={18} className="text-red-500 hover:text-red-700" />
                </button>
              </div>
            )}
            <div className="flex w-full max-w-sm space-x-4">
              <button onClick={handleBack} className="flex-1 bg-gray-300 text-gray-800 py-3 rounded-full hover:bg-gray-400 transition-colors font-semibold">
                Kembali
              </button>
              <button onClick={handleNext} className="flex-1 bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition-colors font-semibold">
                Lanjut
              </button>
            </div>
          </div>
        );

      case STEPS.PRINT_SETTINGS:
        return (
          <div className="flex flex-col items-center p-4 sm:p-6 w-full">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">Pengaturan Cetak</h1>
            <div className="bg-white p-6 rounded-xl w-full max-w-md text-left space-y-6">
              {/* Jumlah Salinan */}
              <div>
                <label className="text-gray-700 text-lg font-medium mb-2 block">Jumlah salinan:</label>
                <div className="flex items-center justify-between border border-gray-300 rounded-full h-12">
                  <button
                    onClick={() => setPrintCopies(prev => Math.max(1, prev - 1))}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-l-full text-xl"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 text-black text-xl font-semibold">{printCopies}</span>
                  <button
                    onClick={() => setPrintCopies(prev => prev + 1)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-r-full text-xl"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Warna */}
              <div>
                <label className="text-gray-700 text-lg font-medium mb-2 block">Warna:</label>
                <div className="flex space-x-4">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      className="form-radio h-5 w-5 text-blue-600"
                      name="printColor"
                      value="hitamputih"
                      checked={printColor === 'hitamputih'}
                      onChange={(e) => setPrintColor(e.target.value)}
                    />
                    <span className="ml-2 text-black text-base">Hitam/Putih</span>
                  </label>
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      className="form-radio h-5 w-5 text-blue-600"
                      name="printColor"
                      value="warna"
                      checked={printColor === 'warna'}
                      onChange={(e) => setPrintColor(e.target.value)}
                    />
                    <span className="ml-2 text-black text-base">Warna</span>
                  </label>
                </div>
              </div>

              {/* Ukuran Kertas */}
              <div>
                <label className="text-gray-700 text-lg font-medium mb-2 block">Ukuran Kertas:</label>
                <select
                  value={paperSize}
                  onChange={(e) => setPaperSize(e.target.value)}
                  className="bg-gray-200 border border-gray-300 rounded-full px-5 py-2 w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                >
                  <option value="A4">A4</option>
                  <option value="F4">F4</option>
                  <option value="Letter">Letter</option>
                </select>
              </div>

              {/* Sisi Cetak */}
              <div>
                <label className="text-gray-700 text-lg font-medium mb-2 block">Sisi cetak:</label>
                <div className="flex space-x-4">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      className="form-radio h-5 w-5 text-blue-600"
                      name="printSides"
                      value="1 sisi"
                      checked={printSides === '1 sisi'}
                      onChange={(e) => setPrintSides(e.target.value)}
                    />
                    <span className="ml-2 text-black text-base">1 sisi</span>
                  </label>
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      className="form-radio h-5 w-5 text-blue-600"
                      name="printSides"
                      value="2 sisi"
                      checked={printSides === '2 sisi'}
                      onChange={(e) => setPrintSides(e.target.value)}
                    />
                    <span className="ml-2 text-black text-base">2 sisi</span>
                  </label>
                </div>
              </div>
            </div> {/* End of print settings box */}

            <div className="flex w-full max-w-md space-x-4 mt-8">
              <button onClick={handleBack} className="flex-1 bg-gray-300 text-gray-800 py-3 rounded-full hover:bg-gray-400 transition-colors font-semibold">
                Kembali
              </button>
              <button onClick={handleNext} className="flex-1 bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition-colors font-semibold">
                Lanjut ke Pembayaran
              </button>
            </div>
          </div>
        );

      case STEPS.PAYMENT_SUMMARY:
        return (
          <div className="flex flex-col items-center text-center p-4 sm:p-6 w-full">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Ringkasan Pembayaran</h1>
            <div className="bg-white p-6 rounded-xl w-full max-w-sm text-left space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <FileText size={24} className="text-blue-500" />
                <span className="text-lg font-medium text-gray-800 truncate">{uploadedFile?.name || 'Nama File'}</span>
              </div>

              {/* QRIS Code */}
              {qrisPayload ? (
                <div className="flex flex-col items-center mb-4">
                  <QRCodeSVG
                    value={qrisPayload} // Payload QRIS dari backend
                    size={200} // Ukuran QR code
                    level={"H"}
                  />
                  <p className="text-gray-600 text-sm mt-2">Pindai QR ini untuk membayar</p>
                </div>
              ) : (
                <div className="text-center text-red-500 mb-4">QRIS tidak tersedia. Silakan coba lagi.</div>
              )}

              <div className="space-y-2">
                <div className="flex justify-between text-gray-700 text-base">
                  <span>Biaya layanan</span>
                  <span>Rp {serviceFee.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-700 text-base">
                  <span>{printColor === 'hitamputih' ? 'Hitam/Putih' : 'Warna'} ({printSides})</span>
                  <span>Rp {(printColor === 'hitamputih' ? bwPricePerSheet : colorPricePerSheet).toLocaleString('id-ID')} / lembar</span>
                </div>
                <div className="flex justify-between text-gray-700 text-base">
                    <span>Jumlah Salinan</span>
                    <span>{printCopies} lembar</span>
                </div>
              </div>
              <div className="border-t border-gray-300 pt-4 mt-4 flex justify-between font-bold text-xl text-black">
                <span>Total Pembayaran</span>
                <span>Rp {paymentAmount.toLocaleString('id-ID')}</span>
              </div>
            </div> {/* End of payment summary box */}

            <div className="flex w-full max-w-sm space-x-4 mt-8">
              <button onClick={handleBack} className="flex-1 bg-gray-300 text-gray-800 py-3 rounded-full hover:bg-gray-400 transition-colors font-semibold">
                Kembali
              </button>
              <button onClick={handleNext} className="flex-1 bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition-colors font-semibold">
                Konfirmasi Pembayaran
              </button>
            </div>
          </div>
        );

      case STEPS.PAYMENT_SUCCESS:
        return (
          <div className="flex flex-col items-center text-center p-4 sm:p-6 w-full">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Pembayaran Berhasil!</h1>
            <div className="bg-white p-6 rounded-xl w-full max-w-sm text-left space-y-4">
              <div className="flex flex-col items-center justify-center space-y-2 text-green-600 font-semibold mb-4">
                <CheckCircle size={48} />
                <span className="text-xl">Pembayaran berhasil!</span>
              </div>

              <p className="text-gray-700 text-center mb-2 text-base">Kode cetak Anda:</p>
              <div className="bg-blue-50 p-4 rounded-lg flex justify-center items-center mb-6">
                <span className="text-5xl sm:text-6xl font-extrabold text-blue-600 tracking-wider">
                  {generatedPrintCode || 'XXXXXX'}
                </span>
              </div>
              <p className="text-gray-700 text-center text-sm">
                Masukkan kode ini ke mesin printer untuk memulai pencetakan.
              </p>

              {/* Bagian ringkasan harga tetap ada di bawah seperti di Figma */}
              <div className="border-t border-gray-300 pt-4 mt-4 space-y-2">
                <div className="flex justify-between text-gray-700 text-sm">
                  <span>Biaya layanan</span>
                  <span>Rp {serviceFee.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-700 text-sm">
                  <span>{printColor === 'hitamputih' ? 'Hitam/Putih' : 'Warna'} ({printSides})</span>
                  <span>Rp {(printColor === 'hitamputih' ? bwPricePerSheet : colorPricePerSheet).toLocaleString('id-ID')} / lembar</span>
                </div>
                <div className="flex justify-between text-gray-700 text-sm">
                    <span>Jumlah Salinan</span>
                    <span>{printCopies} lembar</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-black pt-2">
                  <span>Total Pembayaran</span>
                  <span>Rp {paymentAmount.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div> {/* End of payment success box */}

            <div className="flex w-full max-w-sm space-x-4 mt-8">
              <button
                onClick={() => {
                  // Reset semua state untuk memulai alur dari awal
                  setUploadedFile(null);
                  setPrintCopies(1);
                  setPrintColor('hitamputih');
                  setPaperSize('A4');
                  setPrintSides('1 sisi');
                  setQrisPayload(null);
                  setGeneratedPrintCode(null);
                  setCurrentStep(STEPS.INTRODUCTION);
                }}
                className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition-colors font-semibold"
              >
                Cetak Dokumen Lain
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    // Body utama yang menghilangkan kotak putih dan langsung mengisi layar
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      {/* Konten tiap langkah kini langsung di dalam body, tanpa box tambahan */}
      {renderStepContent()}
    </div>
  );
}