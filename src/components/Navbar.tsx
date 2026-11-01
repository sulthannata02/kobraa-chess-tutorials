'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bell, Crown, Flame, Award, BookOpen } from 'lucide-react';
import { getStoredProgress, UserProgress } from '@/utils/storage';

export default function Navbar() {
  const [progress, setProgress] = useState<UserProgress>({
    completedLessons: [],
    solvedPuzzles: [],
    totalXp: 0,
  });

  useEffect(() => {
    setProgress(getStoredProgress());

    const handleUpdate = () => {
      setProgress(getStoredProgress());
    };

    window.addEventListener('kobraa-progress-updated', handleUpdate);
    return () => window.removeEventListener('kobraa-progress-updated', handleUpdate);
  }, []);

  // Calculate dynamic estimated ELO based on achievements
  const estimatedRating = 1200 + progress.completedLessons.length * 25 + progress.solvedPuzzles.length * 30;

  return (
    <header className="sticky top-0 z-30 w-full bg-[#07090e]/80 backdrop-blur-md border-b border-amber-500/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
      {/* Greeting and Tagline */}
      <div className="flex items-center gap-3">
        <Link href="/" className="md:hidden flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-[#101420] border border-amber-500/30 flex items-center justify-center shadow-md p-0.5">
            <Image
              src="/logo.png"
              alt="Kobraa Chess"
              width={36}
              height={36}
              className="object-contain w-full h-full rounded-lg"
              priority
            />
          </div>
        </Link>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xs sm:text-sm font-medium text-gray-300">
              Halo, Calon Master
            </h1>
            <Crown className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-sm sm:text-base font-serif font-bold text-white tracking-wide">
            Kobraa Chess Tutorial
          </p>
        </div>
      </div>

      {/* User Stats Badges (Zero Auth, 100% Client-driven) */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Rating Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121722] border border-amber-500/20 text-xs shadow-inner">
          <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <div className="flex items-center gap-1">
            <span className="text-gray-400 hidden sm:inline text-[11px]">Rating:</span>
            <span className="font-bold text-amber-300">{estimatedRating}</span>
          </div>
        </div>

        {/* XP Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 to-amber-500/5 border border-amber-500/30 text-xs">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-semibold text-amber-300">{progress.totalXp} XP</span>
        </div>

        {/* Quick Help / Info Pill */}
        <Link
          href="/dasar"
          className="hidden sm:flex items-center gap-1 text-xs text-gray-300 hover:text-amber-400 transition-colors px-2 py-1"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Materi Dasar</span>
        </Link>
      </div>
    </header>
  );
}
