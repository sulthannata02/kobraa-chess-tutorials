'use client';

import React, { useState, useEffect } from 'react';
import { 
  Puzzle as PuzzleIcon, 
  Award, 
  HelpCircle, 
  CheckCircle2, 
  RotateCcw, 
  Sparkles, 
  ArrowRight,
  Flame,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import ChessboardWrapper from '@/components/ChessboardWrapper';
import { PUZZLES, Puzzle } from '@/data/puzzles';
import { getStoredProgress, markPuzzleSolved, UserProgress } from '@/utils/storage';
import confetti from 'canvas-confetti';

export default function PuzzleArenaPage() {
  const [selectedPuzzleId, setSelectedPuzzleId] = useState<string>(PUZZLES[0].id);
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'Mudah' | 'Menengah' | 'Taktik Master'>('all');
  const [userProgress, setUserProgress] = useState<UserProgress>({
    completedLessons: [],
    solvedPuzzles: [],
    totalXp: 0,
  });

  useEffect(() => {
    const progress = getStoredProgress();
    setUserProgress(progress);
    const map: Record<string, boolean> = {};
    progress.solvedPuzzles.forEach((id) => {
      map[id] = true;
    });
    setSolvedMap(map);

    const handleUpdate = () => {
      const p = getStoredProgress();
      setUserProgress(p);
      const m: Record<string, boolean> = {};
      p.solvedPuzzles.forEach((id) => {
        m[id] = true;
      });
      setSolvedMap(m);
    };

    window.addEventListener('kobraa-progress-updated', handleUpdate);
    return () => window.removeEventListener('kobraa-progress-updated', handleUpdate);
  }, []);

  const filteredPuzzles = PUZZLES.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.difficulty === activeFilter;
  });

  const activePuzzle = PUZZLES.find((p) => p.id === selectedPuzzleId) || PUZZLES[0];
  const isSolved = Boolean(solvedMap[activePuzzle.id]);

  const currentIndex = filteredPuzzles.findIndex((p) => p.id === activePuzzle.id);
  const prevPuzzle = currentIndex > 0 ? filteredPuzzles[currentIndex - 1] : null;
  const nextPuzzle = currentIndex < filteredPuzzles.length - 1 ? filteredPuzzles[currentIndex + 1] : null;

  function handleSuccess() {
    setSolvedMap((prev) => ({ ...prev, [activePuzzle.id]: true }));
    markPuzzleSolved(activePuzzle.id, activePuzzle.rewardXp);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#ffffff'],
      });
    } catch {
      // ignore
    }
  }

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-[#171c2a] via-[#101420] to-[#0a0d14] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <PuzzleIcon className="w-3.5 h-3.5" />
            <span>Arena Uji Taktik Interaktif</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Pecahkan Teka-teki &amp; Raih XP
          </h1>
          <p className="text-sm sm:text-base text-gray-300 mt-2 leading-relaxed">
            Pemain hebat tidak hanya hafal teori, tapi tajam dalam mengeksekusi langkah terbaik. Tarik dan lepas bidak di papan untuk memecahkan puzzle berikut!
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/10 pb-4">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {(['all', 'Mudah', 'Menengah', 'Taktik Master'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === filter
                  ? 'bg-amber-500 text-gray-950 shadow-md shadow-amber-500/20'
                  : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {filter === 'all' ? 'Semua Teka-Teki' : filter}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
          <Award className="w-4 h-4 text-amber-400" />
          <span>{userProgress.solvedPuzzles.length} dari {PUZZLES.length} Dipecahkan</span>
        </div>
      </div>

      {/* Interactive Main Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Chessboard */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full bg-gradient-to-b from-[#131926] to-[#0c1018] rounded-3xl p-3 sm:p-5 border border-amber-500/25 shadow-2xl">
            <ChessboardWrapper
              key={activePuzzle.id + (isSolved ? '-solved' : '-active')}
              fen={activePuzzle.fen}
              isInteractive={!isSolved}
              expectedMove={activePuzzle.solution}
              onSuccess={handleSuccess}
            />

            {/* Puzzle Navigation Controls */}
            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between px-2">
              <button
                disabled={!prevPuzzle}
                onClick={() => {
                  if (prevPuzzle) {
                    setSelectedPuzzleId(prevPuzzle.id);
                    setShowHint(false);
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-800 text-xs font-medium text-white hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <div className="text-xs text-gray-400 font-mono">
                Puzzle {currentIndex + 1} / {filteredPuzzles.length}
              </div>

              <button
                disabled={!nextPuzzle}
                onClick={() => {
                  if (nextPuzzle) {
                    setSelectedPuzzleId(nextPuzzle.id);
                    setShowHint(false);
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-xs hover:bg-amber-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Challenge Info & Status */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-[#141b2a] to-[#0d121c] border border-amber-500/25 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-wider font-bold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                {activePuzzle.difficulty}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                <Award className="w-3.5 h-3.5" />
                <span>+{activePuzzle.rewardXp} XP</span>
              </div>
            </div>

            <h3 className="text-xl font-serif font-bold text-white mb-2">
              {activePuzzle.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Giliran <span className="text-white font-semibold capitalize">{activePuzzle.playerColor === 'white' ? 'Putih' : 'Hitam'}</span> melangkah. Carilah langkah kemenangan mutlak atau taktik terbaik!
            </p>

            {/* Solved Status or Hint */}
            {isSolved ? (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm animate-in fade-in">
                <div className="flex items-center gap-2 font-bold text-white mb-1">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Hebat! Kamu Berhasil Menemukan Langkahnya!</span>
                </div>
                <p className="text-emerald-200/90 leading-relaxed">{activePuzzle.explanation}</p>
              </div>
            ) : (
              <div className="mt-5 pt-4 border-t border-white/[0.06]">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-medium transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>{showHint ? 'Tutup Petunjuk' : 'Bingung? Buka Petunjuk'}</span>
                </button>

                {showHint && (
                  <div className="mt-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed animate-in fade-in">
                    💡 {activePuzzle.hint}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Puzzle Switcher List */}
          <div className="rounded-2xl p-4 bg-[#0f1422] border border-amber-500/15">
            <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-3 px-1">
              Daftar Teka-teki
            </h4>
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {filteredPuzzles.map((p, idx) => {
                const isSelected = p.id === activePuzzle.id;
                const done = Boolean(solvedMap[p.id]);

                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPuzzleId(p.id);
                      setShowHint(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'text-gray-300 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="font-mono text-gray-400 font-medium">#{idx + 1}</span>
                      <span className="truncate">{p.title}</span>
                    </div>

                    {done && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
