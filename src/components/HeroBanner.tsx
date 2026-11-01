'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';

export default function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0d121c] via-[#121826] to-[#0a0d14] border border-amber-500/20 p-6 sm:p-10 lg:p-12 shadow-2xl">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Text & Hero CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 w-fit mb-4">
            <div className="w-5 h-5 rounded-full overflow-hidden bg-black/40 border border-amber-500/30 flex items-center justify-center p-0.5 shrink-0">
              <Image
                src="/logo.png"
                alt="Logo"
                width={20}
                height={20}
                className="object-contain w-full h-full"
              />
            </div>
            <span className="text-xs font-semibold text-amber-300 tracking-wide uppercase">
              Web Edukasi Catur Modern • 100% Gratis
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-5xl font-serif font-extrabold text-white leading-tight tracking-tight">
            Every Move <br />
            <span className="gold-gradient-text">Shapes Your Future.</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
            Pikirkan. Rencanakan. Eksekusi. Dari orang yang belum tahu cara gerak bidak, hingga menguasai pembukaan papan dan taktik mematikan para Grandmaster.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/dasar"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-gray-950 font-bold text-sm transition-all duration-200 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Mulai Belajar Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/pembukaan"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#141a27] hover:bg-[#1a2335] border border-amber-500/25 hover:border-amber-400/50 text-white font-medium text-sm transition-all duration-200 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Jelajahi Pembukaan</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Visual King Piece with Golden Halo (Inspired by Reference) */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* Glowing Golden Ring */}
            <div className="absolute inset-2 rounded-full border border-amber-400/30 animate-[spin_20s_linear_infinite] shadow-[0_0_40px_rgba(245,158,11,0.2)]" />
            <div className="absolute inset-6 rounded-full border border-dashed border-amber-500/20 animate-[spin_30s_linear_infinite_reverse]" />
            <div className="absolute inset-0 bg-radial from-amber-500/20 via-transparent to-transparent rounded-full blur-xl" />

            {/* Stylized King Chess Piece */}
            <div className="relative z-10 flex flex-col items-center select-none transform hover:scale-105 transition-transform duration-500">
              <svg
                viewBox="0 0 100 120"
                className="w-36 h-44 drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Cross on Crown */}
                <path d="M47 8 H53 V18 H47 Z" fill="#d4af37" />
                <path d="M43 11 H57 V15 H43 Z" fill="#d4af37" />
                {/* Crown Head */}
                <path
                  d="M32 24 C32 18 68 18 68 24 C68 28 62 30 50 30 C38 30 32 28 32 24 Z"
                  fill="url(#goldGrad)"
                />
                <circle cx="50" cy="22" r="3" fill="#fff" opacity="0.6" />
                {/* Upper Body */}
                <path
                  d="M36 30 C34 46 32 58 28 72 C40 76 60 76 72 72 C68 58 66 46 64 30 Z"
                  fill="url(#bodyGrad)"
                  stroke="#d4af37"
                  strokeWidth="1.5"
                />
                {/* Middle Ring */}
                <path
                  d="M26 72 C26 70 74 70 74 72 C74 76 66 80 50 80 C34 80 26 76 26 72 Z"
                  fill="url(#goldGrad)"
                />
                {/* Base Pedestal */}
                <path
                  d="M22 84 C22 80 78 80 78 84 L82 104 C82 108 18 108 18 104 Z"
                  fill="url(#bodyGrad)"
                  stroke="#d4af37"
                  strokeWidth="1.5"
                />
                {/* Base Bottom Trim */}
                <path
                  d="M14 104 C14 100 86 100 86 104 C86 112 14 112 14 104 Z"
                  fill="url(#goldGrad)"
                />

                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fef08a" />
                    <stop offset="0.5" stopColor="#f59e0b" />
                    <stop offset="1" stopColor="#b45309" />
                  </linearGradient>
                  <linearGradient id="bodyGrad" x1="20" y1="20" x2="80" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#283244" />
                    <stop offset="0.5" stopColor="#141a27" />
                    <stop offset="1" stopColor="#0a0d14" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-[10px] tracking-widest uppercase font-serif text-amber-300/80 mt-1">
                KOBRAA CHESS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
