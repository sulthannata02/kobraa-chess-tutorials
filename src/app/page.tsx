import React from 'react';
import Link from 'next/link';
import { 
  Sword, 
  Sparkles, 
  ArrowRight, 
  Flame, 
  ShieldCheck, 
  Zap, 
  BookOpen
} from 'lucide-react';
import HeroBanner from '@/components/HeroBanner';
import FastTrackCards from '@/components/FastTrackCards';
import QuoteSection from '@/components/QuoteSection';
import ProgressStats from '@/components/ProgressStats';
import DailyChallenge from '@/components/DailyChallenge';
import Footer from '@/components/Footer';
import { LESSONS } from '@/data/lessons';
import { OPENING_CATALOG } from '@/data/openingsCatalog';

export default function Home() {
  // Showcase popular flagship openings across major styles from the catalog
  const featuredIds = new Set(['o0', 'o1', 'o42', 'o57', 'o64', 'o103']);
  const featuredOpenings = OPENING_CATALOG.filter((o) => featuredIds.has(o.id));
  const openingLessons = featuredOpenings.length > 0 ? featuredOpenings : OPENING_CATALOG.slice(0, 6);
  const basicLessons = LESSONS.filter((l) => l.category === 'basics');

  return (
    <div className="flex flex-col gap-8">
      {/* 1. HERO BANNER */}
      <HeroBanner />

      {/* 2. DUAL FAST-TRACK CARDS (NOL VS PEMBUKAAN) */}
      <FastTrackCards />

      {/* 3. QUOTE CAROUSEL (KASPAROV STYLE) */}
      <QuoteSection />

      {/* 4. USER PROGRESS STATS (4-CARD GRID) */}
      <ProgressStats />

      {/* 5. TODAY'S CHALLENGE (INTERACTIVE BOARD) */}
      <DailyChallenge />

      {/* 6. POPULAR OPENINGS PREVIEW */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-4 px-1">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Sword className="w-3.5 h-3.5" />
              Kuasai Pembukaan Populer
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-0.5">
              Senjata Pembuka Para Master
            </h3>
          </div>
          <Link
            href="/pembukaan"
            className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 transition-colors"
          >
            <span>Semua Opening</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {openingLessons.map((opening) => (
            <Link
              key={opening.id}
              href={`/pembukaan/${opening.slug}`}
              className="group p-5 rounded-2xl bg-gradient-to-b from-[#121724] to-[#0c0f17] border border-amber-500/15 hover:border-amber-400/40 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-amber-500/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                    ECO {opening.ecoCode} • {opening.categoryGroup}
                  </span>
                  <span className="text-[11px] text-gray-400">⏱ {opening.duration}</span>
                </div>
                <h4 className="text-base font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                  {opening.title}
                </h4>
                <p className="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">
                  {opening.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-amber-400">
                <span>Pelajari Langkah & Trik</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. BASICS CURRICULUM PREVIEW */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-4 px-1">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Materi Dari Nol
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-0.5">
              Dasar & Aturan Catur
            </h3>
          </div>
          <Link
            href="/dasar"
            className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 transition-colors"
          >
            <span>Semua Dasar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {basicLessons.slice(0, 4).map((basic, idx) => (
            <Link
              key={basic.id}
              href={`/dasar/${basic.slug}`}
              className="p-4 rounded-2xl bg-[#0f1422] border border-amber-500/15 hover:border-amber-400/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold text-amber-400/80">
                  MODUL 0{idx + 1}
                </span>
                <span className="text-[10px] text-gray-400">{basic.duration}</span>
              </div>
              <h4 className="text-sm font-semibold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                {basic.title}
              </h4>
              <p className="text-[11px] text-gray-300 mt-1 line-clamp-2">
                {basic.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. FOOTER WITH LAUREL WREATH */}
      <Footer />
    </div>
  );
}
