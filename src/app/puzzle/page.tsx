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
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import ChessboardWrapper from '@/components/ChessboardWrapper';
import { PUZZLES } from '@/data/puzzles';
import { getStoredProgress, markPuzzleSolved, UserProgress } from '@/utils/storage';
import confetti from 'canvas-confetti';

type DifficultyFilter = 'all' | 'Mudah' | 'Menengah' | 'Taktik Master';

export default function PuzzleArenaPage() {
  const [selectedPuzzleId, setSelectedPuzzleId] = useState<string>(PUZZLES[0].id);
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<DifficultyFilter>('all');
  const [resetKey, setResetKey] = useState<number>(0);

  const [statusMessage, setStatusMessage] = useState<{
    type: 'idle' | 'success' | 'error';
    title: string;
    description: string;
  }>({
    type: 'idle',
    title: 'Giliran Kamu Melangkah',
    description: 'Klik atau tarik bidak di papan untuk menemukan langkah taktik terbaik.',
  });

  const [userProgress, setUserProgress] = useState<UserProgress>({
    completedLessons: [],
    solvedPuzzles: [],
    totalXp: 0,
  });

  useEffect(() => {
    const syncProgress = () => {
      const p = getStoredProgress();
      setUserProgress(p);
      const m: Record<string, boolean> = {};
      p.solvedPuzzles.forEach((id) => {
        m[id] = true;
      });
      setSolvedMap(m);
    };

    syncProgress();
    window.addEventListener('kobraa-progress-updated', syncProgress);
    return () => window.removeEventListener('kobraa-progress-updated', syncProgress);
  }, []);

  const filteredPuzzles = PUZZLES.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.difficulty === activeFilter;
  });

  const activePuzzle =
    filteredPuzzles.find((p) => p.id === selectedPuzzleId) ||
    filteredPuzzles[0] ||
    PUZZLES[0];
  const isPreviouslySolved = Boolean(solvedMap[activePuzzle.id]);
  const isSolvedNow = statusMessage.type === 'success';

  const currentIndex = filteredPuzzles.findIndex((p) => p.id === activePuzzle.id);
  const prevPuzzle = currentIndex > 0 ? filteredPuzzles[currentIndex - 1] : null;
  const nextPuzzle =
    currentIndex >= 0 && currentIndex < filteredPuzzles.length - 1
      ? filteredPuzzles[currentIndex + 1]
      : null;

  function switchPuzzle(puzzleId: string) {
    setSelectedPuzzleId(puzzleId);
    setShowHint(false);
    setResetKey((prev) => prev + 1);
    setStatusMessage({
      type: 'idle',
      title: 'Giliran Kamu Melangkah',
      description: 'Klik atau tarik bidak di papan untuk menemukan langkah taktik terbaik.',
    });
  }

  function handleFilterChange(filter: DifficultyFilter) {
    setActiveFilter(filter);
    const nextList = PUZZLES.filter((p) => (filter === 'all' ? true : p.difficulty === filter));
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedPuzzleId)) {
      switchPuzzle(nextList[0].id);
    }
  }

  function handleSuccess() {
    setSolvedMap((prev) => ({ ...prev, [activePuzzle.id]: true }));
    markPuzzleSolved(activePuzzle.id, activePuzzle.rewardXp);

    setStatusMessage({
      type: 'success',
      title: `Luar Biasa! Jawaban Tepat (+${activePuzzle.rewardXp} XP)`,
      description: activePuzzle.explanation,
    });

    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#ffffff', '#10b981'],
      });
    } catch {
      // ignore
    }
  }

  function handleError(attemptedMove: { from: string; to: string }) {
    setStatusMessage({
      type: 'error',
      title: `Langkah Kurang Tepat (${attemptedMove.from.toUpperCase()} ke ${attemptedMove.to.toUpperCase()})`,
      description:
        'Langkah ini belum menciptakan skakmat atau keunggulan taktis terbaik. Coba cari petak lain atau buka petunjuk!',
    });
  }

  function handleReset() {
    setResetKey((prev) => prev + 1);
    setStatusMessage({
      type: 'idle',
      title: 'Posisi Direset',
      description: 'Silakan coba lagi langkah terbaikmu!',
    });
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
            Pemain hebat tidak hanya hafal teori, tapi tajam dalam mengeksekusi langkah terbaik. Klik atau tarik bidak di papan untuk memecahkan puzzle berikut!
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/10 pb-4">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(['all', 'Mudah', 'Menengah', 'Taktik Master'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterChange(filter)}
              className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === filter
                  ? 'bg-amber-500 text-gray-950 shadow-md shadow-amber-500/20'
                  : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {filter === 'all' ? `Semua Teka-Teki (${PUZZLES.length})` : filter}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
          <Award className="w-4 h-4 text-amber-400" />
          <span>
            {userProgress.solvedPuzzles.length} dari {PUZZLES.length} Dipecahkan
          </span>
        </div>
      </div>

      {/* Interactive Main Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Chessboard */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full bg-gradient-to-b from-[#131926] to-[#0c1018] rounded-3xl p-3 sm:p-5 border border-amber-500/25 shadow-2xl">
            {/* Live Feedback Toast Banner Directly on Top of Board */}
            <div
              className={`mb-3 p-3 rounded-xl border transition-all text-xs flex items-center justify-between gap-2 ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                  : statusMessage.type === 'error'
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-200'
                  : 'bg-white/[0.04] border-white/[0.08] text-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                {statusMessage.type === 'success' && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
                {statusMessage.type === 'error' && (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                {statusMessage.type === 'idle' && (
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                )}
                <div>
                  <span className="font-bold block">{statusMessage.title}</span>
                  <span className="text-[11px] opacity-90">{statusMessage.description}</span>
                </div>
              </div>

              {statusMessage.type === 'error' && (
                <button
                  onClick={handleReset}
                  className="px-2.5 py-1 rounded bg-rose-500/30 text-[11px] text-white hover:bg-rose-500/50 shrink-0 font-medium cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <ChessboardWrapper
              key={`${activePuzzle.id}-${resetKey}`}
              fen={activePuzzle.fen}
              orientation={activePuzzle.playerColor}
              isInteractive={!isSolvedNow}
              expectedMove={activePuzzle.solution}
              onSuccess={handleSuccess}
              onError={handleError}
              onReset={handleReset}
              resetKey={resetKey}
            />

            {/* Puzzle Navigation Controls */}
            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between px-2">
              <button
                disabled={!prevPuzzle}
                onClick={() => {
                  if (prevPuzzle) switchPuzzle(prevPuzzle.id);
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
                  if (nextPuzzle) switchPuzzle(nextPuzzle.id);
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
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                  {activePuzzle.difficulty}
                </span>
                {isPreviouslySolved && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Selesai</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                <Award className="w-3.5 h-3.5" />
                <span>+{activePuzzle.rewardXp} XP</span>
              </div>
            </div>

            <h3 className="text-xl font-serif font-bold text-white mb-2">
              {activePuzzle.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Giliran{' '}
              <span className="text-white font-semibold capitalize">
                {activePuzzle.playerColor === 'white' ? 'Putih' : 'Hitam'}
              </span>{' '}
              melangkah. Klik atau tarik bidak di papan untuk menyerang!
            </p>

            {/* Solved Status or Hint Accordion */}
            {isSolvedNow ? (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-bold text-white mb-1">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Hebat! Langkah Kemenangan Ditemukan!</span>
                </div>
                <p className="text-emerald-200/90 leading-relaxed mt-1">
                  {activePuzzle.explanation}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={handleReset}
                    className="py-2.5 px-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Coba Ulang</span>
                  </button>

                  {nextPuzzle && (
                    <button
                      onClick={() => switchPuzzle(nextPuzzle.id)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-gray-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 hover:from-amber-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Lanjut ke Puzzle Berikutnya</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-5 pt-4 border-t border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-medium transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>{showHint ? 'Tutup Petunjuk' : 'Bingung? Buka Petunjuk'}</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Mulai Ulang Posisi</span>
                  </button>
                </div>

                {showHint && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed">
                    💡 <strong>Petunjuk:</strong> {activePuzzle.hint}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Puzzle Switcher List */}
          <div className="rounded-2xl p-4 bg-[#0f1422] border border-amber-500/15">
            <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-3 px-1">
              Daftar Teka-teki ({filteredPuzzles.length})
            </h4>
            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {filteredPuzzles.map((p, idx) => {
                const isSelected = p.id === activePuzzle.id;
                const done = Boolean(solvedMap[p.id]);

                return (
                  <button
                    key={p.id}
                    onClick={() => switchPuzzle(p.id)}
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
