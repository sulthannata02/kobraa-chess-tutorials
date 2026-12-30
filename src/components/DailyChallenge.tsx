'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Clock, Award, ArrowRight, CheckCircle2, RotateCcw, HelpCircle, AlertCircle } from 'lucide-react';
import ChessboardWrapper from './ChessboardWrapper';
import { PUZZLES } from '@/data/puzzles';
import { markPuzzleSolved } from '@/utils/storage';
import confetti from 'canvas-confetti';

export default function DailyChallenge() {
  const puzzle = PUZZLES[0]; // Back-rank mate puzzle
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState<number>(0);

  function handleSuccess() {
    setSolved(true);
    setErrorNotice(null);
    markPuzzleSolved(puzzle.id, puzzle.rewardXp);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#f59e0b', '#fbbf24', '#ffffff', '#10b981'],
      });
    } catch {
      // ignore
    }
  }

  function handleError(attempted: { from: string; to: string }) {
    setErrorNotice(`Langkah dari ${attempted.from.toUpperCase()} ke ${attempted.to.toUpperCase()} belum tepat. Coba serang baris paling belakang!`);
  }

  function handleReset() {
    setSolved(false);
    setErrorNotice(null);
    setResetKey((prev) => prev + 1);
  }

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400">
          TANTANGAN HARI INI
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-amber-400/90 font-medium">
          <Clock className="w-3.5 h-3.5" />
          <span>Berakhir dalam 10:24:53</span>
        </div>
      </div>

      <div className="rounded-3xl p-5 sm:p-7 bg-gradient-to-br from-[#131926] via-[#0d121c] to-[#090c13] border border-amber-500/25 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left/Top: Chessboard preview */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            {errorNotice && (
              <div className="w-full max-w-[480px] mb-2.5 p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-200 text-xs flex items-center justify-between gap-2 animate-pulse">
                <div className="flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span className="text-[11px]">{errorNotice}</span>
                </div>
                <button
                  onClick={() => setErrorNotice(null)}
                  className="text-[10px] text-white hover:underline shrink-0"
                >
                  Tutup
                </button>
              </div>
            )}

            <ChessboardWrapper
              key={`daily-${resetKey}`}
              fen={puzzle.fen}
              isInteractive={!solved}
              expectedMove={puzzle.solution}
              onSuccess={handleSuccess}
              onError={handleError}
              onReset={handleReset}
              resetKey={resetKey}
              highlightSquares={solved ? [puzzle.solution.from, puzzle.solution.to] : []}
            />
          </div>

          {/* Right: Challenge Details & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-[10px] uppercase tracking-wider font-bold text-amber-300 bg-amber-400/15 border border-amber-400/30 px-2.5 py-1 rounded-full">
                  Puzzle #{puzzle.id} • {puzzle.difficulty}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-medium text-gray-400">
                  Giliran Putih Melangkah
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">
                {puzzle.title}
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
                Bisakah kamu menemukan langkah terbaik dalam 20 detik? Geser bidak putih di papan sebelah untuk memecahkannya langsung!
              </p>

              {/* Status Banner */}
              {solved ? (
                <div className="mt-4 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-start gap-3 animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white">
                      Luar Biasa! Jawaban Benar (+{puzzle.rewardXp} XP)
                    </span>
                    <p className="text-emerald-200/90 mt-1">{puzzle.explanation}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 transition-colors font-medium cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>{showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}</span>
                  </button>

                  {showHint && (
                    <span className="text-xs text-amber-200/80 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
                      💡 {puzzle.hint}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Meta & CTAs */}
            <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                    REWARD
                  </span>
                  <div className="flex items-center gap-1 text-sm font-bold text-amber-300">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>+{puzzle.rewardXp} XP</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                    KESULITAN
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-white">
                    <span>{puzzle.difficulty}</span>
                    <span className="flex gap-0.5">
                      <span className="w-1.5 h-3 bg-amber-400 rounded-sm" />
                      <span className="w-1.5 h-3 bg-amber-400 rounded-sm" />
                      <span className="w-1.5 h-3 bg-gray-600 rounded-sm" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulangi</span>
                </button>

                <Link
                  href="/puzzle"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <span>Lihat Semua Puzzle</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
