'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  BookOpen, 
  Sword, 
  Flame, 
  Puzzle as PuzzleIcon, 
  Crown,
  Trophy,
  Sparkles
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/dasar', label: 'Dasar', icon: BookOpen, badge: 'Nol' },
  { href: '/pembukaan', label: 'Pembukaan', icon: Sword, badge: 'Hot' },
  { href: '/taktik', label: 'Taktik', icon: Flame },
  { href: '/puzzle', label: 'Latihan', icon: PuzzleIcon },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col w-20 lg:w-64 shrink-0 border-r border-amber-500/15 bg-[#090c13]/90 backdrop-blur-xl h-screen sticky top-0 z-40 transition-all duration-300">
        {/* Brand Header */}
        <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-amber-500/10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#101420] border border-amber-500/30 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform p-0.5">
              <Image
                src="/logo.png"
                alt="Kobraa Chess"
                width={40}
                height={40}
                className="object-contain w-full h-full rounded-lg"
                priority
              />
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="font-serif font-bold text-lg tracking-wide text-white group-hover:text-amber-400 transition-colors">
                Kobraa<span className="text-amber-400">Chess</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-amber-500/70 font-semibold">
                Grandmaster Path
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-6 px-3 lg:px-4 space-y-2 overflow-y-auto">
          <div className="hidden lg:block px-3 mb-2 text-[11px] font-semibold tracking-wider uppercase text-gray-400">
            Menu Utama
          </div>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-center lg:justify-between px-3 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/20 to-amber-500/5 text-amber-400 border border-amber-500/30 shadow-md shadow-amber-500/5'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-amber-400' : 'text-gray-400'}`} />
                  <span className="hidden lg:inline text-sm font-medium tracking-wide">
                    {item.label}
                  </span>
                </div>

                {item.badge && (
                  <span className="hidden lg:inline text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {item.badge}
                  </span>
                )}

                {/* Subtle active indicator bar */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-400 rounded-r-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Widget (Desktop) */}
        <div className="hidden lg:block p-4 border-t border-amber-500/10">
          <div className="p-3.5 rounded-xl bg-gradient-to-b from-[#141a28] to-[#0f1420] border border-amber-500/20 text-center">
            <Sparkles className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-white">100% Bebas Akses</p>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Tanpa login & gratis untuk semua tingkatan.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION DOCK (Responsive ala screenshot!) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#090d16]/95 backdrop-blur-xl border-t border-amber-500/20 px-3 py-2">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'text-amber-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400 scale-110' : 'text-gray-400'} transition-transform`} />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-amber-400 rounded-full" />
                  )}
                </div>
                <span className="text-[11px] font-medium mt-1">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
