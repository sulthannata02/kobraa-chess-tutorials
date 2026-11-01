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

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'basics' | 'openings' | 'tactics';
  difficulty: 'Pemula (Dari Nol)' | 'Menengah (Masih Cupu)' | 'Taktik Lanjutan';
  duration: string;
  icon: string;
  summary: string;
  initialFen: string;
  steps: LessonStep[];
  proTips: string[];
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
    "id": "o1",
    "slug": "tiga-prinsip-emas-pembukaan",
    "title": "3 Prinsip Emas Pembukaan (Stop Blunder)",
    "subtitle": "Wajib dipahami sebelum menghafal langkah apa pun",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "5 Menit",
    "icon": "Key",
    "summary": "Pemain cupu sering melakukan 3 kesalahan fatal: jalan pion pinggir, mengeluarkan menteri terlalu dini, dan lupa mengamankan raja. Terapkan 3 aturan ini!",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "Prinsip 1: Kuasai Petak Pusat dengan Pion",
        "explanation": "Putih melangkahkan Pion dari e2 ke e4 (1. e4). Langkah ini langsung mengontrol dua petak sentral penting musuh (d5 dan f5) serta membuka jalan bagi Menteri dan Gajah terang.",
        "tacticalPurpose": "Mengontrol ruang pusat papan dan membuka jalan pengembangan perwira.",
        "highlightSquares": [
          "e2",
          "e4",
          "d5",
          "f5"
        ]
      },
      {
        "moveNumber": "1... e5",
        "pieceMoved": "Pion Hitam dari E7 ke E5",
        "fromSquare": "e7",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "Hitam Menolak Kalah Ruang Sentral",
        "explanation": "Hitam membalas dengan Pion dari e7 ke e5 (1... e5). Hitam mengontrol petak d4 dan f4, mencegah Putih langsung memainkan d4 dengan gratis.",
        "tacticalPurpose": "Mempertahankan keseimbangan ruang di pusat papan.",
        "highlightSquares": [
          "e7",
          "e5",
          "d4",
          "f4"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "Prinsip 2: Kembangkan Perwira Minor (Kuda Dulu)",
        "explanation": "Putih melangkahkan Kuda dari g1 ke f3 (2. Nf3). Kuda melompat aktif ke petak terbaiknya, mengontrol petak sentral d4 dan langsung menyerang pion e5 milik Hitam.",
        "tacticalPurpose": "Mengembangkan perwira minor sekaligus memberikan ancaman nyata.",
        "highlightSquares": [
          "g1",
          "f3",
          "e5",
          "d4"
        ]
      },
      {
        "moveNumber": "2... Nc6",
        "pieceMoved": "Kuda Hitam dari B8 ke C6",
        "fromSquare": "b8",
        "toSquare": "c6",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "title": "Hitam Menjaga Bidak Sekaligus Berkembang",
        "explanation": "Hitam melangkahkan Kuda dari b8 ke c6 (2... Nc6). Kuda Hitam menjaga pion e5 yang sedang diincar Kuda putih, sambil ikut mengontrol petak d4.",
        "tacticalPurpose": "Bertahan aktif: menjaga pion sambil mengembangkan pasukan.",
        "highlightSquares": [
          "b8",
          "c6",
          "e5"
        ]
      },
      {
        "moveNumber": "3. Bc4",
        "pieceMoved": "Gajah Putih dari F1 ke C4",
        "fromSquare": "f1",
        "toSquare": "c4",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "title": "Kembangkan Gajah Membidik Titik Lemah",
        "explanation": "Putih melangkahkan Gajah dari f1 ke c4 (3. Bc4). Gajah aktif di diagonal terbuka dan langsung mengincar titik f7, yaitu titik paling lemah dalam pertahanan Hitam.",
        "tacticalPurpose": "Menempatkan gajah di jalur serangan strategis.",
        "highlightSquares": [
          "f1",
          "c4",
          "f7"
        ]
      },
      {
        "moveNumber": "3... Bc5",
        "pieceMoved": "Gajah Hitam dari F8 ke C5",
        "fromSquare": "f8",
        "toSquare": "c5",
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "title": "Hitam Mengembangkan Gajah Secara Seimbang",
        "explanation": "Hitam melangkahkan Gajah dari f8 ke c5 (3... Bc5). Hitam tidak membiarkan putih leluasa dan ikut mengaktifkan gajahnya sebelum melakukan rokade.",
        "tacticalPurpose": "Mengembangkan gajah dan mengontrol petak d4.",
        "highlightSquares": [
          "f8",
          "c5",
          "d4"
        ]
      },
      {
        "moveNumber": "4. O-O",
        "pieceMoved": "Raja Putih dari E1 ke G1",
        "fromSquare": "e1",
        "toSquare": "g1",
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
        "title": "Prinsip 3: Amankan Raja Secepatnya (Rokade)",
        "explanation": "Putih melakukan Rokade Pendek (4. O-O). Raja berpindah dari e1 ke g1, terlindung di balik tembok 3 pion (f2, g2, h2), sementara Benteng masuk ke f1 siap menyerang.",
        "tacticalPurpose": "Mengamankan nyawa Raja dan mengaktifkan Benteng ke lajur tengah.",
        "highlightSquares": [
          "e1",
          "g1",
          "g1",
          "f1"
        ]
      }
    ],
    "proTips": [
      "Jangan gerakkan pion lebih dari 2-3 kali di 8 langkah pertama.",
      "Kembangkan Kuda dan Gajah sebelum memikirkan serangan besar.",
      "Hubungkan kedua bentengmu (tanda bahwa fase pembukaan telah selesai)."
    ]
  },
  {
    "id": "o2",
    "slug": "italian-game-giuoco-piano",
    "title": "Italian Game: Giuoco Piano (Main Line)",
    "subtitle": "Pembukaan klasik paling logis dan mematikan di dunia",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Sword",
    "summary": "Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3) adalah senjata favorit para Juara Dunia. Putih membangun pusat pion raksasa dengan c3 dan d4.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "Langkah Pembuka: Pion ke e4",
        "explanation": "Putih memajukan Pion dari e2 ke e4 (1. e4). Ini langkah pembuka paling agresif dan populer di dunia.",
        "tacticalPurpose": "Menguasai petak pusat d5 & f5 serta membebaskan jalan Menteri.",
        "highlightSquares": [
          "e2",
          "e4",
          "d5",
          "f5"
        ]
      },
      {
        "moveNumber": "1... e5",
        "pieceMoved": "Pion Hitam dari E7 ke E5",
        "fromSquare": "e7",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "Respon Hitam: Pion ke e5",
        "explanation": "Hitam memajukan Pion dari e7 ke e5 (1... e5), menciptakan struktur terbuka yang simetris.",
        "tacticalPurpose": "Menahan laju petak d4 putih.",
        "highlightSquares": [
          "e7",
          "e5",
          "d4"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "Kuda Putih Menyerang e5",
        "explanation": "Kuda Putih melompat dari g1 ke f3 (2. Nf3). Kuda langsung mengancam pion hitam di e5.",
        "tacticalPurpose": "Menyerang pion lawan sambil mengembangkan perwira.",
        "highlightSquares": [
          "g1",
          "f3",
          "e5"
        ]
      },
      {
        "moveNumber": "2... Nc6",
        "pieceMoved": "Kuda Hitam dari B8 ke C6",
        "fromSquare": "b8",
        "toSquare": "c6",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "title": "Kuda Hitam Menjaga e5",
        "explanation": "Kuda Hitam melompat dari b8 ke c6 (2... Nc6) untuk melindungi pion e5.",
        "tacticalPurpose": "Menjaga pion e5 agar tidak jatuh gratis.",
        "highlightSquares": [
          "b8",
          "c6",
          "e5"
        ]
      },
      {
        "moveNumber": "3. Bc4",
        "pieceMoved": "Gajah Putih dari F1 ke C4",
        "fromSquare": "f1",
        "toSquare": "c4",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "title": "The Italian Bishop: Gajah ke c4",
        "explanation": "Gajah Putih meluncur dari f1 ke c4 (3. Bc4). Gajah membidik petak terlemah Hitam yaitu f7 yang hanya dijaga oleh Raja.",
        "tacticalPurpose": "Mengarahkan moncong serangan ke titik rawan f7.",
        "highlightSquares": [
          "f1",
          "c4",
          "f7"
        ]
      },
      {
        "moveNumber": "3... Bc5",
        "pieceMoved": "Gajah Hitam dari F8 ke C5",
        "fromSquare": "f8",
        "toSquare": "c5",
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "title": "Hitam Membalas: Giuoco Piano",
        "explanation": "Gajah Hitam dari f8 ke c5 (3... Bc5). Menandai variasi Giuoco Piano (\"Permainan Tenang\").",
        "tacticalPurpose": "Mengembangkan perwira dan mengawasi diagonal a7-g1.",
        "highlightSquares": [
          "f8",
          "c5",
          "f2"
        ]
      },
      {
        "moveNumber": "4. c3",
        "pieceMoved": "Pion Putih dari C2 ke C3",
        "fromSquare": "c2",
        "toSquare": "c3",
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 4",
        "title": "Langkah Kunci: Pion ke c3",
        "explanation": "Putih memajukan Pion dari c2 ke c3 (4. c3). Inilah inti strategi Italian Game! Putih bersiap meluncurkan 5.d4 dengan dukungan penuh pion c3.",
        "tacticalPurpose": "Mempersiapkan pembentukan duo pion sentral d4 dan e4.",
        "highlightSquares": [
          "c2",
          "c3",
          "d4"
        ]
      },
      {
        "moveNumber": "4... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5",
        "title": "Hitam Menyerang Balik Pion e4",
        "explanation": "Kuda Hitam dari g8 melompat ke f6 (4... Nf6). Hitam tidak tinggal diam dan langsung mengancam pion putih di e4.",
        "tacticalPurpose": "Menyerang titik e4 dan bersiap rokade pendek.",
        "highlightSquares": [
          "g8",
          "f6",
          "e4"
        ]
      },
      {
        "moveNumber": "5. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq - 0 5",
        "title": "Ledakan Pusat: Pion ke d4!",
        "explanation": "Putih mendorong Pion dari d2 ke d4 (5. d4)! Menyerang gajah c5 dan memaksa Hitam bertukar pion.",
        "tacticalPurpose": "Menghancurkan pusat papan dan merebut keunggulan inisiatif penuh.",
        "highlightSquares": [
          "d2",
          "d4",
          "c5"
        ]
      }
    ],
    "proTips": [
      "Gajah c4 adalah aset terbaikmu, jangan biarkan ditukar tanpa kompensasi posisi.",
      "Setelah 4.c3, siapkan dorongan 5.d4 untuk membongkar perwira hitam di c5."
    ]
  },
  {
    "id": "o3",
    "slug": "italian-game-evans-gambit",
    "title": "Italian Game: Evans Gambit (Serangan Liar)",
    "subtitle": "Korbankan satu pion untuk membantai lawan dalam belasan langkah",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Flame",
    "summary": "Ditemukan oleh Kapten William Evans pada 1827. Putih mengorbankan pion sayap b4 untuk merebut tempo serangan kilat di pusat papan.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Putih membuka dengan pion e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4",
          "d5"
        ]
      },
      {
        "moveNumber": "1... e5",
        "pieceMoved": "Pion Hitam dari E7 ke E5",
        "fromSquare": "e7",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... e5",
        "explanation": "Hitam membalas dengan e5.",
        "tacticalPurpose": "Merespons simetris.",
        "highlightSquares": [
          "e7",
          "e5",
          "d4"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "2. Nf3",
        "explanation": "Kuda g1 ke f3 menyerang e5.",
        "tacticalPurpose": "Serang e5.",
        "highlightSquares": [
          "g1",
          "f3",
          "e5"
        ]
      },
      {
        "moveNumber": "2... Nc6",
        "pieceMoved": "Kuda Hitam dari B8 ke C6",
        "fromSquare": "b8",
        "toSquare": "c6",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "title": "2... Nc6",
        "explanation": "Kuda b8 ke c6 menjaga e5.",
        "tacticalPurpose": "Pertahankan e5.",
        "highlightSquares": [
          "b8",
          "c6",
          "e5"
        ]
      },
      {
        "moveNumber": "3. Bc4",
        "pieceMoved": "Gajah Putih dari F1 ke C4",
        "fromSquare": "f1",
        "toSquare": "c4",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "title": "3. Bc4",
        "explanation": "Gajah f1 ke c4 mengincar f7.",
        "tacticalPurpose": "Incar f7.",
        "highlightSquares": [
          "f1",
          "c4",
          "f7"
        ]
      },
      {
        "moveNumber": "3... Bc5",
        "pieceMoved": "Gajah Hitam dari F8 ke C5",
        "fromSquare": "f8",
        "toSquare": "c5",
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "title": "3... Bc5",
        "explanation": "Gajah f8 ke c5.",
        "tacticalPurpose": "Kembangkan gajah.",
        "highlightSquares": [
          "f8",
          "c5"
        ]
      },
      {
        "moveNumber": "4. b4",
        "pieceMoved": "Pion Putih dari B2 ke B4",
        "fromSquare": "b2",
        "toSquare": "b4",
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R b KQkq - 0 4",
        "title": "Langkah Ajaib: 4. b4! (Evans Gambit)",
        "explanation": "Putih melempar umpan Pion b2 ke b4! Pion ini tidak dijaga sama sekali. Tujuannya memancing Gajah hitam memakannya agar Putih bisa memainkan c3 dengan memakan tempo gratis.",
        "tacticalPurpose": "Mengorbankan pion sayap demi tempo kecepatan serangan sentral.",
        "highlightSquares": [
          "b2",
          "b4",
          "b4",
          "c5"
        ]
      },
      {
        "moveNumber": "4... Bxb4",
        "pieceMoved": "Gajah Hitam dari C5 ke B4",
        "fromSquare": "c5",
        "toSquare": "b4",
        "fen": "r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/5N2/P1PP1PPP/RNBQK2R w KQkq - 0 5",
        "title": "Hitam Memakan Umpan Beracun",
        "explanation": "Gajah Hitam memakan pion di b4 (4... Bxb4). Hitam unggul 1 pion, tetapi posisinya akan segera dibombardir.",
        "tacticalPurpose": "Menerima keuntungan materi pion.",
        "highlightSquares": [
          "c5",
          "b4",
          "b4"
        ]
      },
      {
        "moveNumber": "5. c3",
        "pieceMoved": "Pion Putih dari C2 ke C3",
        "fromSquare": "c2",
        "toSquare": "c3",
        "fen": "r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/2P2N2/P2P1PPP/RNBQK2R b KQkq - 0 5",
        "title": "5. c3: Menusuk Gajah Sambil Siapkan d4",
        "explanation": "Pion Putih dari c2 ke c3 (5. c3) menyerang Gajah b4! Gajah terpaksa membuang langkah untuk mundur, sementara Putih siap melancarkan d4.",
        "tacticalPurpose": "Memperoleh tempo gratis dan menyiapkan dominasi d4.",
        "highlightSquares": [
          "c2",
          "c3",
          "b4",
          "d4"
        ]
      },
      {
        "moveNumber": "5... Ba5",
        "pieceMoved": "Gajah Hitam dari B4 ke A5",
        "fromSquare": "b4",
        "toSquare": "a5",
        "fen": "r1bqk1nr/pppp1ppp/2n5/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w KQkq - 1 6",
        "title": "Gajah Hitam Mundur ke a5",
        "explanation": "Gajah Hitam mundur ke a5 (5... Ba5) untuk mempertahankan pin terhadap pion c3.",
        "tacticalPurpose": "Mencari petak aman bagi gajah.",
        "highlightSquares": [
          "b4",
          "a5",
          "a5"
        ]
      },
      {
        "moveNumber": "6. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "r1bqk1nr/pppp1ppp/2n5/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R b KQkq - 0 6",
        "title": "6. d4: Papan Meledak untuk Putih!",
        "explanation": "Pion Putih meluncur ke d4 (6. d4)! Putih memiliki pusat papan yang dominan dan garis serangan terbuka lebar.",
        "tacticalPurpose": "Membongkar pertahanan hitam dan menguasai seluruh pusat papan.",
        "highlightSquares": [
          "d2",
          "d4",
          "e5"
        ]
      }
    ],
    "proTips": [
      "Jangan ragu mengorbankan materi demi kecepatan perkembangan perwira!",
      "Gunakan lajur terbuka dan diagonal mematikan untuk membombardir raja lawan."
    ]
  },
  {
    "id": "o4",
    "slug": "italian-game-fried-liver",
    "title": "Italian Game: Fried Liver Attack",
    "subtitle": "Tusukan mematikan ke titik lemah f7 yang bikin lawan panik",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Crosshair",
    "summary": "Fried Liver Attack (1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7!) adalah salah satu serangan paling brutal dalam catur.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... e5",
        "pieceMoved": "Pion Hitam dari E7 ke E5",
        "fromSquare": "e7",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... e5",
        "explanation": "Pion e7 ke e5.",
        "tacticalPurpose": "Tahan pusat.",
        "highlightSquares": [
          "e7",
          "e5"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "2. Nf3",
        "explanation": "Kuda g1 ke f3 serang e5.",
        "tacticalPurpose": "Serang e5.",
        "highlightSquares": [
          "g1",
          "f3"
        ]
      },
      {
        "moveNumber": "2... Nc6",
        "pieceMoved": "Kuda Hitam dari B8 ke C6",
        "fromSquare": "b8",
        "toSquare": "c6",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "title": "2... Nc6",
        "explanation": "Kuda b8 ke c6 jaga e5.",
        "tacticalPurpose": "Jaga e5.",
        "highlightSquares": [
          "b8",
          "c6"
        ]
      },
      {
        "moveNumber": "3. Bc4",
        "pieceMoved": "Gajah Putih dari F1 ke C4",
        "fromSquare": "f1",
        "toSquare": "c4",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "title": "3. Bc4",
        "explanation": "Gajah f1 ke c4 bidik f7.",
        "tacticalPurpose": "Incar f7.",
        "highlightSquares": [
          "f1",
          "c4"
        ]
      },
      {
        "moveNumber": "3... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "title": "Two Knights Defense: 3... Nf6",
        "explanation": "Hitam mengembangkan Kuda g8 ke f6 (3... Nf6) menyerang pion e4, tetapi meninggalkan titik f7 rentan!",
        "tacticalPurpose": "Menyerang e4 tapi mengabaikan f7.",
        "highlightSquares": [
          "g8",
          "f6",
          "f7"
        ]
      },
      {
        "moveNumber": "4. Ng5",
        "pieceMoved": "Kuda Putih dari F3 ke G5",
        "fromSquare": "f3",
        "toSquare": "g5",
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
        "title": "4. Ng5! Serangan Berlipat ke Petak f7",
        "explanation": "Kuda Putih melompat ke g5! Bersama Gajah di c4, dua perwira putih kini membidik petak f7. Hitam berada dalam bahaya besar.",
        "tacticalPurpose": "Menyerang titik f7 dengan dua perwira.",
        "highlightSquares": [
          "f3",
          "g5",
          "f7"
        ]
      },
      {
        "moveNumber": "4... d5",
        "pieceMoved": "Pion Hitam dari D7 ke D5",
        "fromSquare": "d7",
        "toSquare": "d5",
        "fen": "r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5",
        "title": "Satu-satunya Penyelamat Hitam: 4... d5",
        "explanation": "Pion Hitam memotong diagonal gajah dengan d7 ke d5 (4... d5).",
        "tacticalPurpose": "Menutup jalur tembak gajah c4.",
        "highlightSquares": [
          "d7",
          "d5",
          "d5"
        ]
      },
      {
        "moveNumber": "5. exd5",
        "pieceMoved": "Pion Putih dari E4 ke D5",
        "fromSquare": "e4",
        "toSquare": "d5",
        "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
        "title": "Putih Memakan Pion: 5. exd5",
        "explanation": "Pion Putih memakan d5 (5. exd5). Menyerang kuda c6.",
        "tacticalPurpose": "Membuka kembali jalur serangan.",
        "highlightSquares": [
          "e4",
          "d5",
          "d5"
        ]
      },
      {
        "moveNumber": "5... Nxd5",
        "pieceMoved": "Kuda Hitam dari F6 ke D5",
        "fromSquare": "f6",
        "toSquare": "d5",
        "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6",
        "title": "Blunder Klasik Pemain Cupu: 5... Nxd5?!",
        "explanation": "Kuda Hitam memakan pion di d5 (5... Nxd5?!). Ini adalah langkah yang salah karena membuka gerbang neraka Fried Liver Attack!",
        "tacticalPurpose": "Mencoba merebut materi tapi membuka peluang taktik maut.",
        "highlightSquares": [
          "f6",
          "d5",
          "d5"
        ]
      },
      {
        "moveNumber": "6. Nxf7",
        "pieceMoved": "Kuda Putih dari G5 ke F7",
        "fromSquare": "g5",
        "toSquare": "f7",
        "fen": "r1bqkb1r/ppp2Npp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 6",
        "title": "Pengorbanan Brutal: 6. Nxf7! (The Fried Liver)",
        "explanation": "Kuda Putih menyusup ke f7 dan memakan pion (6. Nxf7!)! Kuda melakukan Royal Fork terhadap Menteri d8 dan Benteng h8. Raja Hitam terpaksa memakannya!",
        "tacticalPurpose": "Memaksa Raja hitam keluar dari sarangnya ke tengah papan.",
        "highlightSquares": [
          "g5",
          "f7",
          "f7",
          "d8",
          "h8"
        ]
      },
      {
        "moveNumber": "6... Kxf7",
        "pieceMoved": "Raja Hitam dari E8 ke F7",
        "fromSquare": "e8",
        "toSquare": "f7",
        "fen": "r1bq1b1r/ppp2kpp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R w KQ - 0 7",
        "title": "Raja Terpaksa Memakan Kuda",
        "explanation": "Raja Hitam memakan kuda f7 (6... Kxf7). Raja Hitam kini berdiri telanjang di baris terbuka tanpa perlindungan.",
        "tacticalPurpose": "Menyelamatkan materi menteri.",
        "highlightSquares": [
          "e8",
          "f7",
          "f7"
        ]
      },
      {
        "moveNumber": "7. Qf3+",
        "pieceMoved": "Menteri (Ratu) Putih dari D1 ke F3",
        "fromSquare": "d1",
        "toSquare": "f3",
        "fen": "r1bq1b1r/ppp2kpp/2n5/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R b KQ - 1 7",
        "title": "7. Qf3+: Skak Ganda & Hancurkan Kuda!",
        "explanation": "Menteri Putih meluncur ke f3 (7. Qf3+)! Menskak Raja Hitam sekaligus menyerang Kuda d5 untuk ketiga kalinya bersama Gajah c4. Kemenangan mutlak untuk Putih!",
        "tacticalPurpose": "Memburu Raja yang terdampar di tengah papan.",
        "highlightSquares": [
          "d1",
          "f3",
          "f3",
          "f7",
          "d5"
        ]
      }
    ],
    "proTips": [
      "Ketika lawan main 3... Nf6, langsung hukum dengan 4.Ng5!",
      "Pengorbanan 6.Nxf7 merusak struktur raja lawan secara permanen."
    ]
  },
  {
    "id": "o5",
    "slug": "ruy-lopez-morphy-defense",
    "title": "Ruy Lopez: Morphy Defense (Spanish Opening)",
    "subtitle": "Pembukaan tertua dan paling dihormati dalam sejarah catur",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Crown",
    "summary": "Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5 a6) memberikan tekanan psikologis dan posisional yang sangat dalam terhadap struktur pion sayap menteri Hitam.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... e5",
        "pieceMoved": "Pion Hitam dari E7 ke E5",
        "fromSquare": "e7",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... e5",
        "explanation": "Pion e7 ke e5.",
        "tacticalPurpose": "Tahan pusat.",
        "highlightSquares": [
          "e7",
          "e5"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "2. Nf3",
        "explanation": "Kuda g1 ke f3 serang e5.",
        "tacticalPurpose": "Serang e5.",
        "highlightSquares": [
          "g1",
          "f3"
        ]
      },
      {
        "moveNumber": "2... Nc6",
        "pieceMoved": "Kuda Hitam dari B8 ke C6",
        "fromSquare": "b8",
        "toSquare": "c6",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "title": "2... Nc6",
        "explanation": "Kuda b8 ke c6 jaga e5.",
        "tacticalPurpose": "Jaga e5.",
        "highlightSquares": [
          "b8",
          "c6"
        ]
      },
      {
        "moveNumber": "3. Bb5",
        "pieceMoved": "Gajah Putih dari F1 ke B5",
        "fromSquare": "f1",
        "toSquare": "b5",
        "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "title": "3. Bb5! (The Spanish Bishop)",
        "explanation": "Gajah Putih meluncur dari f1 ke b5 (3. Bb5). Inilah Ruy Lopez! Putih menyerang Kuda c6 yang merupakan penjaga utama pion e5.",
        "tacticalPurpose": "Menekan pelindung utama pion pusat Hitam.",
        "highlightSquares": [
          "f1",
          "b5",
          "c6",
          "e5"
        ]
      },
      {
        "moveNumber": "3... a6",
        "pieceMoved": "Pion Hitam dari A7 ke A6",
        "fromSquare": "a7",
        "toSquare": "a6",
        "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
        "title": "Morphy Defense: 3... a6",
        "explanation": "Hitam menguji niat gajah putih dengan mendorong pion a7 ke a6 (3... a6). Dinamai dari sang legenda Paul Morphy.",
        "tacticalPurpose": "Memaksa gajah putih menentukan pilihan: makan atau mundur.",
        "highlightSquares": [
          "a7",
          "a6",
          "b5"
        ]
      },
      {
        "moveNumber": "4. Ba4",
        "pieceMoved": "Gajah Putih dari B5 ke A4",
        "fromSquare": "b5",
        "toSquare": "a4",
        "fen": "r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 4",
        "title": "Gajah Mundur Mempertahankan Tekanan: 4. Ba4",
        "explanation": "Gajah Putih mundur ke a4 (4. Ba4). Tetap menjaga pin dan tekanan terhadap kuda c6.",
        "tacticalPurpose": "Menjaga perwira aktif tanpa melepas tekanan.",
        "highlightSquares": [
          "b5",
          "a4",
          "a4",
          "c6"
        ]
      },
      {
        "moveNumber": "4... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5",
        "title": "Hitam Mengembangkan Kuda: 4... Nf6",
        "explanation": "Kuda Hitam melompat dari g8 ke f6 (4... Nf6) menyerang pion e4 putih.",
        "tacticalPurpose": "Menyerang e4 dan bersiap rokade.",
        "highlightSquares": [
          "g8",
          "f6",
          "e4"
        ]
      },
      {
        "moveNumber": "5. O-O",
        "pieceMoved": "Raja Putih dari E1 ke G1",
        "fromSquare": "e1",
        "toSquare": "g1",
        "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 5",
        "title": "Putih Rokade Cepat: 5. O-O",
        "explanation": "Putih melakukan rokade pendek (5. O-O). Mengabaikan pion e4 karena lajur e akan terbuka untuk benteng putih menyerang balik.",
        "tacticalPurpose": "Amankan raja dan siapkan tekanan di lajur e.",
        "highlightSquares": [
          "e1",
          "g1",
          "g1",
          "f1"
        ]
      }
    ],
    "proTips": [
      "Gajah di b5 bukan untuk buru-buru memakan kuda, melainkan menekan pondasi e5.",
      "Setelah 3... a6, tarik gajah ke a4 untuk menjaga tekanan diagonal."
    ]
  },
  {
    "id": "o6",
    "slug": "ruy-lopez-berlin-defense",
    "title": "Ruy Lopez: Berlin Defense (Tembok Berlin)",
    "subtitle": "Pertahanan kokoh tak tertembus yang dipakai Kramnik mengalahkan Kasparov",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "5 Menit",
    "icon": "Shield",
    "summary": "Berlin Defense (1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6) mengabaikan gajah b5 dan langsung melancarkan serangan balasan ke pion e4.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... e5",
        "pieceMoved": "Pion Hitam dari E7 ke E5",
        "fromSquare": "e7",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... e5",
        "explanation": "Pion e7 ke e5.",
        "tacticalPurpose": "Tahan pusat.",
        "highlightSquares": [
          "e7",
          "e5"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "2. Nf3",
        "explanation": "Kuda g1 ke f3 serang e5.",
        "tacticalPurpose": "Serang e5.",
        "highlightSquares": [
          "g1",
          "f3"
        ]
      },
      {
        "moveNumber": "2... Nc6",
        "pieceMoved": "Kuda Hitam dari B8 ke C6",
        "fromSquare": "b8",
        "toSquare": "c6",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "title": "2... Nc6",
        "explanation": "Kuda b8 ke c6 jaga e5.",
        "tacticalPurpose": "Jaga e5.",
        "highlightSquares": [
          "b8",
          "c6"
        ]
      },
      {
        "moveNumber": "3. Bb5",
        "pieceMoved": "Gajah Putih dari F1 ke B5",
        "fromSquare": "f1",
        "toSquare": "b5",
        "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "title": "3. Bb5",
        "explanation": "Gajah f1 ke b5 menekan Kuda.",
        "tacticalPurpose": "Ruy Lopez.",
        "highlightSquares": [
          "f1",
          "b5"
        ]
      },
      {
        "moveNumber": "3... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "title": "The Berlin Wall: 3... Nf6!",
        "explanation": "Hitam melompatkan Kuda dari g8 ke f6 (3... Nf6)! Mengabaikan gajah b5 dan langsung menantang pion putih di e4.",
        "tacticalPurpose": "Serang balik pion e4 tanpa buang tempo pion a6.",
        "highlightSquares": [
          "g8",
          "f6",
          "e4"
        ]
      },
      {
        "moveNumber": "4. O-O",
        "pieceMoved": "Raja Putih dari E1 ke G1",
        "fromSquare": "e1",
        "toSquare": "g1",
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
        "title": "Putih Tetap Rokade: 4. O-O",
        "explanation": "Putih mengamankan raja dengan rokade (4. O-O).",
        "tacticalPurpose": "Menyiapkan Benteng ke e1.",
        "highlightSquares": [
          "e1",
          "g1",
          "g1"
        ]
      },
      {
        "moveNumber": "4... Nxe4",
        "pieceMoved": "Kuda Hitam dari F6 ke E4",
        "fromSquare": "f6",
        "toSquare": "e4",
        "fen": "r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 5",
        "title": "Kuda Hitam Menyantap Pion: 4... Nxe4",
        "explanation": "Kuda Hitam memakan pion e4 (4... Nxe4). Permainan memasuki babak akhir khas Berlin yang sangat legendaris.",
        "tacticalPurpose": "Merebut pion sentral putih.",
        "highlightSquares": [
          "f6",
          "e4",
          "e4"
        ]
      },
      {
        "moveNumber": "5. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 5",
        "title": "Putih Membuka Pusat: 5. d4",
        "explanation": "Putih mendorong pion d2 ke d4 (5. d4) untuk membuka lajur bagi perwira beratnya.",
        "tacticalPurpose": "Menyerang balik struktur hitam.",
        "highlightSquares": [
          "d2",
          "d4",
          "d4"
        ]
      }
    ],
    "proTips": [
      "Berlin Defense terkenal menghasilkan permainan posisional yang solid dan tahan banting.",
      "Sangat efektif melawan pemain putih yang terlalu agresif."
    ]
  },
  {
    "id": "o7",
    "slug": "sicilian-defense-najdorf",
    "title": "Sicilian Defense: Najdorf Variation",
    "subtitle": "Senjata rahasia paling berbahaya dari Bobby Fischer & Garry Kasparov",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "7 Menit",
    "icon": "Zap",
    "summary": "Najdorf (1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6!) adalah variasi pertahanan dengan persentase menang tertinggi untuk Hitam melawan 1.e4.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Putih memajukan pion e4.",
        "tacticalPurpose": "Kuasai pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... c5",
        "pieceMoved": "Pion Hitam dari C7 ke C5",
        "fromSquare": "c7",
        "toSquare": "c5",
        "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... c5! (Pertahanan Sisilia)",
        "explanation": "Hitam melangkah c7 ke c5 (1... c5). Mengontrol petak sentral d4 dari sayap tanpa menaruh pion tepat di tengah.",
        "tacticalPurpose": "Menciptakan ketidakseimbangan asimetris yang agresif.",
        "highlightSquares": [
          "c7",
          "c5",
          "d4"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "2. Nf3: Putih Bersiap Buka Pusat",
        "explanation": "Kuda Putih melompat ke f3 (2. Nf3) bersiap melancarkan d4.",
        "tacticalPurpose": "Mempersiapkan langkah d4.",
        "highlightSquares": [
          "g1",
          "f3",
          "d4"
        ]
      },
      {
        "moveNumber": "2... d6",
        "pieceMoved": "Pion Hitam dari D7 ke D6",
        "fromSquare": "d7",
        "toSquare": "d6",
        "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
        "title": "2... d6: Menjaga Petak e5 & c5",
        "explanation": "Pion Hitam maju ke d6 (2... d6). Membuka jalan gajah terang dan mengontrol petak e5.",
        "tacticalPurpose": "Memperkuat kontrol petak tengah.",
        "highlightSquares": [
          "d7",
          "d6",
          "e5"
        ]
      },
      {
        "moveNumber": "3. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
        "title": "3. d4: Open Sicilian Dimulai!",
        "explanation": "Putih mendorong d2 ke d4 (3. d4). Pertukaran pion sentral dimulai!",
        "tacticalPurpose": "Membuka papan untuk perwira putih.",
        "highlightSquares": [
          "d2",
          "d4",
          "d4"
        ]
      },
      {
        "moveNumber": "3... cxd4",
        "pieceMoved": "Pion Hitam dari C5 ke D4",
        "fromSquare": "c5",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
        "title": "3... cxd4: Hitam Menukar Pion Sayap",
        "explanation": "Pion Hitam memakan d4 (3... cxd4). Hitam menukar pion sayap c dengan pion pusat d putih—keuntungan strategis jangka panjang!",
        "tacticalPurpose": "Mendapatkan keunggulan struktur pion sentral.",
        "highlightSquares": [
          "c5",
          "d4",
          "d4"
        ]
      },
      {
        "moveNumber": "4. Nxd4",
        "pieceMoved": "Kuda Putih dari F3 ke D4",
        "fromSquare": "f3",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
        "title": "4. Nxd4: Kuda Putih di Pusat",
        "explanation": "Kuda Putih memakan kembali di d4 (4. Nxd4).",
        "tacticalPurpose": "Menempatkan kuda aktif di tengah papan.",
        "highlightSquares": [
          "f3",
          "d4",
          "d4"
        ]
      },
      {
        "moveNumber": "4... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 1 5",
        "title": "4... Nf6: Serang Pion e4",
        "explanation": "Kuda Hitam melompat ke f6 (4... Nf6) langsung menyerang pion putih di e4.",
        "tacticalPurpose": "Memaksa putih bertahan sebelum menyerang.",
        "highlightSquares": [
          "g8",
          "f6",
          "e4"
        ]
      },
      {
        "moveNumber": "5. Nc3",
        "pieceMoved": "Kuda Putih dari B1 ke C3",
        "fromSquare": "b1",
        "toSquare": "c3",
        "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5",
        "title": "5. Nc3: Putih Menjaga Pion",
        "explanation": "Kuda Putih melompat dari b1 ke c3 (5. Nc3) melindungi pion e4.",
        "tacticalPurpose": "Menjaga pion sentral.",
        "highlightSquares": [
          "b1",
          "c3",
          "e4"
        ]
      },
      {
        "moveNumber": "5... a6",
        "pieceMoved": "Pion Hitam dari A7 ke A6",
        "fromSquare": "a7",
        "toSquare": "a6",
        "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "title": "Langkah Khas Najdorf: 5... a6!",
        "explanation": "Pion Hitam dari a7 ke a6 (5... a6)! Inilah langkah magis Najdorf. Menghalangi semua perwira putih melompat ke petak b5, sekaligus mempersiapkan b7-b5 untuk menyerbu sayap menteri!",
        "tacticalPurpose": "Mengontrol petak b5 dan menyiapkan serangan balik sayap menteri.",
        "highlightSquares": [
          "a7",
          "a6",
          "b5"
        ]
      }
    ],
    "proTips": [
      "Langkah 5... a6 terlihat pasif tapi sangat beracun: mencegah lompatan kuda musuh ke b5 dan menyiapkan ekspansi b5 hitam.",
      "Hitam bermain untuk menang, bukan sekadar cari remis!"
    ]
  },
  {
    "id": "o8",
    "slug": "sicilian-defense-dragon",
    "title": "Sicilian Defense: Dragon Variation",
    "subtitle": "Struktur cakar naga dengan gajah monster di petak g7",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Flame",
    "summary": "Dinamai Dragon karena susunan pion d6-e7-f7-g6-h7 menyerupai rasi bintang Draco (Naga). Menghasilkan pertarungan taktis yang sangat tajam.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... c5",
        "pieceMoved": "Pion Hitam dari C7 ke C5",
        "fromSquare": "c7",
        "toSquare": "c5",
        "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... c5",
        "explanation": "Pion c7 ke c5 (Sisilia).",
        "tacticalPurpose": "Kontrol d4.",
        "highlightSquares": [
          "c7",
          "c5"
        ]
      },
      {
        "moveNumber": "2. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "title": "2. Nf3",
        "explanation": "Kuda g1 ke f3.",
        "tacticalPurpose": "Siapkan d4.",
        "highlightSquares": [
          "g1",
          "f3"
        ]
      },
      {
        "moveNumber": "2... d6",
        "pieceMoved": "Pion Hitam dari D7 ke D6",
        "fromSquare": "d7",
        "toSquare": "d6",
        "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
        "title": "2... d6",
        "explanation": "Pion d7 ke d6.",
        "tacticalPurpose": "Kontrol e5.",
        "highlightSquares": [
          "d7",
          "d6"
        ]
      },
      {
        "moveNumber": "3. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
        "title": "3. d4",
        "explanation": "Putih buka pusat.",
        "tacticalPurpose": "Open Sicilian.",
        "highlightSquares": [
          "d2",
          "d4"
        ]
      },
      {
        "moveNumber": "3... cxd4",
        "pieceMoved": "Pion Hitam dari C5 ke D4",
        "fromSquare": "c5",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
        "title": "3... cxd4",
        "explanation": "Hitam tukar pion sayap.",
        "tacticalPurpose": "Untung pion pusat.",
        "highlightSquares": [
          "c5",
          "d4"
        ]
      },
      {
        "moveNumber": "4. Nxd4",
        "pieceMoved": "Kuda Putih dari F3 ke D4",
        "fromSquare": "f3",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
        "title": "4. Nxd4",
        "explanation": "Kuda makan d4.",
        "tacticalPurpose": "Kuda tengah.",
        "highlightSquares": [
          "f3",
          "d4"
        ]
      },
      {
        "moveNumber": "4... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 1 5",
        "title": "4... Nf6",
        "explanation": "Kuda serang e4.",
        "tacticalPurpose": "Serang e4.",
        "highlightSquares": [
          "g8",
          "f6"
        ]
      },
      {
        "moveNumber": "5. Nc3",
        "pieceMoved": "Kuda Putih dari B1 ke C3",
        "fromSquare": "b1",
        "toSquare": "c3",
        "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5",
        "title": "5. Nc3",
        "explanation": "Kuda jaga e4.",
        "tacticalPurpose": "Jaga e4.",
        "highlightSquares": [
          "b1",
          "c3"
        ]
      },
      {
        "moveNumber": "5... g6",
        "pieceMoved": "Pion Hitam dari G7 ke G6",
        "fromSquare": "g7",
        "toSquare": "g6",
        "fen": "rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "title": "The Dragon Awakens: 5... g6!",
        "explanation": "Pion Hitam maju dari g7 ke g6 (5... g6)! Inilah tanda Dragon Variation. Hitam bersiap menaruh Gajah di g7 (fianchetto) untuk menguasai diagonal panjang h8-a1.",
        "tacticalPurpose": "Mempersiapkan penempatan Gajah Naga di petak g7.",
        "highlightSquares": [
          "g7",
          "g6",
          "g7"
        ]
      },
      {
        "moveNumber": "6. Be3",
        "pieceMoved": "Gajah Putih dari C1 ke E3",
        "fromSquare": "c1",
        "toSquare": "e3",
        "fen": "rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6",
        "title": "Putih Menyiapkan Serangan: 6. Be3",
        "explanation": "Gajah Putih berkembang ke e3 (6. Be3) bersiap melancarkan serangan sayap raja.",
        "tacticalPurpose": "Kembangkan gajah.",
        "highlightSquares": [
          "c1",
          "e3",
          "e3"
        ]
      },
      {
        "moveNumber": "6... Bg7",
        "pieceMoved": "Gajah Hitam dari F8 ke G7",
        "fromSquare": "f8",
        "toSquare": "g7",
        "fen": "rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq - 2 7",
        "title": "The Dragon Bishop: 6... Bg7!",
        "explanation": "Gajah Hitam mendarat megah di g7 (6... Bg7). Gajah ini menjadi monster penembak jarak jauh yang membidik sayap menteri Putih.",
        "tacticalPurpose": "Mengaktifkan gajah terkuat di papan.",
        "highlightSquares": [
          "f8",
          "g7",
          "a1",
          "b2"
        ]
      }
    ],
    "proTips": [
      "Gajah di g7 adalah \"Gajah Naga\"—senjata terkuatmu di diagonal panjang!",
      "Siapkan serangan di lajur c yang setengah terbuka."
    ]
  },
  {
    "id": "o9",
    "slug": "caro-kann-defense-advance",
    "title": "Caro-Kann Defense: Advance Variation",
    "subtitle": "Pertahanan paling kokoh favorit para master yang benci blunder",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "ShieldCheck",
    "summary": "Caro-Kann (1.e4 c6 2.d4 d5) adalah benteng baja. Berbeda dengan French Defense, di Caro-Kann gajah terang Hitam bisa bebas keluar sebelum pintu e6 dikunci.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... c6",
        "pieceMoved": "Pion Hitam dari C7 ke C6",
        "fromSquare": "c7",
        "toSquare": "c6",
        "fen": "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... c6 (Caro-Kann Defense)",
        "explanation": "Pion Hitam melangkah ke c6 (1... c6). Persiapan kokoh untuk mendorong d5 di langkah berikutnya dengan dukungan pion c6.",
        "tacticalPurpose": "Menyiapkan dorongan d5 yang aman dan stabil.",
        "highlightSquares": [
          "c7",
          "c6",
          "d5"
        ]
      },
      {
        "moveNumber": "2. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
        "title": "2. d4: Putih Menguasai Pusat",
        "explanation": "Pion Putih maju ke d4 (2. d4) membentuk duo pion sentral.",
        "tacticalPurpose": "Dominasi petak pusat.",
        "highlightSquares": [
          "d2",
          "d4",
          "d4"
        ]
      },
      {
        "moveNumber": "2... d5",
        "pieceMoved": "Pion Hitam dari D7 ke D5",
        "fromSquare": "d7",
        "toSquare": "d5",
        "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
        "title": "2... d5: Hitam Menantang Pusat!",
        "explanation": "Pion Hitam meluncur ke d5 (2... d5) langsung menantang pion e4 putih.",
        "tacticalPurpose": "Mempertanyakan pion e4.",
        "highlightSquares": [
          "d7",
          "d5",
          "e4"
        ]
      },
      {
        "moveNumber": "3. e5",
        "pieceMoved": "Pion Putih dari E4 ke E5",
        "fromSquare": "e4",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
        "title": "Advance Variation: 3. e5",
        "explanation": "Putih mendorong pion ke e5 (3. e5). Menutup pusat papan dan merebut ruang di sayap raja.",
        "tacticalPurpose": "Mengunci pusat papan dan menekan ruang gerak hitam.",
        "highlightSquares": [
          "e4",
          "e5",
          "e5"
        ]
      },
      {
        "moveNumber": "3... Bf5",
        "pieceMoved": "Gajah Hitam dari C8 ke F5",
        "fromSquare": "c8",
        "toSquare": "f5",
        "fen": "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4",
        "title": "Keunggulan Utama Caro-Kann: 3... Bf5!",
        "explanation": "Gajah Hitam melangkah keluar ke f5 (3... Bf5)! Di sinilah kehebatan Caro-Kann: Gajah terang hitam aktif di luar rantai pion sebelum hitam memainkan e6.",
        "tacticalPurpose": "Mengaktifkan gajah sebelum rantai pion ditutup.",
        "highlightSquares": [
          "c8",
          "f5",
          "f5"
        ]
      },
      {
        "moveNumber": "4. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 2 4",
        "title": "4. Nf3: Putih Mengembangkan Kuda",
        "explanation": "Kuda Putih melompat ke f3 (4. Nf3).",
        "tacticalPurpose": "Kembangkan perwira.",
        "highlightSquares": [
          "g1",
          "f3",
          "f3"
        ]
      },
      {
        "moveNumber": "4... e6",
        "pieceMoved": "Pion Hitam dari E7 ke E6",
        "fromSquare": "e7",
        "toSquare": "e6",
        "fen": "rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 5",
        "title": "4... e6: Mengunci Benteng Baja",
        "explanation": "Pion Hitam menutup pintu dengan e7 ke e6 (4... e6). Membentuk rantai pion super kokoh tanpa ada gajah yang terkurung di dalam!",
        "tacticalPurpose": "Menyelesaikan struktur pertahanan yang solid.",
        "highlightSquares": [
          "e7",
          "e6",
          "e6"
        ]
      }
    ],
    "proTips": [
      "Keluarkan gajah ke f5 sebelum memajukan pion e6!",
      "Gunakan serangan balik c5 untuk membongkar rantai pion d4 putih."
    ]
  },
  {
    "id": "o10",
    "slug": "french-defense-advance",
    "title": "French Defense: Advance Variation",
    "subtitle": "Rantai pion kokoh dengan serangan balik di petak d4",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "5 Menit",
    "icon": "Shield",
    "summary": "French Defense (1.e4 e6 2.d4 d5 3.e5 c5) menciptakan pertarungan rantai pion yang strategis. Hitam menyerang pondasi d4 Putih tanpa henti.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... e6",
        "pieceMoved": "Pion Hitam dari E7 ke E6",
        "fromSquare": "e7",
        "toSquare": "e6",
        "fen": "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... e6 (French Defense)",
        "explanation": "Pion Hitam maju ke e6 (1... e6) bersiap meluncurkan d5.",
        "tacticalPurpose": "Persiapan pertahanan solid.",
        "highlightSquares": [
          "e7",
          "e6",
          "d5"
        ]
      },
      {
        "moveNumber": "2. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
        "title": "2. d4",
        "explanation": "Pion Putih menguasai d4.",
        "tacticalPurpose": "Dominasi pusat.",
        "highlightSquares": [
          "d2",
          "d4"
        ]
      },
      {
        "moveNumber": "2... d5",
        "pieceMoved": "Pion Hitam dari D7 ke D5",
        "fromSquare": "d7",
        "toSquare": "d5",
        "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
        "title": "2... d5: Menyerang Pion e4",
        "explanation": "Pion Hitam maju ke d5 (2... d5) menekan e4.",
        "tacticalPurpose": "Serang balik pusat.",
        "highlightSquares": [
          "d7",
          "d5",
          "e4"
        ]
      },
      {
        "moveNumber": "3. e5",
        "pieceMoved": "Pion Putih dari E4 ke E5",
        "fromSquare": "e4",
        "toSquare": "e5",
        "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
        "title": "Advance Variation: 3. e5",
        "explanation": "Pion Putih melompat ke e5 (3. e5) mengunci pusat papan.",
        "tacticalPurpose": "Merebut ruang di sayap raja.",
        "highlightSquares": [
          "e4",
          "e5",
          "e5"
        ]
      },
      {
        "moveNumber": "3... c5",
        "pieceMoved": "Pion Hitam dari C7 ke C5",
        "fromSquare": "c7",
        "toSquare": "c5",
        "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4",
        "title": "Serangan Balik Kilat: 3... c5!",
        "explanation": "Pion Hitam melancarkan c7 ke c5 (3... c5)! Langsung menghantam pondasi utama rantai pion putih di petak d4.",
        "tacticalPurpose": "Menghancurkan pondasi pertahanan putih di d4.",
        "highlightSquares": [
          "c7",
          "c5",
          "d4"
        ]
      },
      {
        "moveNumber": "4. c3",
        "pieceMoved": "Pion Putih dari C2 ke C3",
        "fromSquare": "c2",
        "toSquare": "c3",
        "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4",
        "title": "4. c3: Putih Memperkuat Dinding",
        "explanation": "Pion Putih maju ke c3 (4. c3) menyangga pion d4.",
        "tacticalPurpose": "Menjaga rantai pion.",
        "highlightSquares": [
          "c2",
          "c3",
          "d4"
        ]
      },
      {
        "moveNumber": "4... Nc6",
        "pieceMoved": "Kuda Hitam dari B8 ke C6",
        "fromSquare": "b8",
        "toSquare": "c6",
        "fen": "r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq - 1 5",
        "title": "4... Nc6: Tambah Tekanan ke d4",
        "explanation": "Kuda Hitam melompat ke c6 (4... Nc6) menambah penyerang ke petak d4.",
        "tacticalPurpose": "Fokus melipatgandakan serangan ke titik d4.",
        "highlightSquares": [
          "b8",
          "c6",
          "d4"
        ]
      }
    ],
    "proTips": [
      "Kunci memenangkan French Defense untuk Hitam adalah menghancurkan pion d4 putih dengan c5, Nc6, dan Qb6.",
      "Hati-hati dengan gajah c8 yang sering kali pasif di awal babak."
    ]
  },
  {
    "id": "o11",
    "slug": "queens-gambit-declined",
    "title": "Queen's Gambit Declined (QGD)",
    "subtitle": "Pembukaan klasik paling prestisius dalam sejarah Kejuaraan Dunia",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Crown",
    "summary": "Queen's Gambit Declined (1.d4 d5 2.c4 e6 3.Nc3 Nf6) adalah pertahanan benteng yang tidak goyah melawan manuver 1.d4 Putih.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. d4: Pembukaan Posisional",
        "explanation": "Pion Putih dari d2 melangkah ke d4 (1. d4). Membuka jalan menteri dan gajah gelap dengan proteksi alami dari Menteri d1.",
        "tacticalPurpose": "Menguasai pusat secara solid tanpa mudah kena serang.",
        "highlightSquares": [
          "d2",
          "d4",
          "e5"
        ]
      },
      {
        "moveNumber": "1... d5",
        "pieceMoved": "Pion Hitam dari D7 ke D5",
        "fromSquare": "d7",
        "toSquare": "d5",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... d5: Respon Imbang Hitam",
        "explanation": "Pion Hitam melangkah ke d5 (1... d5) mengontrol e4.",
        "tacticalPurpose": "Menjaga keseimbangan pusat.",
        "highlightSquares": [
          "d7",
          "d5",
          "e4"
        ]
      },
      {
        "moveNumber": "2. c4",
        "pieceMoved": "Pion Putih dari C2 ke C4",
        "fromSquare": "c2",
        "toSquare": "c4",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
        "title": "2. c4! The Queen's Gambit",
        "explanation": "Pion Putih menawarkan pion c2 ke c4 (2. c4)! Putih menantang pion d5 Hitam. Jika Hitam makan, Putih akan mendominasi pusat dengan e4.",
        "tacticalPurpose": "Mengorbankan pion sayap demi kontrol penuh petak pusat.",
        "highlightSquares": [
          "c2",
          "c4",
          "d5"
        ]
      },
      {
        "moveNumber": "2... e6",
        "pieceMoved": "Pion Hitam dari E7 ke E6",
        "fromSquare": "e7",
        "toSquare": "e6",
        "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        "title": "Declined: 2... e6! Menolak Umpan",
        "explanation": "Hitam menolak umpan dengan pion e7 ke e6 (2... e6). Memperkuat pion d5 sehingga jika putih makan cxd5, pion e6 memakan kembali dan d5 tetap kokoh.",
        "tacticalPurpose": "Mempertahankan jangkar sentral di d5.",
        "highlightSquares": [
          "e7",
          "e6",
          "d5"
        ]
      },
      {
        "moveNumber": "3. Nc3",
        "pieceMoved": "Kuda Putih dari B1 ke C3",
        "fromSquare": "b1",
        "toSquare": "c3",
        "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        "title": "3. Nc3: Tambah Tekanan ke d5",
        "explanation": "Kuda Putih melompat ke c3 (3. Nc3) menambah tekanan ke petak d5.",
        "tacticalPurpose": "Menekan pusat papan.",
        "highlightSquares": [
          "b1",
          "c3",
          "d5"
        ]
      },
      {
        "moveNumber": "3... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
        "title": "3... Nf6: Kuda Hitam Melindungi d5",
        "explanation": "Kuda Hitam melompat ke f6 (3... Nf6) menjaga pion d5.",
        "tacticalPurpose": "Mengembangkan perwira sambil menjaga pertahanan.",
        "highlightSquares": [
          "g8",
          "f6",
          "d5"
        ]
      },
      {
        "moveNumber": "4. Bg5",
        "pieceMoved": "Gajah Putih dari C1 ke G5",
        "fromSquare": "c1",
        "toSquare": "g5",
        "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
        "title": "4. Bg5! Memaku Kuda ke Menteri",
        "explanation": "Gajah Putih meluncur ke g5 (4. Bg5)! Memaku Kuda f6 terhadap Menteri d8. Kuda tidak bisa bergerak bebas.",
        "tacticalPurpose": "Melemahkan pelindung utama pion d5 Hitam.",
        "highlightSquares": [
          "c1",
          "g5",
          "f6",
          "d8"
        ]
      },
      {
        "moveNumber": "4... Be7",
        "pieceMoved": "Gajah Hitam dari F8 ke E7",
        "fromSquare": "f8",
        "toSquare": "e7",
        "fen": "rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 4 5",
        "title": "4... Be7: Melepaskan Paku (Unpin)",
        "explanation": "Gajah Hitam melangkah ke e7 (4... Be7) menutupi pin dan membebaskan Kuda f6.",
        "tacticalPurpose": "Melepaskan kuncian pin dan bersiap rokade pendek.",
        "highlightSquares": [
          "f8",
          "e7",
          "e7"
        ]
      }
    ],
    "proTips": [
      "Queen's Gambit bukan gambit sungguhan karena pion c4 hampir selalu bisa direbut kembali.",
      "Dengan menolak umpan lewat 2... e6, Hitam mempertahankan pijakan kokoh di petak d5."
    ]
  },
  {
    "id": "o12",
    "slug": "queens-gambit-slav-defense",
    "title": "Queen's Gambit: Slav Defense",
    "subtitle": "Pertahanan favorit para Grandmaster modern melawan 1.d4",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "ShieldAlert",
    "summary": "Slav Defense (1.d4 d5 2.c4 c6) menjaga pion d5 dengan pion c6 alih-alih e6, sehingga jalur Gajah c8 tidak terhalang.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. d4",
        "explanation": "Pion d2 ke d4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "d2",
          "d4"
        ]
      },
      {
        "moveNumber": "1... d5",
        "pieceMoved": "Pion Hitam dari D7 ke D5",
        "fromSquare": "d7",
        "toSquare": "d5",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... d5",
        "explanation": "Pion d7 ke d5.",
        "tacticalPurpose": "Tahan pusat.",
        "highlightSquares": [
          "d7",
          "d5"
        ]
      },
      {
        "moveNumber": "2. c4",
        "pieceMoved": "Pion Putih dari C2 ke C4",
        "fromSquare": "c2",
        "toSquare": "c4",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
        "title": "2. c4",
        "explanation": "Queen's Gambit dimulai.",
        "tacticalPurpose": "Tantang d5.",
        "highlightSquares": [
          "c2",
          "c4"
        ]
      },
      {
        "moveNumber": "2... c6",
        "pieceMoved": "Pion Hitam dari C7 ke C6",
        "fromSquare": "c7",
        "toSquare": "c6",
        "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        "title": "2... c6 (Slav Defense)",
        "explanation": "Pion Hitam maju ke c6 (2... c6). Menjaga d5 tanpa mengurung gajah terang c8!",
        "tacticalPurpose": "Mempertahankan d5 dan membiarkan gajah c8 leluasa.",
        "highlightSquares": [
          "c7",
          "c6",
          "d5"
        ]
      },
      {
        "moveNumber": "3. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq - 1 3",
        "title": "3. Nf3: Putih Mengembangkan Kuda",
        "explanation": "Kuda Putih melompat ke f3 (3. Nf3).",
        "tacticalPurpose": "Kuasai e5 dan d4.",
        "highlightSquares": [
          "g1",
          "f3",
          "e5"
        ]
      },
      {
        "moveNumber": "3... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4",
        "title": "3... Nf6: Kuda Hitam Mengimbangi",
        "explanation": "Kuda Hitam melompat ke f6 (3... Nf6).",
        "tacticalPurpose": "Kontrol e4.",
        "highlightSquares": [
          "g8",
          "f6",
          "e4"
        ]
      },
      {
        "moveNumber": "4. Nc3",
        "pieceMoved": "Kuda Putih dari B1 ke C3",
        "fromSquare": "b1",
        "toSquare": "c3",
        "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 3 4",
        "title": "4. Nc3: Tekan Petak d5",
        "explanation": "Kuda Putih ke c3 (4. Nc3).",
        "tacticalPurpose": "Tambah penyerang ke pusat.",
        "highlightSquares": [
          "b1",
          "c3",
          "d5"
        ]
      },
      {
        "moveNumber": "4... dxc4",
        "pieceMoved": "Pion Hitam dari D5 ke C4",
        "fromSquare": "d5",
        "toSquare": "c4",
        "fen": "rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5",
        "title": "Momen Krusial: 4... dxc4!",
        "explanation": "Hitam memakan pion di c4 (4... dxc4)! Hitam unggul satu pion sementara perwira putih belum siap merebutnya kembali seketika.",
        "tacticalPurpose": "Meraih pion gratis dan memaksa Putih bereaksi.",
        "highlightSquares": [
          "d5",
          "c4",
          "c4"
        ]
      }
    ],
    "proTips": [
      "Gunakan Slav jika kamu ingin posisi super solid tapi tidak mau gajah terangmu terkurung.",
      "Waspadai waktu yang tepat untuk memakan dxc4."
    ]
  },
  {
    "id": "o13",
    "slug": "kings-indian-defense",
    "title": "King's Indian Defense (KID)",
    "subtitle": "Counter-attack dahsyat melawan 1.d4 andalan Kasparov",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Flame",
    "summary": "King's Indian Defense (1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6) sengaja membiarkan Putih membangun pusat raksasa, lalu Hitam melancarkan serangan balik menghancurkan di sayap raja.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. d4",
        "explanation": "Pion Putih d2 ke d4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "d2",
          "d4"
        ]
      },
      {
        "moveNumber": "1... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2",
        "title": "1... Nf6: Fleksibilitas Penuh",
        "explanation": "Kuda Hitam melompat ke f6 (1... Nf6). Mencegah Putih langsung memainkan e4.",
        "tacticalPurpose": "Menahan dorongan e4 putih.",
        "highlightSquares": [
          "g8",
          "f6",
          "e4"
        ]
      },
      {
        "moveNumber": "2. c4",
        "pieceMoved": "Pion Putih dari C2 ke C4",
        "fromSquare": "c2",
        "toSquare": "c4",
        "fen": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
        "title": "2. c4: Rebut Ruang Sayap",
        "explanation": "Pion Putih maju ke c4 (2. c4).",
        "tacticalPurpose": "Menambah dominasi ruang.",
        "highlightSquares": [
          "c2",
          "c4",
          "d5"
        ]
      },
      {
        "moveNumber": "2... g6",
        "pieceMoved": "Pion Hitam dari G7 ke G6",
        "fromSquare": "g7",
        "toSquare": "g6",
        "fen": "rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        "title": "2... g6: Persiapan Gajah India",
        "explanation": "Pion Hitam maju ke g6 (2... g6) menyiapkan fianchetto gajah.",
        "tacticalPurpose": "Siapkan rumah untuk gajah di g7.",
        "highlightSquares": [
          "g7",
          "g6",
          "g7"
        ]
      },
      {
        "moveNumber": "3. Nc3",
        "pieceMoved": "Kuda Putih dari B1 ke C3",
        "fromSquare": "b1",
        "toSquare": "c3",
        "fen": "rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        "title": "3. Nc3",
        "explanation": "Kuda b1 ke c3.",
        "tacticalPurpose": "Siapkan e4.",
        "highlightSquares": [
          "b1",
          "c3"
        ]
      },
      {
        "moveNumber": "3... Bg7",
        "pieceMoved": "Gajah Hitam dari F8 ke G7",
        "fromSquare": "f8",
        "toSquare": "g7",
        "fen": "rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
        "title": "3... Bg7: The King’s Indian Bishop",
        "explanation": "Gajah Hitam mendarat di g7 (3... Bg7). Mengawasi diagonal panjang menuju sayap menteri putih.",
        "tacticalPurpose": "Menempatkan gajah sniper.",
        "highlightSquares": [
          "f8",
          "g7",
          "a1"
        ]
      },
      {
        "moveNumber": "4. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqk2r/ppppppbp/5np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR b KQkq - 0 4",
        "title": "4. e4: Pusat Penuh Milik Putih",
        "explanation": "Pion Putih maju ke e4 (4. e4). Putih memiliki trio pion sentral impian c4-d4-e4.",
        "tacticalPurpose": "Kuasai seluruh pusat papan.",
        "highlightSquares": [
          "e2",
          "e4",
          "d5"
        ]
      },
      {
        "moveNumber": "4... d6",
        "pieceMoved": "Pion Hitam dari D7 ke D6",
        "fromSquare": "d7",
        "toSquare": "d6",
        "fen": "rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR w KQkq - 0 5",
        "title": "4... d6: Menahan Laju e5",
        "explanation": "Pion Hitam maju ke d6 (4... d6). Mencegah pion putih e4 melompat lebih jauh ke e5.",
        "tacticalPurpose": "Membatasi ekspansi putih.",
        "highlightSquares": [
          "d7",
          "d6",
          "e5"
        ]
      },
      {
        "moveNumber": "5. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq - 1 5",
        "title": "5. Nf3",
        "explanation": "Kuda g1 ke f3.",
        "tacticalPurpose": "Kembangkan perwira.",
        "highlightSquares": [
          "g1",
          "f3"
        ]
      },
      {
        "moveNumber": "5... O-O",
        "pieceMoved": "Raja Hitam dari E8 ke G8",
        "fromSquare": "e8",
        "toSquare": "g8",
        "fen": "rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ - 2 6",
        "title": "5... O-O: Raja Hitam Aman",
        "explanation": "Hitam melakukan rokade (5... O-O). Pertahanan selesai, kini Hitam siap melancarkan badai serangan e7-e5 atau c7-c5!",
        "tacticalPurpose": "Amankan raja sebelum meluncurkan counter-attack.",
        "highlightSquares": [
          "e8",
          "g8",
          "g8"
        ]
      }
    ],
    "proTips": [
      "Jangan panik melihat pion putih menguasai pusat, itu memang bagian dari jebakan strategis KID!",
      "Fokus melancarkan serangan badai pion f7-f5 di babak tengah."
    ]
  },
  {
    "id": "o14",
    "slug": "london-system",
    "title": "London System: Sistem Universal Tanpa Hafalan Rumit",
    "subtitle": "Satu pembukaan yang bisa dipakai melawan respon apa pun",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "5 Menit",
    "icon": "Compass",
    "summary": "London System (1.d4 d5 2.Bf4) sangat dicintai karena struktur piramidanya yang seragam dan minim resiko kejutan taktis lawan.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. d4",
        "pieceMoved": "Pion Putih dari D2 ke D4",
        "fromSquare": "d2",
        "toSquare": "d4",
        "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. d4",
        "explanation": "Pion d2 ke d4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "d2",
          "d4"
        ]
      },
      {
        "moveNumber": "1... d5",
        "pieceMoved": "Pion Hitam dari D7 ke D5",
        "fromSquare": "d7",
        "toSquare": "d5",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... d5",
        "explanation": "Pion d7 ke d5.",
        "tacticalPurpose": "Tahan pusat.",
        "highlightSquares": [
          "d7",
          "d5"
        ]
      },
      {
        "moveNumber": "2. Bf4",
        "pieceMoved": "Gajah Putih dari C1 ke F4",
        "fromSquare": "c1",
        "toSquare": "f4",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2",
        "title": "Langkah Khas London: 2. Bf4!",
        "explanation": "Gajah Putih meluncur ke f4 (2. Bf4)! Inilah inti London System: Gajah gelap keluar ke petak aktif sebelum pintu e3 ditutup.",
        "tacticalPurpose": "Mengaktifkan gajah di luar rantai pion.",
        "highlightSquares": [
          "c1",
          "f4",
          "f4"
        ]
      },
      {
        "moveNumber": "2... Nf6",
        "pieceMoved": "Kuda Hitam dari G8 ke F6",
        "fromSquare": "g8",
        "toSquare": "f6",
        "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3",
        "title": "2... Nf6: Kuda Hitam Berkembang",
        "explanation": "Kuda Hitam melompat ke f6 (2... Nf6).",
        "tacticalPurpose": "Kuasai e4.",
        "highlightSquares": [
          "g8",
          "f6",
          "e4"
        ]
      },
      {
        "moveNumber": "3. e3",
        "pieceMoved": "Pion Putih dari E2 ke E3",
        "fromSquare": "e2",
        "toSquare": "e3",
        "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq - 0 3",
        "title": "3. e3: Mengunci Rantai Pion",
        "explanation": "Pion Putih maju ke e3 (3. e3) memperkuat d4.",
        "tacticalPurpose": "Membangun piramida pertahanan.",
        "highlightSquares": [
          "e2",
          "e3",
          "d4"
        ]
      },
      {
        "moveNumber": "3... c5",
        "pieceMoved": "Pion Hitam dari C7 ke C5",
        "fromSquare": "c7",
        "toSquare": "c5",
        "fen": "rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4",
        "title": "Hitam Mencoba Menyerang Pusat",
        "explanation": "Pion Hitam memajukan c7 ke c5 (3... c5) menantang d4.",
        "tacticalPurpose": "Membongkar pusat putih.",
        "highlightSquares": [
          "c7",
          "c5",
          "d4"
        ]
      },
      {
        "moveNumber": "4. c3",
        "pieceMoved": "Pion Putih dari C2 ke C3",
        "fromSquare": "c2",
        "toSquare": "c3",
        "fen": "rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq - 0 4",
        "title": "4. c3: Piramida London Sempurna!",
        "explanation": "Pion Putih maju ke c3 (4. c3). Struktur segitiga c3-d4-e3 terbentuk sempurna! Sangat kokoh dan membuat Putih terbebas dari blunder awal.",
        "tacticalPurpose": "Menciptakan pertahanan tak tertembus.",
        "highlightSquares": [
          "c2",
          "c3",
          "c3",
          "d4",
          "e3"
        ]
      }
    ],
    "proTips": [
      "Keluarkan gajah ke f4 TERLEBIH DAHULU sebelum memainkan e3!",
      "Susun piramida pion c3-d4-e3 untuk menciptakan benteng pertahanan yang tahan peluru."
    ]
  },
  {
    "id": "o15",
    "slug": "scandinavian-defense",
    "title": "Scandinavian Defense: Center Counter",
    "subtitle": "Tantang pion e4 putih secara instan di langkah pertama",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "5 Menit",
    "icon": "Target",
    "summary": "Scandinavian Defense (1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5) langsung memaksa pertukaran pion sentral sejak detik pertama.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion Putih e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... d5",
        "pieceMoved": "Pion Hitam dari D7 ke D5",
        "fromSquare": "d7",
        "toSquare": "d5",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... d5! (Center Counter)",
        "explanation": "Pion Hitam langsung meluncur ke d5 (1... d5) menantang pion e4 putih.",
        "tacticalPurpose": "Merusak rencana putih sejak langkah pertama.",
        "highlightSquares": [
          "d7",
          "d5",
          "e4"
        ]
      },
      {
        "moveNumber": "2. exd5",
        "pieceMoved": "Pion Putih dari E4 ke D5",
        "fromSquare": "e4",
        "toSquare": "d5",
        "fen": "rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2",
        "title": "2. exd5: Putih Memakan Pion",
        "explanation": "Pion Putih memakan d5 (2. exd5).",
        "tacticalPurpose": "Menerima pertukaran pion.",
        "highlightSquares": [
          "e4",
          "d5",
          "d5"
        ]
      },
      {
        "moveNumber": "2... Qxd5",
        "pieceMoved": "Menteri (Ratu) Hitam dari D8 ke D5",
        "fromSquare": "d8",
        "toSquare": "d5",
        "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3",
        "title": "2... Qxd5: Menteri Hitam Masuk Gelanggang",
        "explanation": "Menteri Hitam meluncur memakan d5 (2... Qxd5).",
        "tacticalPurpose": "Merebut kembali materi pion.",
        "highlightSquares": [
          "d8",
          "d5",
          "d5"
        ]
      },
      {
        "moveNumber": "3. Nc3",
        "pieceMoved": "Kuda Putih dari B1 ke C3",
        "fromSquare": "b1",
        "toSquare": "c3",
        "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3",
        "title": "3. Nc3! Menyerang Menteri dengan Tempo",
        "explanation": "Kuda Putih melompat ke c3 (3. Nc3)! Mengembangkan perwira sekaligus menyerang Menteri Hitam. Hitam rugi waktu karena harus memindahkan menterinya lagi.",
        "tacticalPurpose": "Tempo gratis mengusir menteri lawan.",
        "highlightSquares": [
          "b1",
          "c3",
          "d5"
        ]
      },
      {
        "moveNumber": "3... Qa5",
        "pieceMoved": "Menteri (Ratu) Hitam dari D5 ke A5",
        "fromSquare": "d5",
        "toSquare": "a5",
        "fen": "rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 4",
        "title": "3... Qa5: Menteri Mengungsi ke a5",
        "explanation": "Menteri Hitam bergeser ke petak aman a5 (3... Qa5).",
        "tacticalPurpose": "Mencari posisi aman sambil tetap mengawasi diagonal a5-e1.",
        "highlightSquares": [
          "d5",
          "a5",
          "a5"
        ]
      }
    ],
    "proTips": [
      "Pegang putih jangan takut: manfaatkan keluarnya menteri hitam untuk melompatkan Kuda Nc3 dengan tempo gratis!",
      "Pegang hitam: amankan menteri ke petak a5."
    ]
  },
  {
    "id": "o16",
    "slug": "kings-gambit",
    "title": "King's Gambit: Romantisme Catur Abad ke-19",
    "subtitle": "Serangan penuh adrenalin dengan mengorbankan pion sayap raja",
    "category": "openings",
    "difficulty": "Menengah (Masih Cupu)",
    "duration": "6 Menit",
    "icon": "Sparkles",
    "summary": "King's Gambit (1.e4 e5 2.f4) adalah pembukaan favorit era romantis catur di mana keindahan taktik dan pengorbanan perwira lebih diutamakan daripada keselamatan raja.",
    "initialFen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "steps": [
      {
        "moveNumber": "Mulai",
        "pieceMoved": "Posisi Awal Papan",
        "fromSquare": "",
        "toSquare": "",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "title": "Posisi Awal Papan Catur",
        "explanation": "Semua bidak berdiri di posisi awal standar. Putih memiliki inisiatif langkah pertama.",
        "tacticalPurpose": "Mempersiapkan perebutan ruang tengah (center control) dan pengembangan perwira.",
        "highlightSquares": []
      },
      {
        "moveNumber": "1. e4",
        "pieceMoved": "Pion Putih dari E2 ke E4",
        "fromSquare": "e2",
        "toSquare": "e4",
        "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        "title": "1. e4",
        "explanation": "Pion e2 ke e4.",
        "tacticalPurpose": "Kontrol pusat.",
        "highlightSquares": [
          "e2",
          "e4"
        ]
      },
      {
        "moveNumber": "1... e5",
        "pieceMoved": "Pion Hitam dari E7 ke E5",
        "fromSquare": "e7",
        "toSquare": "e5",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "title": "1... e5",
        "explanation": "Pion e7 ke e5.",
        "tacticalPurpose": "Tahan pusat.",
        "highlightSquares": [
          "e7",
          "e5"
        ]
      },
      {
        "moveNumber": "2. f4",
        "pieceMoved": "Pion Putih dari F2 ke F4",
        "fromSquare": "f2",
        "toSquare": "f4",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2",
        "title": "2. f4! The King's Gambit",
        "explanation": "Pion Putih dikorbankan ke f4 (2. f4)! Putih menantang pion e5. Jika Hitam makan, lajur f akan terbuka untuk Benteng Putih.",
        "tacticalPurpose": "Membuka lajur f untuk melancarkan serangan brutal.",
        "highlightSquares": [
          "f2",
          "f4",
          "e5"
        ]
      },
      {
        "moveNumber": "2... exf4",
        "pieceMoved": "Pion Hitam dari E5 ke F4",
        "fromSquare": "e5",
        "toSquare": "f4",
        "fen": "rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR w KQkq - 0 3",
        "title": "2... exf4: Hitam Menerima Gambit",
        "explanation": "Pion Hitam memakan f4 (2... exf4). Hitam unggul 1 pion tetapi sayap rajanya mulai longgar.",
        "tacticalPurpose": "Menerima keuntungan materi pion.",
        "highlightSquares": [
          "e5",
          "f4",
          "f4"
        ]
      },
      {
        "moveNumber": "3. Nf3",
        "pieceMoved": "Kuda Putih dari G1 ke F3",
        "fromSquare": "g1",
        "toSquare": "f3",
        "fen": "rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b KQkq - 1 3",
        "title": "3. Nf3! Mencegah Skak Menteri Qh4+",
        "explanation": "Kuda Putih melompat ke f3 (3. Nf3)! Langkah krusial ini mengontrol petak h4 sehingga Menteri Hitam tidak bisa melakukan skak mematikan di Qh4+.",
        "tacticalPurpose": "Menutup petak ancaman h4 sambil mengembangkan perwira.",
        "highlightSquares": [
          "g1",
          "f3",
          "h4"
        ]
      },
      {
        "moveNumber": "3... g5",
        "pieceMoved": "Pion Hitam dari G7 ke G5",
        "fromSquare": "g7",
        "toSquare": "g5",
        "fen": "rnbqkbnr/pppp1p1p/8/6p1/4Pp2/5N2/PPPP2PP/RNBQKB1R w KQkq - 0 4",
        "title": "3... g5: Hitam Mempertahankan Pion",
        "explanation": "Pion Hitam maju ke g5 (3... g5) untuk melindungi pion f4 yang baru saja ia dapatkan.",
        "tacticalPurpose": "Mempertahankan keunggulan materi pion.",
        "highlightSquares": [
          "g7",
          "g5",
          "f4"
        ]
      },
      {
        "moveNumber": "4. Bc4",
        "pieceMoved": "Gajah Putih dari F1 ke C4",
        "fromSquare": "f1",
        "toSquare": "c4",
        "fen": "rnbqkbnr/pppp1p1p/8/6p1/2B1Pp2/5N2/PPPP2PP/RNBQK2R b KQkq - 1 4",
        "title": "4. Bc4: Menembak Petak Lemah f7",
        "explanation": "Gajah Putih meluncur ke c4 (4. Bc4) membidik titik paling rentan f7. Papan siap meledak dalam pertempuran sengit!",
        "tacticalPurpose": "Mengarahkan serangan langsung ke titik f7.",
        "highlightSquares": [
          "f1",
          "c4",
          "f7"
        ]
      }
    ],
    "proTips": [
      "Gunakan King’s Gambit untuk mengejutkan lawan yang terbiasa main pasif.",
      "Lajur f yang terbuka akan menjadi jalan tol bagi Bentengmu untuk skakmat!"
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
