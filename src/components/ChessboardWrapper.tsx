'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Chess, Square } from 'chess.js';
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
  onReset?: () => void;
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
  onReset,
  resetKey,
}: ChessboardWrapperProps) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [boardWidth, setBoardWidth] = useState<number>(340);
  const [currentFen, setCurrentFen] = useState<string>(fen);
  const [game, setGame] = useState<Chess | null>(null);

  // Click-to-Move states (ala Chess.com)
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [legalSquares, setLegalSquares] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync with prop FEN changes or resetKey
  useEffect(() => {
    setCurrentFen(fen);
    setSelectedSquare(null);
    setLegalSquares([]);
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

  // Unified Move Execution (Used by both Drag & Drop and Click-to-Move)
  function executeMove(sourceSquare: string, targetSquare: string): boolean {
    if (!game) return false;

    const from = sourceSquare.toLowerCase();
    const to = targetSquare.toLowerCase();

    // Ignore dropping back onto the same square
    if (from === to) return false;

    // Check if expected move is required (e.g. in puzzle mode)
    if (expectedMove) {
      const isCorrect =
        from === expectedMove.from.toLowerCase() &&
        to === expectedMove.to.toLowerCase();

      if (isCorrect) {
        try {
          const move = game.move({
            from: sourceSquare as Square,
            to: targetSquare as Square,
            promotion: expectedMove.promotion || 'q',
          });
          if (move) {
            const nextFen = game.fen();
            setCurrentFen(nextFen);
            setSelectedSquare(null);
            setLegalSquares([]);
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
        // First check if the attempted move is even a legal move, or still notify puzzle feedback cleanly
        playErrorSound();
        onError?.({ from: sourceSquare, to: targetSquare });
        setSelectedSquare(null);
        setLegalSquares([]);
        return false;
      }
    }

    // Free interactive play or lesson mode
    try {
      const move = game.move({
        from: sourceSquare as Square,
        to: targetSquare as Square,
        promotion: 'q',
      });

      if (move === null) {
        playErrorSound();
        onError?.({ from: sourceSquare, to: targetSquare });
        setSelectedSquare(null);
        setLegalSquares([]);
        return false;
      }

      const nextFen = game.fen();
      setCurrentFen(nextFen);
      setSelectedSquare(null);
      setLegalSquares([]);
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
      setSelectedSquare(null);
      setLegalSquares([]);
      return false;
    }
  }

  // 1. Drag & Drop Handler
  function handlePieceDrop({
    sourceSquare,
    targetSquare,
  }: {
    piece: { pieceType: string };
    sourceSquare: string;
    targetSquare: string | null;
  }): boolean {
    if (!isInteractive || !game || !targetSquare) return false;
    if (sourceSquare.toLowerCase() === targetSquare.toLowerCase()) return false;
    return executeMove(sourceSquare, targetSquare);
  }

  // 2. Click-to-Move Handler (ala Chess.com)
  function handleSquareClick({ square }: { piece: unknown; square: string }) {
    if (!isInteractive || !game) return;

    const sq = square.toLowerCase() as Square;
    const pieceAtSq = game.get(sq);
    const isCurrentTurnPiece = pieceAtSq && pieceAtSq.color === game.turn();

    // Case A: No piece currently selected
    if (!selectedSquare) {
      if (isCurrentTurnPiece) {
        setSelectedSquare(sq);
        const moves = game.moves({ square: sq, verbose: true });
        setLegalSquares(moves.map((m) => m.to.toLowerCase()));
        playPieceMoveSound();
      }
      return;
    }

    // Case B: Clicking the SAME square -> Deselect
    if (selectedSquare === sq) {
      setSelectedSquare(null);
      setLegalSquares([]);
      return;
    }

    // Case C: Clicking another piece of the SAME color -> Switch selection
    if (isCurrentTurnPiece) {
      setSelectedSquare(sq);
      const moves = game.moves({ square: sq, verbose: true });
      setLegalSquares(moves.map((m) => m.to.toLowerCase()));
      playPieceMoveSound();
      return;
    }

    // Case D: Clicking destination square -> Attempt Move!
    executeMove(selectedSquare, sq);
  }

  // Generate highlight and dot indicators for squares (Chess.com style)
  const customSquareStyles: Record<string, React.CSSProperties> = {};

  // Preset highlights (e.g. from moves or tutorial)
  highlightSquares.forEach((sq) => {
    customSquareStyles[sq.toLowerCase()] = {
      backgroundColor: 'rgba(245, 158, 11, 0.35)',
      boxShadow: 'inset 0 0 0 2px rgba(245, 158, 11, 0.7)',
      borderRadius: '4px',
    };
  });

  // Selected piece square highlight
  if (selectedSquare) {
    customSquareStyles[selectedSquare] = {
      backgroundColor: 'rgba(245, 158, 11, 0.55)',
      boxShadow: 'inset 0 0 0 3px #f59e0b',
      borderRadius: '4px',
    };
  }

  // Legal moves target dots & capture rings (Chess.com style)
  legalSquares.forEach((sq) => {
    const isOccupied = game?.get(sq as Square);
    if (isOccupied) {
      // Capture indicator: outer ring
      customSquareStyles[sq] = {
        boxShadow: 'inset 0 0 0 4px rgba(245, 158, 11, 0.85)',
        borderRadius: '4px',
        cursor: 'pointer',
      };
    } else {
      // Normal move dot: circular center dot
      customSquareStyles[sq] = {
        background: 'radial-gradient(circle, rgba(245, 158, 11, 0.85) 24%, transparent 26%)',
        cursor: 'pointer',
      };
    }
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
              onSquareClick: handleSquareClick,
              boardOrientation: orientation,
              allowDragging: isInteractive,
              dragActivationDistance: 8,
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
          <span>{isInteractive ? 'Klik atau tarik bidak untuk melangkah (ala Chess.com)' : 'Posisi selesai — klik Reset untuk ulang'}</span>
        </div>
        <button
          onClick={() => {
            setCurrentFen(fen);
            setSelectedSquare(null);
            setLegalSquares([]);
            if (game) {
              game.load(fen);
            }
            onReset?.();
          }}
          className="text-amber-400 hover:text-amber-300 transition-colors font-medium cursor-pointer"
        >
          Reset Posisi
        </button>
      </div>
    </div>
  );
}
