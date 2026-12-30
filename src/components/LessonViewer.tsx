'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Award,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Target,
  Info,
  Trophy
} from 'lucide-react';
import ChessboardWrapper from './ChessboardWrapper';
import { Lesson, LESSON_CATEGORY_META, getLessonHref } from '@/data/lessons';
import { markLessonCompleted, getStoredProgress } from '@/utils/storage';
import { playPieceMoveSound, playSuccessSound } from '@/utils/sound';
import confetti from 'canvas-confetti';

export type LessonNavRef = Pick<Lesson, 'id' | 'slug' | 'title' | 'category'>;

interface LessonViewerProps {
  lesson: Lesson;
  prevLesson?: LessonNavRef;
  nextLesson?: LessonNavRef;
  backHref: string;
  backLabel: string;
}

export default function LessonViewer({
  lesson,
  prevLesson,
  nextLesson,
  backHref,
  backLabel,
}: LessonViewerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isPlayingAuto, setIsPlayingAuto] = useState(false);
  const [customMoveAlert, setCustomMoveAlert] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState<number>(0);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setCurrentStepIndex(0);
    setIsPlayingAuto(false);
    setCustomMoveAlert(null);
    const progress = getStoredProgress();
    setIsCompleted(progress.completedLessons.includes(lesson.id));
  }, [lesson.id]);

  // Handle Auto Play
  useEffect(() => {
    if (isPlayingAuto) {
      autoPlayTimerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= lesson.steps.length - 1) {
            setIsPlayingAuto(false);
            return prev;
          }
          playPieceMoveSound();
          return prev + 1;
        });
      }, 2600);
    } else {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    }

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [isPlayingAuto, lesson.steps.length]);

  const currentStep = lesson.steps[currentStepIndex] || lesson.steps[0];
  const nextStep = currentStepIndex < lesson.steps.length - 1 ? lesson.steps[currentStepIndex + 1] : null;
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === lesson.steps.length - 1;

  function goToStep(index: number) {
    setIsPlayingAuto(false);
    setCustomMoveAlert(null);
    playPieceMoveSound();
    setCurrentStepIndex(index);
    setResetKey((prev) => prev + 1);
  }

  // Handle when user drags a piece directly on the chessboard in tutorial
  function handlePieceMove({ from, to, san }: { from: string; to: string; san: string }) {
    setIsPlayingAuto(false);

    // If user made the expected next move in the tutorial
    if (nextStep && nextStep.fromSquare && nextStep.toSquare) {
      if (
        from.toLowerCase() === nextStep.fromSquare.toLowerCase() &&
        to.toLowerCase() === nextStep.toSquare.toLowerCase()
      ) {
        // Automatically advance the lesson step!
        setCurrentStepIndex((prev) => prev + 1);
        setCustomMoveAlert(null);
        return;
      }
    }

    // Otherwise they made a free practice move
    setCustomMoveAlert(`Kamu melangkah ${san}. Papan diperbarui! Klik "Kembali ke Materi" untuk menyamakan langkah tutorial.`);
  }

  function handleCompleteLesson() {
    setIsCompleted(true);
    markLessonCompleted(lesson.id);
    playSuccessSound();
    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#ffffff'],
      });
    } catch {
      // ignore
    }
  }

  // Squares to highlight on the board
  const activeHighlights = [
    ...(currentStep.highlightSquares || []),
    ...(currentStep.fromSquare ? [currentStep.fromSquare] : []),
    ...(currentStep.toSquare ? [currentStep.toSquare] : []),
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pb-16">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between py-3.5 border-b border-amber-500/10 mb-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-400 hover:text-amber-300 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Kembali ke {backLabel}</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full font-medium">
            {lesson.difficulty}
          </span>
          <span className="text-[11px] text-gray-400 hidden sm:inline">
            ⏱ {lesson.duration}
          </span>
        </div>
      </div>

      {/* Lesson Title Header */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-400 mb-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          <span className="uppercase tracking-widest">
            {lesson.categoryGroup || LESSON_CATEGORY_META[lesson.category].label}
          </span>
          {lesson.ecoCode && (
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300">
              ECO {lesson.ecoCode}
            </span>
          )}
          {lesson.bookPage && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-gray-300">
              Hal. {lesson.bookPage} Buku Pintar
            </span>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white">
          {lesson.title}
        </h1>
        <p className="text-xs sm:text-sm text-gray-300 mt-2 max-w-2xl leading-relaxed">
          {lesson.subtitle}
        </p>

        {lesson.mainLine && (
          <div className="mt-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1 px-3.5 py-2 rounded-xl bg-[#0e131e] border border-amber-500/20 text-xs">
            <span className="text-gray-400">
              Urutan Baku:{' '}
              <span className="font-mono font-semibold text-amber-300">{lesson.mainLine}</span>
            </span>
            {lesson.mainLineIndo && lesson.mainLineIndo !== lesson.mainLine && (
              <span className="text-gray-400">
                Notasi Buku (ID):{' '}
                <span className="font-mono text-gray-200">{lesson.mainLineIndo}</span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* INTERACTIVE MOVE TAPE (Timeline Notasi Langkah Demi Langkah) */}
      <div className="w-full mb-6 overflow-x-auto pb-2 scrollbar-thin">
        <div className="flex items-center gap-1.5 min-w-max p-1 bg-[#0b0f18] rounded-xl border border-amber-500/15">
          {lesson.steps.map((step, idx) => {
            const isCurrent = idx === currentStepIndex;
            return (
              <button
                key={idx}
                onClick={() => goToStep(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  isCurrent
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 font-bold shadow-md shadow-amber-500/20 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <span>{step.moveNumber}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Chessboard */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full bg-gradient-to-b from-[#131926] to-[#0c1018] rounded-3xl p-3 sm:p-5 border border-amber-500/20 shadow-2xl">
            {customMoveAlert && (
              <div className="mb-3 p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-[11px]">{customMoveAlert}</span>
                </div>
                <button
                  onClick={() => goToStep(currentStepIndex)}
                  className="px-2 py-0.5 rounded bg-amber-500 text-gray-950 font-semibold text-[10px] hover:bg-amber-400 shrink-0 cursor-pointer"
                >
                  Kembali ke Materi
                </button>
              </div>
            )}

            <ChessboardWrapper
              fen={currentStep.fen}
              highlightSquares={activeHighlights}
              isInteractive={true}
              onPieceMove={handlePieceMove}
              resetKey={resetKey}
            />

            {/* Step Controls Toolbar */}
            <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 px-2">
              {/* Reset to Start */}
              <button
                onClick={() => goToStep(0)}
                disabled={isFirstStep}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Mulai dari Posisi Awal"
              >
                <SkipBack className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Awal</span>
              </button>

              {/* Prev / Play-Pause / Next Buttons */}
              <div className="flex items-center gap-2">
                <button
                  disabled={isFirstStep}
                  onClick={() => goToStep(currentStepIndex - 1)}
                  className="p-2 sm:px-3 sm:py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1 text-xs"
                  aria-label="Langkah sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Mundur</span>
                </button>

                {/* Auto Play / Pause Toggle */}
                <button
                  onClick={() => setIsPlayingAuto(!isPlayingAuto)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isPlayingAuto
                      ? 'bg-amber-400 text-gray-950 shadow-md shadow-amber-500/25 animate-pulse'
                      : 'bg-white/[0.06] text-amber-300 hover:bg-white/[0.12] border border-amber-500/30'
                  }`}
                >
                  {isPlayingAuto ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Jeda</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-amber-400" />
                      <span>Putar Otomatis</span>
                    </>
                  )}
                </button>

                <button
                  disabled={isLastStep}
                  onClick={() => goToStep(currentStepIndex + 1)}
                  className="px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-1 shadow-md shadow-amber-500/20 cursor-pointer"
                  aria-label="Langkah selanjutnya"
                >
                  <span>Maju</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Skip to End */}
              <button
                onClick={() => goToStep(lesson.steps.length - 1)}
                disabled={isLastStep}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Langsung ke Langkah Terakhir"
              >
                <span className="hidden sm:inline">Akhir</span>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Move Details & Tactical Purpose */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Active Step Card */}
          <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#141b2a] to-[#0d121c] border border-amber-500/25 shadow-xl">
            {/* Header: Move Number & Step Index */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase tracking-wider font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                Langkah {currentStepIndex + 1} dari {lesson.steps.length}
              </span>

              <span className="font-mono text-sm font-extrabold text-amber-300 bg-black/50 px-3 py-1 rounded-lg border border-amber-500/30">
                {currentStep.moveNumber}
              </span>
            </div>

            {/* Bidak yang bergerak secara gamblang */}
            <div className="my-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">
                Bidak yang Melangkah:
              </span>
              <p className="text-sm font-semibold text-white mt-0.5">
                ♟️ {currentStep.pieceMoved}
              </p>
            </div>

            <h3 className="text-base sm:text-lg font-serif font-bold text-white mb-2">
              {currentStep.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {currentStep.explanation}
            </p>

            {/* Tujuan Taktis / Strategis */}
            {currentStep.tacticalPurpose && (
              <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-start gap-2">
                <Target className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-400 block">
                    Tujuan Taktis &amp; Strategi:
                  </span>
                  <p className="text-xs text-emerald-200/90 mt-0.5">
                    {currentStep.tacticalPurpose}
                  </p>
                </div>
              </div>
            )}

            {/* Quick Next Step Helper */}
            {!isLastStep ? (
              <button
                onClick={() => goToStep(currentStepIndex + 1)}
                className="mt-5 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <span>Langkah Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleCompleteLesson}
                disabled={isCompleted}
                className={`mt-5 w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                    : 'bg-gradient-to-r from-amber-400 to-amber-500 text-gray-950 shadow-lg shadow-amber-500/25 hover:from-amber-300'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Variasi Ini Selesai Dipelajari (+50 XP)</span>
                  </>
                ) : (
                  <>
                    <Award className="w-4 h-4" />
                    <span>Tandai Selesai Dipelajari (+50 XP)</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Grandmaster Reference Game Box (when sourced from Buku Pintar) */}
          {lesson.gmExample && (
            <div className="rounded-2xl p-4 bg-gradient-to-br from-[#121826] to-[#0c1018] border border-amber-500/20">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>Contoh Partai Grandmaster</span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                  {lesson.gmExample.eco}
                </span>
              </div>
              <p className="text-xs font-semibold text-white">{lesson.gmExample.players}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {lesson.gmExample.event}
                {lesson.gmExample.result ? ` • Hasil: ${lesson.gmExample.result}` : ''}
              </p>
            </div>
          )}

          {/* Pro Tips Box */}
          {lesson.proTips && lesson.proTips.length > 0 && (
            <div className="rounded-2xl p-5 bg-[#0f1422] border border-amber-500/15">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-2.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Tips Dari Grandmaster</span>
              </div>
              <ul className="space-y-2 text-xs text-gray-300">
                {lesson.proTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Next / Prev Lesson Navigation */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {prevLesson ? (
              <Link
                href={getLessonHref(prevLesson)}
                className="p-3 rounded-xl bg-gray-900/80 hover:bg-gray-800 border border-white/[0.06] text-left transition-all"
              >
                <span className="text-[10px] text-gray-400 block">Sebelumnya</span>
                <span className="text-xs font-semibold text-white truncate block">
                  {prevLesson.title}
                </span>
              </Link>
            ) : <div />}

            {nextLesson ? (
              <Link
                href={getLessonHref(nextLesson)}
                className="p-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-right transition-all group"
              >
                <span className="text-[10px] text-amber-400 block">Selanjutnya</span>
                <span className="text-xs font-semibold text-white group-hover:text-amber-300 truncate block">
                  {nextLesson.title} ➔
                </span>
              </Link>
            ) : (
              <Link
                href="/puzzle"
                className="p-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-right transition-all group"
              >
                <span className="text-[10px] text-amber-400 block">Tantangan</span>
                <span className="text-xs font-semibold text-white group-hover:text-amber-300 truncate block">
                  Uji di Puzzle ➔
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
