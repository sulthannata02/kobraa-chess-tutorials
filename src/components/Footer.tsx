import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Crown } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full mt-16 pb-24 md:pb-12 pt-8 border-t border-amber-500/10 text-center">
      {/* Brand Logo in Footer */}
      <div className="flex justify-center mb-4">
        <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#101420] border border-amber-500/30 flex items-center justify-center p-1 shadow-lg shadow-amber-500/10 hover:scale-105 transition-transform">
          <Image
            src="/logo.png"
            alt="Kobraa Chess Logo"
            width={48}
            height={48}
            className="object-contain w-full h-full rounded-xl"
          />
        </div>
      </div>

      {/* Golden Laurel Wreath Quote (Matching Reference Image) */}
      <div className="flex flex-col items-center justify-center mb-6">
        <div className="flex items-center gap-3 text-amber-400/80">
          <svg className="w-6 h-6 rotate-180" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" opacity="0.3" />
            <path d="M7 10c0-1.66 1.34-3 3-3 .24 0 .47.03.69.08C9.69 7.63 9 8.73 9 10c0 1.66 1.34 3 3 3 .24 0 .47-.03.69-.08C11.69 13.63 11 14.73 11 16c0 1.66 1.34 3 3 3s3-1.34 3-3c0-.24-.03-.47-.08-.69.55-1 1.08-1.31 1.08-2.31 0-1.66-1.34-3-3-3-.24 0-.47.03-.69.08C13.69 9.63 13 8.73 13 7c0-1.66-1.34-3-3-3S7 5.34 7 7v3z" />
          </svg>
          <p className="font-serif italic text-sm sm:text-base text-gray-300">
            Discipline today, <span className="text-amber-400 font-semibold">freedom tomorrow.</span>
          </p>
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10c0-1.66 1.34-3 3-3 .24 0 .47.03.69.08C9.69 7.63 9 8.73 9 10c0 1.66 1.34 3 3 3 .24 0 .47-.03.69-.08C11.69 13.63 11 14.73 11 16c0 1.66 1.34 3 3 3s3-1.34 3-3c0-.24-.03-.47-.08-.69.55-1 1.08-1.31 1.08-2.31 0-1.66-1.34-3-3-3-.24 0-.47.03-.69.08C13.69 9.63 13 8.73 13 7c0-1.66-1.34-3-3-3S7 5.34 7 7v3z" />
          </svg>
        </div>
        <Crown className="w-4 h-4 text-amber-500/50 mt-1" />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400 mb-4">
        <Link href="/dasar" className="hover:text-amber-300 transition-colors">
          Dasar Catur
        </Link>
        <Link href="/pembukaan" className="hover:text-amber-300 transition-colors">
          Koleksi Pembukaan
        </Link>
        <Link href="/taktik" className="hover:text-amber-300 transition-colors">
          Trik & Taktik
        </Link>
        <Link href="/puzzle" className="hover:text-amber-300 transition-colors">
          Latihan Interaktif
        </Link>
      </div>

      <p className="text-[11px] text-gray-400">
        © 2026 Kobraa Chess. Dibuat dengan cinta untuk para pegiat catur Indonesia.
      </p>
    </footer>
  );
}
