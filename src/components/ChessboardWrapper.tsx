'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Chess } from 'chess.js';
import { playPieceMoveSound, playSuccessSound, playErrorSound } from '@/utils/sound';

// Dynamically import Chessboard without SSR to avoid hydration mismatches
const Chessboard = dynamic(
  () => import('react-chessboard').then((mod) => mod.Chessboard),
  { ssr: false }
);

interface ChessboardWrapperProps {
  fen: string;
  isInteractive?: boolean;
  orientation?: 'white' | 'black';
  highlightSquares?: string[];
  expectedMove?: { from: string; to: string; promotion?: string };
  onSuccess?: () => void;
  onError?: (attemptedMove: { from: string; to: string }) => void;
  onPieceMove?: (moveInfo: { from: string; to: string; fen: string; san: string }) => void;
  resetKey?: number | string;
}

export default function ChessboardWrapper({
  fen,
  isInteractive = false,
  orientation = 'white',
  highlightSquares = [],
  expectedMove,
  onSuccess,
  onError,
  onPieceMove,
  resetKey,
}: ChessboardWrapperProps) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [boardWidth, setBoardWidth] = useState<number>(340);
  const [currentFen, setCurrentFen] = useState<string>(fen);
  const [game, setGame] = useState<Chess | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync with prop FEN changes or resetKey
  useEffect(() => {
    setCurrentFen(fen);
    try {
      setGame(new Chess(fen));
    } catch {
      setGame(new Chess());
    }
  }, [fen, resetKey]);

  // Responsive Board Width Calculation with ResizeObserver
  useEffect(() => {
    if (!containerRef.current) return;

    const updateWidth = () => {
      if (containerRef.current) {
        const clientWidth = containerRef.current.clientWidth;
        const padding = 20;
        const calculated = Math.min(clientWidth - padding, 480);
        setBoardWidth(Math.max(calculated, 270));
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(containerRef.current);

    window.addEventListener('resize', updateWidth);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, [mounted]);

  function handlePieceDrop({
    sourceSquare,
    targetSquare,
    piece,
  }: {
    piece: { pieceType: string };
    sourceSquare: string;
    targetSquare: string | null;
  }): boolean {
    if (!isInteractive || !game || !targetSquare) return false;

    const from = sourceSquare.toLowerCase();
    const to = targetSquare.toLowerCase();

    // Check if expected move is required (e.g. in puzzle mode)
    if (expectedMove) {
      const isCorrect =
        from === expectedMove.from.toLowerCase() &&
        to === expectedMove.to.toLowerCase();

      if (isCorrect) {
        try {
          const move = game.move({
            from: sourceSquare,
            to: targetSquare,
            promotion: expectedMove.promotion || 'q',
          });
          if (move) {
            const nextFen = game.fen();
            setCurrentFen(nextFen);
            playPieceMoveSound();
            playSuccessSound();
            onSuccess?.();
            onPieceMove?.({
              from: sourceSquare,
              to: targetSquare,
              fen: nextFen,
              san: move.san,
            });
            return true;
          }
        } catch {
          // fallback
        }
      } else {
        // Wrong move attempted in puzzle mode
        playErrorSound();
        onError?.({ from: sourceSquare, to: targetSquare });
        return false;
      }
    }

    // Free interactive play or lesson mode
    try {
      const move = game.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: piece.pieceType?.toLowerCase() === 'p' ? 'q' : undefined,
      });

      if (move === null) {
        playErrorSound();
        onError?.({ from: sourceSquare, to: targetSquare });
        return false;
      }

      const nextFen = game.fen();
      setCurrentFen(nextFen);
      playPieceMoveSound();
      onPieceMove?.({
        from: sourceSquare,
        to: targetSquare,
        fen: nextFen,
        san: move.san,
      });
      return true;
    } catch {
      playErrorSound();
      onError?.({ from: sourceSquare, to: targetSquare });
      return false;
    }
  }

  // Generate highlight square styles
  const customSquareStyles: Record<string, React.CSSProperties> = {};
  highlightSquares.forEach((sq) => {
    customSquareStyles[sq] = {
      backgroundColor: 'rgba(245, 158, 11, 0.45)',
      boxShadow: 'inset 0 0 0 3px #f59e0b',
      borderRadius: '4px',
    };
  });

  if (!mounted) {
    return (
      <div
        ref={containerRef}
        className="w-full flex items-center justify-center p-4 min-h-[320px] bg-[#101522] rounded-2xl border border-amber-500/10"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-amber-300/70">Memuat papan catur...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full flex flex-col items-center justify-center p-1 sm:p-3"
    >
      <div
        className="rounded-xl overflow-hidden shadow-2xl p-2 relative bg-gradient-to-b from-[#182030] to-[#0d121c] border border-amber-500/20 max-w-full"
        style={{ width: boardWidth + 16 }}
      >
        {/* Subtle Luxury Corner Accents */}
        <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-amber-400/50" />
        <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-amber-400/50" />
        <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-amber-400/50" />
        <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-amber-400/50" />

        <div style={{ width: boardWidth, height: boardWidth }}>
          <Chessboard
            options={{
              position: currentFen,
              onPieceDrop: handlePieceDrop,
              boardOrientation: orientation,
              allowDragging: isInteractive,
              squareStyles: customSquareStyles,
              darkSquareStyle: { backgroundColor: '#283347' },
              lightSquareStyle: { backgroundColor: '#d5cbb8' },
              boardStyle: {
                borderRadius: '8px',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
              },
              animationDurationInMs: 250,
            }}
          />
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between w-full max-w-[500px] px-2 text-[11px] text-gray-400">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-amber-400/80 animate-pulse" />
          <span>{isInteractive ? 'Tarik & lepas bidak untuk melangkah' : 'Demonstrasi posisi catur'}</span>
        </div>
        <button
          onClick={() => {
            setCurrentFen(fen);
            if (game) {
              game.load(fen);
            }
          }}
          className="text-amber-400 hover:text-amber-300 transition-colors font-medium cursor-pointer"
        >
          Reset Posisi
        </button>
      </div>
    </div>
  );
}
