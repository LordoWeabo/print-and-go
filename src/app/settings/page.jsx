// app/settings/page.jsx
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Plus, X, RefreshCw, Save, Printer, Usb, CheckCircle, Wifi } from 'lucide-react'; // Tambahkan ikon CheckCircle, Wifi
import Header from '../../components/Header';

export default function SettingsPage() {
  const [bwPrice, setBwPrice] = useState('');
  const [colorPrice, setColorPrice] = useState('');
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // State untuk manajemen printer
  const [detectedPrinters, setDetectedPrinters] = useState([]);
  const [isSearchingPrinters, setIsSearchingPrinters] = useState(false);
  const [searchPrinterStatus, setSearchPrinterStatus] = useState('');
  const [selectedPaperSize, setSelectedPaperSize] = useState('A4'); // Default A4

  // State baru untuk printer yang terkoneksi
  const [connectedPrinter, setConnectedPrinter] = useState(null); // Menyimpan objek printer yang terkoneksi

  // Dummy data untuk harga yang sudah tersimpan
  const savedPrices = {
    bw: '500',
    color: '1500',
  };

  useEffect(() => {
    setBwPrice(savedPrices.bw);
    setColorPrice(savedPrices.color);
    // Di sini, Anda bisa mencoba memuat printer yang terakhir terkoneksi dari local storage atau API
    // const lastConnected = localStorage.getItem('lastConnectedPrinter');
    // if (lastConnected) {
    //   setConnectedPrinter(JSON.parse(lastConnected));
    // }
  }, []);

  const handleSaveSettings = () => {
    console.log('Harga Black & White:', bwPrice);
    console.log('Harga Color:', colorPrice);
    console.log('Ukuran Kertas Terpilih:', selectedPaperSize);
    console.log('Printer Terkoneksi:', connectedPrinter);

    // Di sini Anda bisa mengirim data ke API Anda, termasuk printer yang terkoneksi
    // Misalnya, menyimpan ID printer yang terkoneksi untuk sesi berikutnya
    // if (connectedPrinter) {
    //   localStorage.setItem('lastConnectedPrinter', JSON.stringify(connectedPrinter));
    // }

    setSettingsSaved(true);
    setShowPopup(true);
    setTimeout(() => {
      setSettingsSaved(false);
      setShowPopup(false);
    }, 3000);
  };

  // Fungsi simulasi untuk mencari printer yang terhubung
  const handleSearchPrinters = useCallback(async () => {
    setIsSearchingPrinters(true);
    setSearchPrinterStatus('Mencari printer yang terhubung...');
    setDetectedPrinters([]);

    try {
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Simulasi hasil deteksi printer
      const newPrinters = [
        { id: 'usb-1234', name: 'Canon G3010', status: 'Online', type: 'USB' },
        { id: 'network-5678', name: 'Epson L3110', status: 'Online', type: 'Network' },
        { id: 'bluetooth-9012', name: 'HP DeskJet 2130', status: 'Offline', type: 'Bluetooth' },
        { id: 'usb-4321', name: 'Brother HL-L2370DW', status: 'Online', type: 'USB' },
      ];
      setDetectedPrinters(newPrinters);
      setSearchPrinterStatus('Pencarian selesai.');
    } catch (error) {
      console.error("Error searching printers:", error);
      setSearchPrinterStatus('Terjadi kesalahan saat mencari printer.');
    } finally {
      setIsSearchingPrinters(false);
      setTimeout(() => setSearchPrinterStatus(''), 5000);
    }
  }, []);

  // Fungsi untuk mensimulasikan koneksi printer
  const handleConnectPrinter = (printer) => {
    if (printer.status === 'Online') {
      setConnectedPrinter(printer);
      alert(`Berhasil terkoneksi dengan ${printer.name}!`);
      console.log('Printer terkoneksi:', printer);
    } else {
      alert(`Tidak dapat terkoneksi dengan ${printer.name}. Printer sedang offline.`);
      setConnectedPrinter(null);
    }
  };


  return (
    <div className="flex flex-col h-screen bg-white text-black">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Pengaturan</h1>

        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Harga Cetak</h2>

          <div className="mb-6">
            <label htmlFor="bwPrice" className="block text-gray-600 text-lg font-semibold mb-2">Harga Cetak Black & White (per halaman)</label>
            <input
              type="number"
              id="bwPrice"
              name="bwPrice"
              value={bwPrice}
              onChange={(e) => setBwPrice(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              placeholder="Masukkan harga"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="colorPrice" className="block text-gray-600 text-lg font-semibold mb-2">Harga Cetak Warna (per halaman)</label>
            <input
              type="number"
              id="colorPrice"
              name="colorPrice"
              value={colorPrice}
              onChange={(e) => setColorPrice(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              placeholder="Masukkan harga"
            />
          </div>

          {/* Bagian Pilihan Ukuran Kertas */}
          <h2 className="text-2xl font-semibold text-gray-700 mt-12 mb-6">Pilihan Ukuran Kertas</h2>
          <div className="mb-6">
            <label htmlFor="paperSize" className="block text-gray-600 text-lg font-semibold mb-2">Ukuran Kertas Default</label>
            <select
              id="paperSize"
              name="paperSize"
              value={selectedPaperSize}
              onChange={(e) => setSelectedPaperSize(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg bg-white"
            >
              <option value="A4">A4 (210 x 297 mm)</option>
              <option value="F4">F4/Legal (215.9 x 330.2 mm)</option>
              <option value="Letter">Letter (215.9 x 279.4 mm)</option>
              <option value="A3">A3 (297 x 420 mm)</option>
              <option value="Custom">Kustom...</option>
            </select>
          </div>

          <button
            onClick={handleSaveSettings}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-md flex items-center justify-center mt-8"
          >
            <Save size={20} className="mr-2" /> Simpan Pengaturan
          </button>

          {/* Popup Notifikasi Save */}
          {showPopup && (
            <div className={`fixed top-4 right-4 p-4 rounded-md shadow-lg transition-opacity duration-300 ${settingsSaved ? 'bg-green-500 text-white opacity-100' : 'bg-red-500 text-white opacity-0'}`}>
              Pengaturan berhasil disimpan!
            </div>
          )}

          {/* Bagian Pencarian Printer yang Terhubung (Simulasi) */}
          <h2 className="text-2xl font-semibold text-gray-700 mt-12 mb-6">Printer yang Terhubung</h2>
          <p className="text-gray-700 mb-4">
            Klik tombol di bawah untuk mencari printer yang terhubung ke komputer ini (USB, Jaringan, dll.).
            <br />
            (Catatan: Fitur ini memerlukan aplikasi pendukung lokal untuk deteksi printer secara nyata.)
          </p>
          <button
            onClick={handleSearchPrinters}
            disabled={isSearchingPrinters}
            className={`w-full py-3 px-6 rounded-lg text-lg font-semibold shadow-md flex items-center justify-center transition-colors duration-200 ${isSearchingPrinters ? 'bg-gray-400 text-gray-700 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700'}`}
          >
            {isSearchingPrinters ? (
              <>
                <Printer size={20} className="mr-2 animate-spin" /> Mencari Printer...
              </>
            ) : (
              <>
                <Printer size={20} className="mr-2" /> Cari Printer
              </>
            )}
          </button>
          {searchPrinterStatus && (
            <p className={`mt-3 text-center ${searchPrinterStatus.includes('selesai') ? 'text-green-600' : 'text-red-600'}`}>
              {searchPrinterStatus}
            </p>
          )}

          {/* Menampilkan Printer yang Terkoneksi Saat Ini */}
          {connectedPrinter && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md flex items-center justify-between shadow-sm">
              <div className="flex items-center">
                <CheckCircle size={24} className="text-blue-600 mr-3" />
                <div>
                  <p className="text-blue-800 font-semibold">Terkoneksi ke Printer:</p>
                  <p className="text-blue-700">{connectedPrinter.name} (ID: {connectedPrinter.id})</p>
                </div>
              </div>
              {connectedPrinter.type === 'USB' && <Usb size={20} className="text-blue-500" />}
              {connectedPrinter.type === 'Network' && <Wifi size={20} className="text-blue-500" />}
            </div>
          )}

          {/* Daftar Printer yang Terdeteksi */}
          {detectedPrinters.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Daftar Printer:</h3>
              <ul className="bg-gray-100 p-4 rounded-md border border-gray-200">
                {detectedPrinters.map(printer => (
                  <li key={printer.id} className="flex items-center justify-between py-2 border-b last:border-b-0 border-gray-200">
                    <div className="flex items-center">
                      <Printer size={20} className="mr-3 text-gray-600" />
                      <span className="text-gray-800 font-medium">{printer.name}</span>
                      <span className={`ml-2 text-sm font-semibold ${printer.status === 'Online' ? 'text-green-600' : 'text-red-600'}`}>
                        ({printer.status})
                      </span>
                    </div>
                    {/* Tombol Koneksikan */}
                    <button
                      onClick={() => handleConnectPrinter(printer)}
                      disabled={printer.status !== 'Online' || connectedPrinter?.id === printer.id} // Disable jika offline atau sudah terkoneksi
                      className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200
                        ${printer.status === 'Online' && connectedPrinter?.id !== printer.id
                          ? 'bg-blue-500 text-white hover:bg-blue-600'
                          : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        }`}
                    >
                      {connectedPrinter?.id === printer.id ? 'Terkoneksi' : 'Koneksikan'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}