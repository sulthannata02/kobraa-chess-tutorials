'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, CheckCircle2, ArrowRight, Shield, Award, Play } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { getStoredProgress, UserProgress } from '@/utils/storage';

export default function DasarIndexPage() {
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

  const basicLessons = LESSONS.filter((l) => l.category === 'basics');

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-[#121926] via-[#0d121c] to-[#0a0d14] border border-amber-500/20 shadow-2xl">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>Jalur Pemula (Dari Nol)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Dasar & Aturan Catur Lengkap
          </h1>
          <p className="text-sm sm:text-base text-gray-300 mt-2 leading-relaxed">
            Belum tahu apa-apa soal catur? Tenang, di sini kamu akan dipandu dari nol: cara kerja papan 64 petak, cara gerak 6 jenis bidak, aturan spesial rokade &amp; en-passant, sampai cara menang skakmat tanpa bikin blunder remis.
          </p>
        </div>
      </div>

      {/* Curriculum Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs uppercase tracking-widest font-bold text-gray-400">
            MODUL PEMBELAJARAN ({basicLessons.length} BAB)
          </h2>
          <span className="text-xs text-amber-400">
            {progress.completedLessons.filter((id) => id.startsWith('b')).length} / {basicLessons.length} Selesai
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {basicLessons.map((lesson, idx) => {
            const isDone = progress.completedLessons.includes(lesson.id);

            return (
              <Link
                key={lesson.id}
                href={`/dasar/${lesson.slug}`}
                className={`group p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  isDone
                    ? 'bg-[#0f1724]/90 border-emerald-500/30 hover:border-emerald-400/50'
                    : 'bg-[#101522] border-amber-500/15 hover:border-amber-400/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/[0.06] text-amber-300">
                        BAB {idx + 1}
                      </span>
                      <span className="text-[11px] text-gray-400">⏱ {lesson.duration}</span>
                    </div>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-amber-400/70 group-hover:text-amber-400 flex items-center gap-1">
                        <Play className="w-3 h-3 fill-amber-400" />
                        <span>Mulai</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">
                    {lesson.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <span className="text-gray-400">{lesson.steps.length} Langkah Interaktif</span>
                  <span className="font-semibold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>Buka Pelajaran</span>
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
