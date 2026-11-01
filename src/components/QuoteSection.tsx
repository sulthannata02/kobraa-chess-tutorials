'use client';

import React, { useState, useEffect } from 'react';
import { Quote as QuoteIcon } from 'lucide-react';
import { QUOTES } from '@/data/quotes';

export default function QuoteSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % QUOTES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const currentQuote = QUOTES[currentIndex];

  return (
    <div className="relative rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-[#121724] to-[#0c0f18] border border-amber-500/20 shadow-xl overflow-hidden">
      {/* Quotation Marks */}
      <div className="flex items-center justify-between mb-3">
        <QuoteIcon className="w-8 h-8 text-amber-400 opacity-80" />
        {/* Pagination Dots */}
        <div className="flex items-center gap-1.5">
          {QUOTES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex
                  ? 'w-6 bg-amber-400'
                  : 'w-1.5 bg-gray-600 hover:bg-gray-400'
              }`}
              aria-label={`Lihat kutipan ke-${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Quote Text */}
      <p className="text-sm sm:text-base text-gray-200 font-serif italic leading-relaxed tracking-wide min-h-[50px]">
        &ldquo;{currentQuote.quote}&rdquo;
      </p>

      {/* Author and Title */}
      <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/[0.06]">
        <div>
          <span className="text-xs font-semibold text-amber-300 block">
            — {currentQuote.author}
          </span>
          <span className="text-[11px] text-gray-400">
            {currentQuote.title}
          </span>
        </div>
        <span className="text-[10px] tracking-wider uppercase text-amber-500/70 font-medium">
          Filosofi Catur
        </span>
      </div>
    </div>
  );
}
