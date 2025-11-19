// app/layout.js
import './globals.css'; // Pastikan path ini benar jika Anda memiliki file CSS global

export const metadata = {
  title: 'Print & Go App', // Judul default aplikasi Anda
  description: 'Aplikasi self-service printing',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}