// app/layout.tsx
import * as React from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Ini bagian yang selalu tampil */}
        <header className="p-4 bg-black text-white text-center">Print & Go</header>

        {/* Ini konten halaman seperti Login / SignUp */}
        <main>{children}</main>

        <footer className="p-4 text-center text-gray-600">© 2025 Print & Go</footer>
      </body>
    </html>
  );
}
