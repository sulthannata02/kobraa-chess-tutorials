'use client';

import React, { useState, useEffect } from 'react';
import { TrendingUp, Crosshair, BookOpen, Star } from 'lucide-react';
import { getStoredProgress, UserProgress } from '@/utils/storage';
import { LESSONS } from '@/data/lessons';
import { OPENING_CATALOG } from '@/data/openingsCatalog';
import { PUZZLES } from '@/data/puzzles';

export default function ProgressStats() {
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

  const totalLessons = LESSONS.length + OPENING_CATALOG.length;
  const completedLessonsCount = progress.completedLessons.length;
  const totalPuzzles = PUZZLES.length;
  const solvedPuzzlesCount = progress.solvedPuzzles.length;

  // Calculate percentage
  const puzzlePercent = totalPuzzles > 0 ? Math.round((solvedPuzzlesCount / totalPuzzles) * 100) : 0;
  const baseRating = 1200;
  const rating = baseRating + completedLessonsCount * 25 + solvedPuzzlesCount * 30;
  const ratingDelta = (completedLessonsCount * 25 + solvedPuzzlesCount * 30);

  // Radial progress calculations
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (puzzlePercent / 100) * circumference;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400">
          PROGRES BELAJAR KAMU
        </h3>
        <span className="text-[11px] text-amber-400/80">Tersimpan di Browser</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* CARD 1: RATING & SPARKLINE */}
        <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#121722] to-[#0c1018] border border-amber-500/15 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
              RATING
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>

          <div className="my-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-bold font-serif text-white">
                {rating}
              </span>
              <span className="text-xs font-semibold text-emerald-400">
                +{ratingDelta > 0 ? ratingDelta : 24}
              </span>
            </div>
            
            {/* Sparkline curve visualization */}
            <div className="w-full h-8 mt-1 flex items-end">
              <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible">
                <path
                  d="M0,25 Q20,22 40,18 T70,10 T100,3"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="3" r="3.5" fill="#f59e0b" className="animate-ping opacity-75" />
                <circle cx="100" cy="3" r="3.5" fill="#fbbf24" />
              </svg>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-400 pt-2 border-t border-white/[0.05]">
            <span>{solvedPuzzlesCount} Menang</span>
            <span>0 Kalah</span>
          </div>
        </div>

        {/* CARD 2: RADIAL PROGRESS (PUZZLES SOLVED) */}
        <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#121722] to-[#0c1018] border border-amber-500/15 flex flex-col items-center justify-center shadow-lg relative">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              {/* Background track circle */}
              <circle
                cx="40"
                cy="40"
                r={radius}
                className="stroke-gray-800"
                strokeWidth="5"
                fill="none"
              />
              {/* Animated Progress circle */}
              <circle
                cx="40"
                cy="40"
                r={radius}
                className="stroke-amber-400 transition-all duration-1000 ease-out"
                strokeWidth="5"
                strokeDasharray={circumference}
                strokeDashoffset={isNaN(strokeDashoffset) ? circumference : strokeDashoffset}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-base sm:text-lg font-bold font-serif text-white">
                {puzzlePercent}%
              </span>
            </div>
          </div>

          <div className="mt-2 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
              PUZZLES
            </span>
            <span className="text-[10px] text-amber-300 font-medium">
              {solvedPuzzlesCount} / {totalPuzzles} Terpecahkan
            </span>
          </div>
        </div>

        {/* CARD 3: FOCUS ACCURACY */}
        <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#121722] to-[#0c1018] border border-amber-500/15 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
              FOKUS & AKURASI
            </span>
            <Crosshair className="w-4 h-4 text-amber-400" />
          </div>

          <div className="my-3">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-white">
              {solvedPuzzlesCount > 0 ? '4.8' : '4.5'} <span className="text-sm font-normal text-gray-400">/ 5</span>
            </div>
            <div className="flex items-center gap-1 mt-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
          </div>

          <div className="text-[11px] text-gray-400 pt-2 border-t border-white/[0.05]">
            Level Konsentrasi Tinggi
          </div>
        </div>

        {/* CARD 4: LESSONS COMPLETED */}
        <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#121722] to-[#0c1018] border border-amber-500/15 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
              MODUL SELESAI
            </span>
            <BookOpen className="w-4 h-4 text-amber-400" />
          </div>

          <div className="my-3">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-white">
              {completedLessonsCount} <span className="text-sm font-normal text-gray-400">/ {totalLessons}</span>
            </div>
            {/* Horizontal progress bar */}
            <div className="w-full bg-gray-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-300 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${(completedLessonsCount / totalLessons) * 100}%` }}
              />
            </div>
          </div>

          <div className="text-[11px] text-amber-400/90 pt-2 border-t border-white/[0.05] font-medium">
            {completedLessonsCount === totalLessons ? 'Semua Bab Tamat!' : `${totalLessons - completedLessonsCount} bab tersisa`}
          </div>
        </div>
      </div>
    </div>
  );
}
