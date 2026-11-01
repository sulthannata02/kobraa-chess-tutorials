'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Flame, CheckCircle2, ArrowRight, Play, Crosshair } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { getStoredProgress, UserProgress } from '@/utils/storage';

export default function TaktikIndexPage() {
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

  const tacticLessons = LESSONS.filter((l) => l.category === 'tactics');

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-[#1f1624] via-[#140e1b] to-[#0a0d14] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Senjata Taktik Mematikan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Taktik &amp; Trik Catur
          </h1>
          <p className="text-sm sm:text-base text-gray-300 mt-2 leading-relaxed">
            Dalam catur, taktik adalah 99% penentu kemenangan di level amatir. Kuasai Garpu (Fork), Paku (Pin), Sate (Skewer), dan Back-Rank Mate untuk membalikkan keadaan dalam satu langkah saja.
          </p>
        </div>
      </div>

      {/* Curriculum Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs uppercase tracking-widest font-bold text-gray-400">
            SENJATA TAKTIK ({tacticLessons.length} MATERI)
          </h2>
          <span className="text-xs text-amber-400">
            {progress.completedLessons.filter((id) => id.startsWith('t')).length} / {tacticLessons.length} Selesai
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tacticLessons.map((lesson, idx) => {
            const isDone = progress.completedLessons.includes(lesson.id);

            return (
              <Link
                key={lesson.id}
                href={`/taktik/${lesson.slug}`}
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
                        TAKTIK 0{idx + 1}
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
                        <span>Pelajari</span>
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
                  <span className="text-gray-400">{lesson.steps.length} Langkah Demo Papan</span>
                  <span className="font-semibold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>Lihat Contoh Nyata</span>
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
