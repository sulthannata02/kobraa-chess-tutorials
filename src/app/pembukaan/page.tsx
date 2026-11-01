'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Sword, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Play, 
  Flame, 
  Search,
  BookOpen
} from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { getStoredProgress, UserProgress } from '@/utils/storage';

export default function PembukaanIndexPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'e4-putih' | 'e4-hitam' | 'd4'>('all');
  const [progress, setProgress] = useState<UserProgress>({
    completedLessons: [],
    solvedPuzzles: [],
    totalXp: 0,
  });

  useEffect(() => {
    setProgress(getStoredProgress());
    const handleUpdate = () => setProgress(getStoredProgress());
    window.addEventListener('kobraa-progress-updated', handleUpdate);
    return () => window.removeEventListener('kobraa-progress-updated', handleUpdate);
  }, []);

  const allOpenings = LESSONS.filter((l) => l.category === 'openings');

  const filteredOpenings = allOpenings.filter((lesson) => {
    // Search query
    const matchSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.subtitle.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchSearch) return false;

    // Category filter
    if (activeFilter === 'all') return true;
    if (activeFilter === 'e4-putih') {
      return (
        lesson.slug.includes('italian') ||
        lesson.slug.includes('ruy-lopez') ||
        lesson.slug.includes('kings-gambit') ||
        lesson.slug.includes('prinsip')
      );
    }
    if (activeFilter === 'e4-hitam') {
      return (
        lesson.slug.includes('sicilian') ||
        lesson.slug.includes('caro-kann') ||
        lesson.slug.includes('french') ||
        lesson.slug.includes('scandinavian')
      );
    }
    if (activeFilter === 'd4') {
      return (
        lesson.slug.includes('queens-gambit') ||
        lesson.slug.includes('london') ||
        lesson.slug.includes('kings-indian')
      );
    }
    return true;
  });

  const completedOpeningsCount = progress.completedLessons.filter((id) => id.startsWith('o')).length;

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-[#171b28] via-[#101420] to-[#0a0d14] border border-amber-400/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 fill-amber-300" />
            <span>Koleksi Lengkap Pembukaan &amp; Variasi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Katalog Pembukaan Catur (Openings)
          </h1>
          <p className="text-sm sm:text-base text-gray-300 mt-2 leading-relaxed">
            Pelajari langkah demi langkah (move by move) mulai dari notasi, siapa yang melangkah, petak asal dan tujuan, hingga tujuan taktis di balik setiap langkah!
          </p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'Semua Opening' },
            { id: 'e4-putih', label: '1.e4 Putih (Italian, Ruy Lopez)' },
            { id: 'e4-hitam', label: '1.e4 Hitam (Sisilia, Caro-Kann, French)' },
            { id: 'd4', label: '1.d4 (Queen\'s Gambit, London, KID)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-amber-500 text-gray-950 shadow-md shadow-amber-500/20'
                  : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pembukaan atau variasi..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#101420] border border-amber-500/20 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors"
          />
        </div>
      </div>

      {/* Curriculum Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs uppercase tracking-widest font-bold text-gray-400">
            Daftar Modul ({filteredOpenings.length} MATERI DITEMUKAN)
          </h2>
          <span className="text-xs text-amber-400 font-medium">
            {completedOpeningsCount} / {allOpenings.length} Selesai
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOpenings.map((lesson, idx) => {
            const isDone = progress.completedLessons.includes(lesson.id);

            return (
              <Link
                key={lesson.id}
                href={`/pembukaan/${lesson.slug}`}
                className={`group p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  isDone
                    ? 'bg-[#0f1724]/90 border-emerald-500/30 hover:border-emerald-400/50'
                    : 'bg-[#101522] border-amber-500/15 hover:border-amber-400/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/[0.06] text-amber-300">
                      OPENING #{idx + 1}
                    </span>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-gray-400 flex items-center gap-1">
                        ⏱ {lesson.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">
                    {lesson.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <span className="text-gray-400">{lesson.steps.length - 1} Langkah Animasi</span>
                  <span className="font-semibold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>Lihat Langkah</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
