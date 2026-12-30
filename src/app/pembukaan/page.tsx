'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  Zap,
  Search,
  BookOpen,
  Layers,
  Compass,
  Filter,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  OPENING_CATALOG,
  BOOK_CATEGORIES,
  ECO_GROUP_LABELS,
  EcoGroup,
  OpeningCatalogItem,
} from '@/data/openingsCatalog';
import { OPENING_CONCEPTS, OPENING_GOALS, ECO_CATALOG } from '@/data/ecoReference';
import { getStoredProgress, UserProgress } from '@/utils/storage';

type TabMode = 'catalog' | 'theory' | 'eco';

export default function PembukaanIndexPage() {
  const [activeTab, setActiveTab] = useState<TabMode>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEcoGroup, setActiveEcoGroup] = useState<'all' | EcoGroup>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [ecoLetterFilter, setEcoLetterFilter] = useState<'all' | 'A' | 'B' | 'C' | 'D' | 'E'>('all');
  const [ecoSearch, setEcoSearch] = useState('');
  const [collapsedCats, setCollapsedCats] = useState<Record<string, boolean>>({});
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

  const filteredOpenings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OPENING_CATALOG.filter((item) => {
      if (activeEcoGroup !== 'all' && item.ecoGroup !== activeEcoGroup) return false;
      if (selectedCategory !== 'all' && item.categoryGroup !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.categoryGroup.toLowerCase().includes(q) ||
        item.ecoCode.toLowerCase().includes(q) ||
        item.mainLine.toLowerCase().includes(q) ||
        item.mainLineIndo.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeEcoGroup, selectedCategory]);

  // Group filtered openings by categoryGroup in book order
  const groupedOpenings = useMemo(() => {
    const map = new Map<string, OpeningCatalogItem[]>();
    for (const item of filteredOpenings) {
      const list = map.get(item.categoryGroup) || [];
      list.push(item);
      map.set(item.categoryGroup, list);
    }
    return Array.from(map.entries());
  }, [filteredOpenings]);

  const availableCategories = useMemo(() => {
    if (activeEcoGroup === 'all') return BOOK_CATEGORIES;
    return BOOK_CATEGORIES.filter((c) => c.ecoGroup === activeEcoGroup);
  }, [activeEcoGroup]);

  const filteredEcoCodes = useMemo(() => {
    const q = ecoSearch.trim().toLowerCase();
    return ECO_CATALOG.filter((e) => {
      if (ecoLetterFilter !== 'all' && e.letter !== ecoLetterFilter) return false;
      if (!q) return true;
      return e.code.toLowerCase().includes(q) || e.name.toLowerCase().includes(q);
    });
  }, [ecoLetterFilter, ecoSearch]);

  const completedOpeningsCount = progress.completedLessons.filter((id) => id.startsWith('o')).length;

  function toggleCategoryCollapse(catTitle: string) {
    setCollapsedCats((prev) => ({ ...prev, [catTitle]: !prev[catTitle] }));
  }

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-[#171b28] via-[#101420] to-[#0a0d14] border border-amber-400/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 fill-amber-300" />
            <span>Referensi Lengkap Buku Pintar Pembukaan Catur</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Ensiklopedia Pembukaan &amp; Variasi ({OPENING_CATALOG.length} Materi)
          </h1>
          <p className="text-sm sm:text-base text-gray-300 mt-2 leading-relaxed">
            Seluruh 29 kategori dan 147 variasi pembukaan dari <em>Buku Pintar Pembukaan Catur</em> (plus Prinsip Emas Bab 1 dan 500 indeks kode ECO A00–E99), lengkap dengan simulasi papan catur langkah demi langkah serta contoh partai Grandmaster.
          </p>

          {/* Progress summary pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-gray-200">
              📚 <strong className="text-amber-300">29</strong> Kategori Utama
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-gray-200">
              ♟️ <strong className="text-amber-300">{OPENING_CATALOG.length}</strong> Variasi Interaktif
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-gray-200">
              🏷️ <strong className="text-amber-300">{ECO_CATALOG.length}</strong> Kode ECO (A00–E99)
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
              ✓ {completedOpeningsCount} / {OPENING_CATALOG.length} Selesai
            </span>
          </div>
        </div>
      </div>

      {/* Main Mode Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-amber-500/15 pb-3">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'catalog'
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 shadow-md shadow-amber-500/20'
              : 'bg-white/[0.04] text-gray-300 hover:text-white hover:bg-white/[0.08]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Katalog Pembukaan ({OPENING_CATALOG.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('theory')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'theory'
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 shadow-md shadow-amber-500/20'
              : 'bg-white/[0.04] text-gray-300 hover:text-white hover:bg-white/[0.08]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Teori &amp; Tujuan Pembukaan (Bab 1)</span>
        </button>

        <button
          onClick={() => setActiveTab('eco')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'eco'
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 shadow-md shadow-amber-500/20'
              : 'bg-white/[0.04] text-gray-300 hover:text-white hover:bg-white/[0.08]'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Indeks Kode ECO ({ECO_CATALOG.length})</span>
        </button>
      </div>

      {/* ================= TAB 1: KATALOG 148 PEMBUKAAN ================= */}
      {activeTab === 'catalog' && (
        <div className="space-y-6">
          {/* ECO Group Filter + Category Select + Search */}
          <div className="space-y-4 p-4 sm:p-5 rounded-2xl bg-[#0d121d] border border-amber-500/15">
            {/* ECO Group Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  setActiveEcoGroup('all');
                  setSelectedCategory('all');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeEcoGroup === 'all'
                    ? 'bg-amber-500 text-gray-950 shadow-md shadow-amber-500/20'
                    : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                Semua Kelompok ({OPENING_CATALOG.length})
              </button>

              {(Object.keys(ECO_GROUP_LABELS) as EcoGroup[]).map((groupKey) => (
                <button
                  key={groupKey}
                  onClick={() => {
                    setActiveEcoGroup(groupKey);
                    setSelectedCategory('all');
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeEcoGroup === groupKey
                      ? 'bg-amber-500 text-gray-950 shadow-md shadow-amber-500/20'
                      : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {ECO_GROUP_LABELS[groupKey]}
                </button>
              ))}
            </div>

            {/* Second Row: Category Dropdown + Search Box */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative">
                <Filter className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#111726] border border-amber-500/20 text-xs text-white focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
                  aria-label="Filter kategori pembukaan"
                >
                  <option value="all">
                    Semua Kategori Buku ({availableCategories.length} Kategori)
                  </option>
                  {activeEcoGroup === 'all' && (
                    <option value="Dasar Teori Pembukaan">Dasar Teori Pembukaan (1 Materi)</option>
                  )}
                  {availableCategories.map((cat) => (
                    <option key={cat.title} value={cat.title}>
                      {cat.title} ({cat.count} varian • Hal. {cat.bookPage})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-7 relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama pembukaan, varian, kode ECO (mis. B90, C50), atau langkah (mis. 1.e4 c5, Kf3)..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#111726] border border-amber-500/20 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Count header */}
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs uppercase tracking-widest font-bold text-gray-400">
              Menampilkan {filteredOpenings.length} Pembukaan &amp; Variasi dalam {groupedOpenings.length} Kategori
            </h2>
            {(searchQuery || activeEcoGroup !== 'all' || selectedCategory !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveEcoGroup('all');
                  setSelectedCategory('all');
                }}
                className="text-xs text-amber-400 hover:text-amber-300 font-medium cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>

          {/* Grouped Categories Sections */}
          {groupedOpenings.length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#101522] border border-amber-500/15 text-center">
              <p className="text-sm text-gray-300">
                Tidak ada pembukaan yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveEcoGroup('all');
                  setSelectedCategory('all');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-amber-500 text-gray-950 font-bold text-xs cursor-pointer"
              >
                Tampilkan Semua Pembukaan
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedOpenings.map(([catTitle, items]) => {
                const isCollapsed = Boolean(collapsedCats[catTitle]);
                const doneInCat = items.filter((it) =>
                  progress.completedLessons.includes(it.id)
                ).length;

                return (
                  <div
                    key={catTitle}
                    className="rounded-2xl bg-[#0c1019] border border-amber-500/15 overflow-hidden"
                  >
                    {/* Category Header */}
                    <button
                      onClick={() => toggleCategoryCollapse(catTitle)}
                      className="w-full px-5 py-4 bg-gradient-to-r from-[#131927] to-[#0e131e] flex items-center justify-between gap-3 text-left hover:bg-[#161d2d] transition-colors cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                          {catTitle}
                        </h3>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">
                          {items.length} Materi
                        </span>
                        {doneInCat > 0 && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                            ✓ {doneInCat} Selesai
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-gray-400 shrink-0">
                        <span className="text-[11px] hidden sm:inline">
                          {isCollapsed ? 'Buka' : 'Tutup'}
                        </span>
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronUp className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {/* Cards Grid */}
                    {!isCollapsed && (
                      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {items.map((lesson) => {
                          const isDone = progress.completedLessons.includes(lesson.id);

                          return (
                            <Link
                              key={lesson.id}
                              href={`/pembukaan/${lesson.slug}`}
                              className={`group p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                                isDone
                                  ? 'bg-[#0f1724]/90 border-emerald-500/30 hover:border-emerald-400/50'
                                  : 'bg-[#101522] border-amber-500/15 hover:border-amber-400/40'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2.5">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                                      {lesson.ecoCode}
                                    </span>
                                    <span className="text-[10px] text-gray-400">
                                      Hal. {lesson.bookPage}
                                    </span>
                                  </div>

                                  {isDone ? (
                                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30">
                                      <CheckCircle2 className="w-3 h-3" />
                                      <span>Selesai</span>
                                    </span>
                                  ) : (
                                    <span className="text-[11px] text-gray-400">
                                      ⏱ {lesson.duration}
                                    </span>
                                  )}
                                </div>

                                <h4 className="text-base font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                                  {lesson.title}
                                </h4>

                                {/* Main line preview */}
                                <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-black/35 border border-white/[0.06] font-mono text-[11px] text-amber-200/90 truncate">
                                  {lesson.mainLine}
                                </div>

                                {lesson.gmPlayers && (
                                  <p className="text-[11px] text-gray-400 mt-2 truncate">
                                    🏆 GM: {lesson.gmPlayers}
                                  </p>
                                )}
                              </div>

                              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                                <span className="text-gray-400">
                                  {lesson.stepCount} Langkah Interaktif
                                </span>
                                <span className="font-semibold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                                  <span>Pelajari</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: TEORI & TUJUAN PEMBUKAAN (BAB 1 BUKU) ================= */}
      {activeTab === 'theory' && (
        <div className="space-y-8">
          {/* 4 Tujuan Pembukaan */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
                4 Tujuan Utama Pembukaan Catur
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Dirangkum dari Bab 1 Buku Pintar Pembukaan Catur — Fienso Suharsono (hal. 2–5).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {OPENING_GOALS.map((goal) => (
                <div
                  key={goal.number}
                  className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#121826] to-[#0c1018] border border-amber-500/20"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {goal.number}
                    </span>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                      {goal.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-3">
                    {goal.description}
                  </p>
                  <ul className="space-y-1.5 text-xs text-gray-300">
                    {goal.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Istilah Penting Pembukaan */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Kamus Istilah Pembukaan Catur
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Pahami perbedaan Opening, Defence, Gambit, System, Attack, dan Novelty.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {OPENING_CONCEPTS.map((c) => (
                <div
                  key={c.term}
                  className="p-4 rounded-2xl bg-[#101522] border border-amber-500/15 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-amber-400 block mb-1">
                      {c.english}
                    </span>
                    <h3 className="text-sm font-serif font-bold text-white mb-2">{c.term}</h3>
                    <p className="text-xs text-gray-300 leading-relaxed">{c.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick CTA to Lesson 0 */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/15 to-amber-500/5 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-serif font-bold text-white">
                Ingin Melihat Praktik 3 Prinsip Emas di Papan?
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                Pelajari simulasi langkah demi langkah untuk mencegah blunder di 10 langkah pertama.
              </p>
            </div>
            <Link
              href="/pembukaan/tiga-prinsip-emas-pembukaan"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs shrink-0 transition-colors"
            >
              <span>Buka Simulasi Papan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* ================= TAB 3: INDEKS ECO A00-E99 (LAMPIRAN 1) ================= */}
      {activeTab === 'eco' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0d121d] border border-amber-500/15 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'A', 'B', 'C', 'D', 'E'] as const).map((letter) => (
                <button
                  key={letter}
                  onClick={() => setEcoLetterFilter(letter)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    ecoLetterFilter === letter
                      ? 'bg-amber-500 text-gray-950'
                      : 'bg-white/[0.05] text-gray-400 hover:text-white'
                  }`}
                >
                  {letter === 'all' ? 'Semua (A–E)' : `Seri ${letter}00`}
                </button>
              ))}
            </div>

            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={ecoSearch}
                onChange={(e) => setEcoSearch(e.target.value)}
                placeholder="Cari kode ECO (mis. B90, C65) atau nama..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#111726] border border-amber-500/20 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="text-xs text-gray-400 px-1">
            Menampilkan {filteredEcoCodes.length} dari {ECO_CATALOG.length} kode resmi ECO (Lampiran 1 Buku Pintar Pembukaan Catur).
          </div>

          <div className="rounded-2xl bg-[#0c1019] border border-amber-500/15 overflow-hidden">
            <div className="max-h-[560px] overflow-y-auto divide-y divide-white/[0.05]">
              {filteredEcoCodes.map((entry) => (
                <div
                  key={entry.code}
                  className="px-4 py-3 flex items-center gap-4 hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25 shrink-0">
                    {entry.code}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-200">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
