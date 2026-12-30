export interface LessonStep {
  moveNumber: string;
  pieceMoved: string;
  fromSquare?: string;
  toSquare?: string;
  fen: string;
  title: string;
  explanation: string;
  tacticalPurpose: string;
  highlightSquares?: string[];
}

export interface GmGameExample {
  players: string;
  eco: string;
  event: string;
  result?: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'basics' | 'openings' | 'tactics';
  categoryGroup?: string;
  ecoGroup?: 'terbuka' | 'semi-terbuka' | 'tertutup' | 'semi-tertutup' | 'sayap-langka';
  ecoCode?: string;
  bookPage?: number;
  mainLine?: string;
  mainLineIndo?: string;
  gmExample?: GmGameExample;
  difficulty: 'Pemula (Dari Nol)' | 'Menengah (Masih Cupu)' | 'Taktik Lanjutan';
  duration: string;
  icon: string;
  summary: string;
  initialFen: string;
  steps: LessonStep[];
  proTips: string[];
}

export const LESSON_CATEGORY_META: Record<
  Lesson['category'],
  { route: string; label: string }
> = {
  basics: { route: '/dasar', label: 'Dasar Catur' },
  openings: { route: '/pembukaan', label: 'Pembukaan' },
  tactics: { route: '/taktik', label: 'Taktik' },
};

/** Returns the App Router path for a lesson based on its category and slug. */
export function getLessonHref(lesson: Pick<Lesson, 'category' | 'slug'>): string {
  return `${LESSON_CATEGORY_META[lesson.category].route}/${lesson.slug}`;
}

export const LESSONS: Lesson[] = [
  {
    "id": "b1",
    "slug": "pengenalan-papan",
    "title": "Pengenalan Papan Catur & Koordinat",
    "subtitle": "Langkah pertama memahami medan tempur 64 petak",
    "category": "basics",
    "difficulty": "Pemula (Dari Nol)",
    "duration": "3 Menit",
    "icon": "Grid",
    "summary": "Papan catur terdiri dari 64 petak (32 terang dan 32 gelap). Setiap petak memiliki nama koordinat dari a1 sampai h8.",
    "initialFen": "8/8/8/8/8/8/8/8 w - - 0 1",
    "proTips": [
      "Ingat rumus \"White on Right\": petak pojok kanan bawah selalu putih.",
      "Ratu selalu berdiri di petak warnanya sendiri (Ratu putih di d1, Ratu hitam di d8)."
    ],
    "steps": [
      {
        "moveNumber": "Langkah 1",
        "pieceMoved": "Petak Sudut Kanan Bawah",
        "fromSquare": "",
        "toSquare": "h1",
        "fen": "8/8/8/8/8/8/8/8 w - - 0 1",
        "title": "Aturan Emas: Petak Kanan Bawah Selalu Putih",
        "explanation": "Sebelum menyusun bidak, pastikan sudut kanan bawah dari sisi kamu adalah petak TERANG (Putih). Istilah catur internasionalnya: \"White on right\".",
        "tacticalPurpose": "Mencegah salah orientasi papan sebelum pertandingan dimulai.",
        "highlightSquares": [
          "h1",
          "a8"
        ]
      },
      {
        "moveNumber": "Langkah 2",
        "pieceMoved": "Koordinat Papan",
        "fromSquare": "",
        "toSquare": "e4",
        "fen": "8/8/8/8/8/8/8/8 w - - 0 1",
        "title": "Mengenal Lajur (Files) dan Baris (Ranks)",
        "explanation": "Huruf a sampai h disebut LAJUR (garis vertikal ke atas). Angka 1 sampai 8 disebut BARIS (garis horizontal dari kiri ke kanan). Pertemuan keduanya menjadi nama petak, contoh: e4 atau d5.",
        "tacticalPurpose": "Menjadi sistem GPS catur untuk membaca dan mencatat langkah.",
        "highlightSquares": [
          "e4",
          "d5",
          "c3",
          "f6"
        ]
      },
      {
        "moveNumber": "Langkah 3",
        "pieceMoved": "Susunan 32 Bidak",
        "fromSquare": "",
        "toSquare": "d1",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Semua Bidak",
        "explanation": "Baris ke-1 untuk perwira Putih, baris ke-2 untuk pion Putih. Baris ke-7 untuk pion Hitam, baris ke-8 untuk perwira Hitam. Ingat: Ratu Putih selalu di petak putih (d1), Ratu Hitam di petak hitam (d8).",
        "tacticalPurpose": "Fondasi standar pertandingan catur di seluruh dunia.",
        "highlightSquares": [
          "d1",
          "d8",
          "e1",
          "e8"
        ]
      }
    ]
  },
  {
    "id": "b2",
    "slug": "pion-prajurit-terdepan",
    "title": "Pion (Pawn): Prajurit Garis Depan",
    "subtitle": "Kecil tapi bisa bertransformasi jadi Ratu mematikan",
    "category": "basics",
    "difficulty": "Pemula (Dari Nol)",
    "duration": "4 Menit",
    "icon": "Footprints",
    "summary": "Pion bernilai 1 poin. Pion hanya maju ke depan, tidak pernah bisa mundur, dan cara melangkah serta memakannya berbeda!",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "proTips": [
      "Pion tidak bisa mundur seumur hidupnya, jadi pikirkan matang-matang sebelum memajukannya.",
      "Pion terkuat ada di petak tengah (e4 dan d4) karena mengontrol petak penting musuh."
    ],
    "steps": [
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        "title": "Langkah Awal: Pilihan 1 atau 2 Petak",
        "explanation": "Dari posisi awalnya (baris ke-2 untuk putih, baris ke-7 untuk hitam), pion BOLEH maju 2 petak sekaligus, atau 1 petak saja. Setelah meninggalkan posisi awal, pion hanya boleh maju 1 petak ke depan.",
        "tacticalPurpose": "Membuka jalan pengembangan perwira dan menguasai pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "3... exd4",
        "pieceMoved": "Pion Hitam dari E5 ke D4 (Makan Diagonal)",
        "fromSquare": "e5",
        "toSquare": "d4",
        "fen": "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
        "title": "Cara Makan: Hanya Secara Diagonal (Miring)",
        "explanation": "Pion berjalan LURUS ke depan, tetapi MAKAN secara MIRING (diagonal) 1 petak ke depan. Jika ada bidak tepat di depan pion, pion terhalang dan tidak bisa bergerak atau memakannya.",
        "tacticalPurpose": "Menghabisi bidak lawan yang berada di petak diagonal depan.",
        "highlightSquares": [
          "e5",
          "d4"
        ]
      },
      {
        "moveNumber": "Promosi",
        "pieceMoved": "Pion Putih Mencapai Baris 8",
        "fromSquare": "e7",
        "toSquare": "e8",
        "fen": "4k3/4P3/8/8/8/8/8/4K3 w - - 0 1",
        "title": "Keajaiban Promosi Pion",
        "explanation": "Jika pion berhasil berjalan sampai ke baris paling ujung (baris ke-8 untuk putih, baris ke-1 untuk hitam), pion DAPAT BERUBAH menjadi Ratu, Benteng, Gajah, atau Kuda! Biasanya pemain memilih Ratu.",
        "tacticalPurpose": "Mendapatkan kembali perwira terkuat (Ratu 9 poin) dari pion murah.",
        "highlightSquares": [
          "e7",
          "e8"
        ]
      }
    ]
  },
  {
    "id": "b3",
    "slug": "kuda-senjata-melompat",
    "title": "Kuda (Knight): Sang Pelompat Lincah",
    "subtitle": "Satu-satunya bidak yang bisa melompati bidak lain",
    "category": "basics",
    "difficulty": "Pemula (Dari Nol)",
    "duration": "4 Menit",
    "icon": "ShieldAlert",
    "summary": "Kuda bernilai 3 poin. Kuda bergerak dengan pola huruf L: 2 petak lurus dan 1 petak belok. Kuda bisa melompati bidak teman maupun lawan.",
    "initialFen": "8/8/8/8/4N3/8/8/8 w - - 0 1",
    "proTips": [
      "Bawa kuda ke petak tengah agar bisa mengontrol lebih banyak petak musuh.",
      "Kuda adalah raja taktik garpu (fork) karena polanya yang sulit diprediksi lawan pemula."
    ],
    "steps": [
      {
        "moveNumber": "Langkah Huruf L",
        "pieceMoved": "Kuda Putih di E4",
        "fromSquare": "e4",
        "toSquare": "f6",
        "fen": "8/8/8/8/4N3/8/8/8 w - - 0 1",
        "title": "Pola Huruf \"L\" yang Unik",
        "explanation": "Dari petak tengah (e4), Kuda bisa melangkah ke 8 petak berbeda (d6, f6, c5, g5, c3, g3, d2, f2). Perhatikan: Jika kuda berdiri di petak gelap, langkah berikutnya PASTI mendarat di petak terang!",
        "tacticalPurpose": "Bermanuver ke petak yang tidak bisa dijangkau bidak garis lurus.",
        "highlightSquares": [
          "d6",
          "f6",
          "c5",
          "g5",
          "c3",
          "g3",
          "d2",
          "f2"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "title": "Kuda Bisa Melompati Bidak Lain",
        "explanation": "Bahkan saat barisan pion belum bergerak, Kuda langsung bisa melompat keluar ke f3 atau c3. Tidak ada bidak lain yang punya kemampuan melompat seperti ini.",
        "tacticalPurpose": "Mempercepat perkembangan perwira minor ke medan tempur.",
        "highlightSquares": [
          "g1",
          "f3"
        ]
      },
      {
        "moveNumber": "Perbandingan Posisi",
        "pieceMoved": "Kuda di Pojok Papan A1",
        "fromSquare": "a1",
        "toSquare": "c2",
        "fen": "8/8/8/8/8/8/8/N7 w - - 0 1",
        "title": "Kuda di Pojok Papan Sangat Lemah",
        "explanation": "Ada pepatah catur terkenal: \"A knight on the rim is dim\" (Kuda di pinggiran itu redup). Di pojok (a1), kuda hanya menguasai 2 petak! Di tengah papan (e4), kuda menguasai 8 petak.",
        "tacticalPurpose": "Pelajaran posisi: selalu bawa kuda ke pusat papan.",
        "highlightSquares": [
          "b3",
          "c2"
        ]
      }
    ]
  },
  {
    "id": "b4",
    "slug": "gajah-dan-benteng",
    "title": "Gajah & Benteng: Sniper Jarak Jauh",
    "subtitle": "Gajah menyapu diagonal, Benteng merajai garis lurus",
    "category": "basics",
    "difficulty": "Pemula (Dari Nol)",
    "duration": "4 Menit",
    "icon": "Compass",
    "summary": "Gajah bernilai 3 poin (diagonal). Benteng bernilai 5 poin (horizontal & vertikal). Keduanya adalah penyerang jarak jauh yang sangat mematikan.",
    "initialFen": "8/8/8/4B3/8/8/8/8 w - - 0 1",
    "proTips": [
      "Memiliki sepasang gajah (Bishop Pair) sering kali memberi keunggulan besar saat papan mulai terbuka.",
      "Tempatkan benteng di lajur kosong (open file) agar bentengmu bisa menerobos kamp lawan."
    ],
    "steps": [
      {
        "moveNumber": "Gerakan Gajah",
        "pieceMoved": "Gajah Terang di E5",
        "fromSquare": "e5",
        "toSquare": "h8",
        "fen": "8/8/8/4B3/8/8/8/8 w - - 0 1",
        "title": "Gajah (Bishop): Penguasa Diagonal",
        "explanation": "Gajah hanya bergerak secara diagonal sejauh petak yang kosong. Gajah yang mulai di petak terang akan selamanya berada di petak terang, begitu pula gajah petak gelap.",
        "tacticalPurpose": "Menembak sasaran jarak jauh melintasi seisi papan.",
        "highlightSquares": [
          "a1",
          "b2",
          "c3",
          "d4",
          "f6",
          "g7",
          "h8",
          "b8",
          "c7",
          "d6",
          "f4",
          "g3",
          "h2"
        ]
      },
      {
        "moveNumber": "Gerakan Benteng",
        "pieceMoved": "Benteng Putih di E4",
        "fromSquare": "e4",
        "toSquare": "e8",
        "fen": "8/8/8/8/4R3/8/8/8 w - - 0 1",
        "title": "Benteng (Rook): Penguasa Garis Lurus",
        "explanation": "Benteng bergerak lurus ke depan, belakang, kiri, atau kanan sebanyak petak yang diinginkan. Benteng sangat kuat di akhir permainan dan menyukai lajur terbuka tanpa pion.",
        "tacticalPurpose": "Mengontrol lajur terbuka (open files) dan baris ke-7.",
        "highlightSquares": [
          "e1",
          "e2",
          "e3",
          "e5",
          "e6",
          "e7",
          "e8",
          "a4",
          "b4",
          "c4",
          "d4",
          "f4",
          "g4",
          "h4"
        ]
      }
    ]
  },
  {
    "id": "b5",
    "slug": "menteri-dan-raja",
    "title": "Menteri (Ratu) & Raja: Pemimpin Perang",
    "subtitle": "Bidak terkuat dan bidak terpenting yang wajib dilindungi",
    "category": "basics",
    "difficulty": "Pemula (Dari Nol)",
    "duration": "4 Menit",
    "icon": "Crown",
    "summary": "Menteri bernilai 9 poin (gabungan Benteng + Gajah). Raja bernilai tak terhingga karena jika Raja mati (Skakmat), permainan langsung selesai!",
    "initialFen": "8/8/8/3Q4/8/8/8/4K3 w - - 0 1",
    "proTips": [
      "Kesalahan nomor 1 pemain cupu: Mengeluarkan Ratu di langkah ke-2 atau ke-3. Simpan ratu sampai perwira lain siap membantu!",
      "Lindungi rajamu seawal mungkin dengan melakukan rokade."
    ],
    "steps": [
      {
        "moveNumber": "Gerakan Ratu",
        "pieceMoved": "Menteri Putih di D5",
        "fromSquare": "d5",
        "toSquare": "h5",
        "fen": "8/8/8/3Q4/8/8/8/4K3 w - - 0 1",
        "title": "Menteri (Queen): Senjata Pemusnah Massal",
        "explanation": "Menteri bisa bergerak ke arah mana pun (lurus vertikal, horizontal, maupun diagonal) sejauh tidak terhalang. Jangan keluarkan Menteri terlalu cepat di awal babak karena mudah diusir perwira musuh!",
        "tacticalPurpose": "Mendominasi 27 petak sekaligus dari tengah papan.",
        "highlightSquares": [
          "d1",
          "d2",
          "d3",
          "d4",
          "d6",
          "d7",
          "d8",
          "a5",
          "b5",
          "c5",
          "e5",
          "f5",
          "g5",
          "h5"
        ]
      },
      {
        "moveNumber": "Gerakan Raja",
        "pieceMoved": "Raja Putih di E3",
        "fromSquare": "e3",
        "toSquare": "e4",
        "fen": "8/8/8/8/8/4K3/8/8 w - - 0 1",
        "title": "Raja (King): Nyawa Seluruh Pasukan",
        "explanation": "Raja hanya bisa bergerak 1 petak ke segala arah. Raja TIDAK BOLEH melangkah ke petak yang sedang diserang oleh bidak lawan (tidak boleh bunuh diri).",
        "tacticalPurpose": "Menjaga keselamatan diri dan memimpin di babak akhir (endgame).",
        "highlightSquares": [
          "d3",
          "d4",
          "d5",
          "e5",
          "f5",
          "f4",
          "f3",
          "e3"
        ]
      }
    ]
  },
  {
    "id": "b6",
    "slug": "aturan-spesial-rokade-en-passant",
    "title": "Aturan Spesial: Rokade, En Passant & Promosi",
    "subtitle": "Trik resmi catur yang sering bikin pemain pemula bingung",
    "category": "basics",
    "difficulty": "Pemula (Dari Nol)",
    "duration": "5 Menit",
    "icon": "Sparkles",
    "summary": "Tiga aturan khusus dalam catur: Rokade (Castling) untuk mengamankan raja, En Passant untuk pion, dan Promosi pion menjadi Menteri.",
    "initialFen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5",
    "proTips": [
      "Rokade secepat mungkin (biasanya dalam 5-10 langkah pertama).",
      "En Passant hanya berlaku 1 putaran saja. Jika kamu menunda 1 langkah, hak En Passant hilang."
    ],
    "steps": [
      {
        "moveNumber": "5. O-O",
        "pieceMoved": "Raja Putih Rokade dari E1 ke G1",
        "fromSquare": "e1",
        "toSquare": "g1",
        "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq - 2 5",
        "title": "Rokade (Castling): Amankan Raja Sekaligus Aktifkan Benteng",
        "explanation": "Raja bergeser 2 petak ke arah Benteng, dan Benteng melompati Raja ke petak sebelahnya. Syarat: Raja dan Benteng belum pernah bergerak, jalan di antaranya kosong, dan raja tidak sedang diserang.",
        "tacticalPurpose": "Mengamankan nyawa raja di sayap dan menghubungkan benteng.",
        "highlightSquares": [
          "g1",
          "f1"
        ]
      },
      {
        "moveNumber": "3. exf6",
        "pieceMoved": "Pion Putih Makan En Passant dari E5 ke F6",
        "fromSquare": "e5",
        "toSquare": "f6",
        "fen": "rnbqkbnr/ppp1p1pp/5P2/3p4/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 3",
        "title": "En Passant: Memakan Pion yang Melompat",
        "explanation": "Jika pion lawan melompat 2 petak dan mendarat tepat sejajar di sebelah pionmu, kamu berhak memakannya secara diagonal seolah-olah lawan hanya melangkah 1 petak. Wajib dilakukan seketika pada giliran tersebut!",
        "tacticalPurpose": "Mencegah lawan melewati petak serang pion kita tanpa hukuman.",
        "highlightSquares": [
          "f6",
          "f5",
          "e5"
        ]
      }
    ]
  },
  {
    "id": "b7",
    "slug": "skak-skakmat-dan-remis",
    "title": "Skak, Skakmat vs Remis (Draw)",
    "subtitle": "Ketahui beda menang mutlak dan blunder berakhir seri",
    "category": "basics",
    "difficulty": "Pemula (Dari Nol)",
    "duration": "4 Menit",
    "icon": "Trophy",
    "summary": "Skak adalah ancaman terhadap raja. Skakmat adalah akhir permainan karena raja tak bisa selamat. Remis (Stalemate) terjadi saat lawan tidak bisa gerak tapi tidak skak.",
    "initialFen": "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
    "proTips": [
      "Sebelum melangkah saat posisi unggul jauh, selalu pastikan raja lawan masih memiliki langkah legal atau berada dalam posisi skak!",
      "Tiga cara selamat dari skak (CPR): Capture (Makan penyerang), Protect (Tutup jalur), Run (Lari petak aman)."
    ],
    "steps": [
      {
        "moveNumber": "Stalemate (Paten)",
        "pieceMoved": "Raja Hitam Terkunci di H8",
        "fromSquare": "",
        "toSquare": "h8",
        "fen": "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
        "title": "Blunder Klasik: Paten / Stalemate (Remis)",
        "explanation": "Lihat posisi ini: Giliran Hitam jalan. Raja Hitam TIDAK sedang diserang (tidak skak), tapi semua petak di sekitarnya dikuasai Putih. Hitam tidak punya langkah legal. Hasilnya: REMIS (SERI)! Putih gagal menang karena ceroboh.",
        "tacticalPurpose": "Peringatan keras: selalu berikan ruang gerak jika tidak sedang men-skak.",
        "highlightSquares": [
          "g8",
          "h7"
        ]
      },
      {
        "moveNumber": "Skakmat!",
        "pieceMoved": "Ratu Putih Menskak Raja Hitam",
        "fromSquare": "f7",
        "toSquare": "g8",
        "fen": "6k1/5Q2/6K1/8/8/8/8/8 b - - 0 1",
        "title": "Skakmat (Checkmate): Kemenangan Sempurna",
        "explanation": "Sekarang Ratu berdiri di f7 sambil men-skak Raja Hitam di g8. Raja tidak bisa kabur, tidak ada yang bisa makan Ratu (karena dijaga Raja Putih), dan tidak bisa ditutup. PUTIH MENANG!",
        "tacticalPurpose": "Tujuan akhir dari setiap permainan catur.",
        "highlightSquares": [
          "f7",
          "g8",
          "h8"
        ]
      }
    ]
  },
  {
    "id": "t1",
    "slug": "taktik-garpu-fork",
    "title": "Garpu (Fork): Serangan Bercabang Mematikan",
    "subtitle": "Satu langkah menyerang dua atau lebih bidak berharga",
    "category": "tactics",
    "difficulty": "Taktik Lanjutan",
    "duration": "4 Menit",
    "icon": "GitFork",
    "summary": "Fork terjadi ketika satu bidak (terutama Kuda atau Pion) menyerang dua atau lebih bidak musuh secara bersamaan. Lawan hanya bisa menyelamatkan satu bidak!",
    "initialFen": "4k3/8/8/8/3N4/8/4q3/4K3 w - - 0 1",
    "proTips": [
      "Selalu cari peluang di mana Raja dan Ratu lawan berada di petak dengan warna yang sama—kuda sangat ahli melakukan fork di kondisi ini.",
      "Pion juga bisa melakukan fork mematikan jika dua perwira musuh berdiri sejajar di depannya."
    ],
    "steps": [
      {
        "moveNumber": "1. Nf6+",
        "pieceMoved": "Kuda Putih dari D4 ke F6",
        "fromSquare": "d4",
        "toSquare": "f6",
        "fen": "4k3/8/5N2/8/8/8/4q3/4K3 b - - 0 1",
        "title": "Royal Fork: Skak Raja Sekaligus Incar Ratu!",
        "explanation": "Kuda Putih melompat ke f6: menskak Raja di e8 SEKALIGUS menyerang Ratu Hitam di e2. Karena Raja sedang di-skak, Hitam WAJIB melarikan rajanya. Langkah berikutnya: Kuda memakan Ratu!",
        "tacticalPurpose": "Memenangkan materi ratu secara mutlak.",
        "highlightSquares": [
          "f6",
          "e8",
          "e2"
        ]
      }
    ]
  },
  {
    "id": "t2",
    "slug": "taktik-paku-pin",
    "title": "Paku (Pin): Bidak Musuh Lumpuh Total",
    "subtitle": "Bikin perwira lawan terdiam kaku tak bisa berkutik",
    "category": "tactics",
    "difficulty": "Taktik Lanjutan",
    "duration": "4 Menit",
    "icon": "Pin",
    "summary": "Pin terjadi ketika bidak jarak jauhmu (Gajah, Benteng, Menteri) membidik bidak musuh yang berada di depan sasaran lebih berharga (terutama Raja).",
    "initialFen": "4k3/8/8/4b3/8/8/8/4R1K1 w - - 0 1",
    "proTips": [
      "Pepatah GM: \"Put pressure on the pinned piece!\" (Tambahkan penyerang ke bidak yang sedang kena pin, biasanya dengan memajukan pion murah).",
      "Pin relatif (di belakangnya ada Ratu) juga sangat kuat karena lawan akan rugi besar jika memindahkan bidak tersebut."
    ],
    "steps": [
      {
        "moveNumber": "Absolute Pin",
        "pieceMoved": "Benteng Putih di E1 Memaku Gajah E5",
        "fromSquare": "e1",
        "toSquare": "e8",
        "fen": "4k3/8/8/4b3/8/8/8/4R1K1 w - - 0 1",
        "title": "Absolute Pin: Haram Hukumnya Bergerak",
        "explanation": "Benteng Putih di e1 membidik Gajah Hitam di e5. Di belakang gajah ada Raja Hitam di e8. Gajah tersebut TIDAK BOLEH bergerak sama sekali karena jika bergerak, Raja akan kena skak ilegal!",
        "tacticalPurpose": "Melumpuhkan bidak musuh sehingga mudah dimakan pada langkah berikutnya.",
        "highlightSquares": [
          "e1",
          "e5",
          "e8"
        ]
      }
    ]
  },
  {
    "id": "t3",
    "slug": "taktik-tusukan-skewer",
    "title": "Tusukan / Sate (Skewer)",
    "subtitle": "Kebalikan dari Pin: sasaran berharga di depan dipaksa lari",
    "category": "tactics",
    "difficulty": "Taktik Lanjutan",
    "duration": "4 Menit",
    "icon": "Crosshair",
    "summary": "Skewer mirip sate: kamu menyerang bidak paling berharga lawan di depan (misal Raja atau Ratu), memaksanya minggir, sehingga bidak di belakangnya tertusuk dan kena santap.",
    "initialFen": "8/8/4k3/8/8/8/8/B3r1K1 w - - 0 1",
    "proTips": [
      "Skewer sering terjadi di babak akhir (endgame) saat papan mulai sepi dan perwira besar berkeliaran di satu garis lurus."
    ],
    "steps": [
      {
        "moveNumber": "Skewer",
        "pieceMoved": "Gajah Putih di A1 Menusuk Raja E5",
        "fromSquare": "a1",
        "toSquare": "e1",
        "fen": "8/8/4k3/8/8/8/8/B3r1K1 w - - 0 1",
        "title": "Tusukan Gajah Mematikan",
        "explanation": "Gajah menyerang Raja yang berdiri di depan Benteng musuh. Raja wajib lari menyelamatkan diri, dan saat Raja menyingkir, Benteng di belakangnya langsung dimakan!",
        "tacticalPurpose": "Memaksa bidak bernilai tinggi kabur untuk memakan bidak di belakangnya.",
        "highlightSquares": [
          "a1",
          "e5",
          "e1"
        ]
      }
    ]
  },
  {
    "id": "t4",
    "slug": "skakmat-baris-belakang-back-rank",
    "title": "Back-Rank Mate: Jebakan Maut Baris Belakang",
    "subtitle": "Raja terkurung oleh pionnya sendiri tanpa celah udara",
    "category": "tactics",
    "difficulty": "Taktik Lanjutan",
    "duration": "4 Menit",
    "icon": "Skull",
    "summary": "Salah satu skakmat paling sering terjadi di level pemula dan cupu: Raja sudah rokade, tetapi ketiga pion pelindungnya belum pernah maju sehingga raja terjebak di baris ke-8.",
    "initialFen": "6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1",
    "proTips": [
      "Untuk mencegah Back-rank mate: Majukan satu pion (misal h6 atau g6) untuk memberi rajamu \"Luft\" (lubang angin bernapas).",
      "Selalu cek apakah baris belakang lawan dijaga oleh benteng lain sebelum mengeksekusi."
    ],
    "steps": [
      {
        "moveNumber": "1. Re8#",
        "pieceMoved": "Benteng Putih dari E1 ke E8 (Skakmat)",
        "fromSquare": "e1",
        "toSquare": "e8",
        "fen": "4R1k1/5ppp/8/8/8/8/8/6K1 b - - 1 1",
        "title": "Benteng Meluncur ke Baris 8: Mat Seketika!",
        "explanation": "Benteng Putih meluncur ke e8. Raja Hitam tidak bisa lari ke f7, g7, atau h7 karena terhalang oleh pion-pionnya sendiri. Permainan langsung berakhir kemenangan untuk Putih!",
        "tacticalPurpose": "Mengeksekusi skakmat memanfaatkan kelemahan baris belakang.",
        "highlightSquares": [
          "e8",
          "g8",
          "f7",
          "g7",
          "h7"
        ]
      }
    ]
  }
];
