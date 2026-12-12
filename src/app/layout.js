import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// Bootstrap 5 CSS
import "bootstrap/dist/css/bootstrap.min.css";
// Bootstrap Icons CSS
import "bootstrap-icons/font/bootstrap-icons.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SIMDAM - Sistem Informasi Manajemen Data Mahasiswa",
  description: "Dashboard admin untuk manajemen data mahasiswa, jurusan, mata kuliah, dan nilai.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {children}
        {/* Bootstrap 5 JS Bundle - dimuat di sisi klien saja */}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
