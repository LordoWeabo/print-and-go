// app/insight/page.jsx
"use client";

import React from 'react';
import Header from '../../components/Header';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function InsightPage() {
  // Dummy Data for Print History
  const printHistory = [
    { id: 1, date: '2024-05-01', filename: 'Dokumen Penting.pdf', pages: 10, type: 'Black & White', cost: 'Rp 5.000' },
    { id: 2, date: '2024-05-03', filename: 'Laporan Proyek.docx', pages: 25, type: 'Color', cost: 'Rp 37.500' },
    { id: 3, date: '2024-05-05', filename: 'Foto Liburan.jpg', pages: 2, type: 'Color', cost: 'Rp 3.000' },
    { id: 4, date: '2024-05-08', filename: 'Materi Kuliah.pptx', pages: 40, type: 'Black & White', cost: 'Rp 20.000' },
    { id: 5, date: '2024-05-10', filename: 'Invoice.pdf', pages: 1, type: 'Black & White', cost: 'Rp 500' },
    { id: 6, date: '2024-05-12', filename: 'Desain Baru.ai', pages: 5, type: 'Color', cost: 'Rp 7.500' },
    { id: 7, date: '2024-05-15', filename: 'Resume.pdf', pages: 1, type: 'Black & White', cost: 'Rp 500' },
    { id: 8, date: '2024-05-18', filename: 'Proposal Bisnis.pdf', pages: 15, type: 'Color', cost: 'Rp 22.500' },
    { id: 9, date: '2024-05-20', filename: 'Skripsi Bab 1.docx', pages: 30, type: 'Black & White', cost: 'Rp 15.000' },
    { id: 10, date: '2024-05-22', filename: 'Flyer Acara.png', pages: 1, type: 'Color', cost: 'Rp 1.500' },
  ];

  // Dummy Data for Revenue Chart (contoh bulanan)
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
    datasets: [
      {
        label: 'Pendapatan (Rp Juta)',
        data: [15, 22, 18, 25, 30, 28],
        fill: false,
        backgroundColor: 'rgb(75, 192, 192)',
        borderColor: 'rgba(75, 192, 192, 0.8)',
        tension: 0.1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Pendapatan Bulanan',
      },
    },
    scales: {
        y: {
            beginAtZero: true,
            title: {
                display: true,
                text: 'Pendapatan (Juta Rp)'
            }
        },
        x: {
            title: {
                display: true,
                text: 'Bulan'
            }
        }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white text-black">
      <Header />
      <main className="flex-1 p-8 overflow-y-auto bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Insight Cetak</h1>

        {/* Bagian Chart Revenue */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Grafik Pendapatan</h2>
          <div className="relative h-96"> {/* Tambahkan tinggi agar grafik terlihat */}
            <Line data={revenueData} options={chartOptions} />
          </div>
        </div>

        {/* Bagian Print History */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Riwayat Cetak</h2>
          {printHistory.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200 text-gray-600 uppercase text-sm leading-normal">
                    <th className="py-3 px-6 text-left">Tanggal</th>
                    <th className="py-3 px-6 text-left">Nama File</th>
                    <th className="py-3 px-6 text-center">Halaman</th>
                    <th className="py-3 px-6 text-left">Jenis</th>
                    <th className="py-3 px-6 text-right">Biaya</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-base font-light">
                  {printHistory.map((item) => (
                    <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-6 text-left whitespace-nowrap">{item.date}</td>
                      <td className="py-3 px-6 text-left">{item.filename}</td>
                      <td className="py-3 px-6 text-center">{item.pages}</td>
                      <td className="py-3 px-6 text-left">{item.type}</td>
                      <td className="py-3 px-6 text-right">{item.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600 text-center py-4">Belum ada riwayat cetak.</p>
          )}
        </div>
      </main>
    </div>
  );
}