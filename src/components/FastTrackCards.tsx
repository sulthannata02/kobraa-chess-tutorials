'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Sword, CheckCircle, Sparkles, Zap } from 'lucide-react';

export default function FastTrackCards() {
  return (
    <section className="w-full my-6">
      <div className="flex items-center justify-between mb-4 px-1">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400/90 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Pilih Jalur Belajarmu
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-0.5">
            Mau Mulai Dari Mana Hari Ini?
          </h2>
        </div>
        <span className="text-xs text-gray-400 hidden sm:inline">
          Bisa beralih kapan saja tanpa batas
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {/* TRACK 1: UNTUK YANG BELUM NGERTI APA-APA (DARI NOL) */}
        <div className="relative group rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#131a28] via-[#0d121c] to-[#0a0d14] border border-amber-500/25 hover:border-amber-400/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-44 h-44 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider font-bold text-amber-400/90 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                  Level 1 • Pemula Nol
                </span>
              </div>
              <span className="text-[11px] text-gray-400">7 Bab Terstruktur</span>
            </div>

            <h3 className="text-xl font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
              Mulai Dari Nol (Belum Paham Catur)
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
              Khusus untuk kamu yang belum tahu apa-apa: cara melangkah tiap bidak, nilai perwira, aturan rokade, en-passant, sampai beda skak dan skakmat.
            </p>

            <ul className="mt-4 space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Pola langkah 6 bidak (Pion s/d Raja)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Aturan spesial: Rokade & En Passant</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Papan interaktif coba gerak langsung</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
            <span className="text-[11px] text-gray-400">Estimasi: ~25 Menit</span>
            <Link
              href="/dasar"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-amber-500/20 group-hover:translate-x-1"
            >
              <span>Mulai Belajar Dasar</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* TRACK 2: SUDAH BISA GERAK TAPI MASIH CUPU (LANGSUNG PEMBUKAAN & TAKTIK) */}
        <div className="relative group rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#1a1c29] via-[#101320] to-[#0a0d14] border border-amber-400/40 hover:border-amber-400/70 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/15 flex flex-col justify-between overflow-hidden">
          {/* Badge Rekomendasi */}
          <div className="absolute top-3 right-3">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-amber-200 bg-gradient-to-r from-amber-600 to-amber-700 px-2.5 py-0.5 rounded-full shadow border border-amber-300/30 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-300 fill-amber-300" />
              Fast Track
            </span>
          </div>

          {/* Background subtle glow */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-44 h-44 bg-amber-500/15 rounded-full blur-3xl group-hover:bg-amber-500/25 transition-all" />

          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                <Sword className="w-5 h-5" />
              </div>
              <span className="text-xs uppercase tracking-wider font-bold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/30">
                Level 2 • Sudah Bisa Gerak
              </span>
            </div>

            <h3 className="text-xl font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
              Langsung ke Pembukaan & Taktik
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
              Sudah paham cara jalan bidak tapi sering kena bantai di awal? Lewati dasar dan langsung kuasai opening populer dan taktik mematikan.
            </p>

            <ul className="mt-4 space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>29 Kategori &amp; 148 Pembukaan + Variasi Lengkap</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Sicilia, Ruy Lopez, Italia, Queen&apos;s Gambit, India Raja, dll.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>500 Indeks Kode ECO + Contoh Partai Grandmaster</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
            <span className="text-[11px] text-gray-400">Referensi Buku Pintar</span>
            <Link
              href="/pembukaan"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-gray-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-amber-500/30 group-hover:translate-x-1"
            >
              <span>Pelajari Pembukaan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
