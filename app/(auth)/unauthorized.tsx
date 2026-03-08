"use client";

import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react"; // Menggunakan lucide-react untuk ikon profesional

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-200 text-center">
        {/* Ikon Akses Ditolak */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
          <ShieldAlert className="w-10 h-10 text-red-600" />
        </div>

        {/* Judul Halaman */}
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Akses Terbatas
        </h1>

        {/* Pesan Informatif */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          Maaf, halaman ini hanya dapat diakses oleh **petugas desa** yang
          berwenang. Hubungi administrator untuk informasi lebih lanjut jika
          Anda merasa memiliki hak akses.
        </p>

        {/* Garis Pemisah Visual */}
        <div className="border-t border-gray-100 pt-8">
          {/* Tombol Navigasi Kembali */}
          <Link
            href="/login"
            className="inline-flex items-center justify-center space-x-2 w-full py-3 px-4 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-md transition-all shadow-sm focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          >
            <ArrowLeft size={18} />
            <span>Kembali ke Login</span>
          </Link>
        </div>

        {/* Footer Info */}
        <p className="mt-6 text-xs text-gray-400">
          ID Sesi Anda telah tercatat dalam sistem log keamanan desa.
        </p>
      </div>
    </div>
  );
}
