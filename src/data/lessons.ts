export interface LessonStep {
  fen: string;
  moveNotation?: string;
  title: string;
  explanation: string;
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
  // ================= BASICS (DARI NOL) =================
  {
    id: 'b1',
    slug: 'pengenalan-papan',
    title: 'Pengenalan Papan Catur & Koordinat',
    subtitle: 'Langkah pertama memahami medan tempur 64 petak',
    category: 'basics',
    difficulty: 'Pemula (Dari Nol)',
    duration: '3 Menit',
    icon: 'Grid',
    summary: 'Papan catur terdiri dari 64 petak (32 terang dan 32 gelap). Setiap petak memiliki nama koordinat dari a1 sampai h8.',
    initialFen: '8/8/8/8/8/8/8/8 w - - 0 1',
    steps: [
      {
        fen: '8/8/8/8/8/8/8/8 w - - 0 1',
        title: 'Aturan Emas: Petak Kanan Bawah Selalu Putih',
        explanation: 'Sebelum menyusun bidak, pastikan sudut kanan bawah dari sisi kamu adalah petak TERANG (Putih). Istilah catur internasionalnya: "White on right".',
        highlightSquares: ['h1', 'a8']
      },
      {
        fen: '8/8/8/8/8/8/8/8 w - - 0 1',
        title: 'Mengenal Lajur (Files) dan Baris (Ranks)',
        explanation: 'Huruf a sampai h disebut LAJUR (garis vertikal ke atas). Angka 1 sampai 8 disebut BARIS (garis horizontal dari kiri ke kanan). Pertemuan keduanya menjadi nama petak, contoh: e4 atau d5.',
        highlightSquares: ['e4', 'd5', 'c3', 'f6']
      },
      {
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        title: 'Posisi Awal Semua Bidak',
        explanation: 'Baris ke-1 untuk perwira Putih, baris ke-2 untuk pion Putih. Baris ke-7 untuk pion Hitam, baris ke-8 untuk perwira Hitam. Ingat: Ratu Putih selalu di petak putih (d1), Ratu Hitam di petak hitam (d8).',
        highlightSquares: ['d1', 'd8', 'e1', 'e8']
      }
    ],
    proTips: [
      'Ingat rumus "White on Right": petak pojok kanan selalu putih.',
      'Ratu selalu berdiri di petak warnanya sendiri (Ratu putih di d1, Ratu hitam di d8).'
    ]
  },
  {
    id: 'b2',
    slug: 'pion-prajurit-terdepan',
    title: 'Pion (Pawn): Prajurit Garis Depan',
    subtitle: 'Kecil tapi bisa bertransformasi jadi Ratu mematikan',
    category: 'basics',
    difficulty: 'Pemula (Dari Nol)',
    duration: '4 Menit',
    icon: 'Footprints',
    summary: 'Pion bernilai 1 poin. Pion hanya maju ke depan, tidak pernah bisa mundur, dan cara melangkah serta memakannya berbeda!',
    initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    steps: [
      {
        fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
        moveNotation: '1. e4',
        title: 'Langkah Awal: Pilihan 1 atau 2 Petak',
        explanation: 'Dari posisi awalnya (baris ke-2 untuk putih, baris ke-7 untuk hitam), pion BOLEH maju 2 petak sekaligus, atau 1 petak saja. Setelah meninggalkan posisi awal, pion hanya boleh maju 1 petak ke depan.',
        highlightSquares: ['e4']
      },
      {
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3',
        moveNotation: '3... exd4',
        title: 'Cara Makan: Hanya Secara Diagonal (Miring)',
        explanation: 'Pion berjalan LURUS ke depan, tetapi MAKAN secara MIRING (diagonal) 1 petak ke depan. Jika ada bidak tepat di depan pion, pion terhalang dan tidak bisa bergerak atau memakannya.',
        highlightSquares: ['e4', 'd4', 'd5']
      },
      {
        fen: '4k3/4P3/8/8/8/8/8/4K3 w - - 0 1',
        title: 'Keajaiban Promosi Pion',
        explanation: 'Jika pion berhasil berjalan sampai ke baris paling ujung (baris ke-8 untuk putih, baris ke-1 untuk hitam), pion DAPAT BERUBAH menjadi Ratu, Benteng, Gajah, atau Kuda! Biasanya pemain memilih Ratu.',
        highlightSquares: ['e7', 'e8']
      }
    ],
    proTips: [
      'Pion tidak bisa mundur seumur hidupnya, jadi pikirkan baik-baik sebelum memajukannya.',
      'Pion terkuat ada di petak tengah (e4 dan d4) karena mengontrol petak penting musuh.'
    ]
  },
  {
    id: 'b3',
    slug: 'kuda-senjata-melompat',
    title: 'Kuda (Knight): Sang Pelompat Lincah',
    subtitle: 'Satu-satunya bidak yang bisa melompati bidak lain',
    category: 'basics',
    difficulty: 'Pemula (Dari Nol)',
    duration: '4 Menit',
    icon: 'ShieldAlert',
    summary: 'Kuda bernilai 3 poin. Kuda bergerak dengan pola huruf L: 2 petak lurus dan 1 petak belok. Kuda bisa melompati bidak teman maupun lawan.',
    initialFen: '8/8/8/8/4N3/8/8/8 w - - 0 1',
    steps: [
      {
        fen: '8/8/8/8/4N3/8/8/8 w - - 0 1',
        title: 'Pola Huruf "L" yang Unik',
        explanation: 'Dari petak tengah (e4), Kuda bisa melangkah ke 8 petak berbeda (d6, f6, c5, g5, c3, g3, d2, f2). Perhatikan: Jika kuda berdiri di petak gelap, langkah berikutnya PASTI ke petak terang!',
        highlightSquares: ['d6', 'f6', 'c5', 'g5', 'c3', 'g3', 'd2', 'f2']
      },
      {
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        moveNotation: '2. Nf3',
        title: 'Kuda Bisa Melompat di Atas Bidak Lain',
        explanation: 'Bahkan saat barisan pion belum bergerak, Kuda langsung bisa melompat keluar ke Nf3 atau Nc3. Tidak ada bidak lain yang punya kemampuan melompat seperti ini.',
        highlightSquares: ['f3', 'g1']
      },
      {
        fen: '8/8/8/8/8/8/8/N7 w - - 0 1',
        title: 'Kuda di Pojok Papan Sangat Lemah',
        explanation: 'Ada pepatah catur terkenal: "A knight on the rim is dim" (Kuda di pinggiran itu redup). Di pojok (a1), kuda hanya menguasai 2 petak! Di tengah papan (e4), kuda menguasai 8 petak.',
        highlightSquares: ['b3', 'c2']
      }
    ],
    proTips: [
      'Bawa kuda ke petak tengah agar bisa mengontrol lebih banyak petak musuh.',
      'Kuda adalah raja taktik garpu (fork) karena polanya yang sulit diprediksi lawan pemula.'
    ]
  },
  {
    id: 'b4',
    slug: 'gajah-dan-benteng',
    title: 'Gajah & Benteng: Sniper Jarak Jauh',
    subtitle: 'Gajah menyapu diagonal, Benteng merajai garis lurus',
    category: 'basics',
    difficulty: 'Pemula (Dari Nol)',
    duration: '4 Menit',
    icon: 'Compass',
    summary: 'Gajah bernilai 3 poin (diagonal). Benteng bernilai 5 poin (horizontal & vertikal). Keduanya adalah penyerang jarak jauh yang sangat mematikan.',
    initialFen: '8/8/8/4B3/8/8/8/8 w - - 0 1',
    steps: [
      {
        fen: '8/8/8/4B3/8/8/8/8 w - - 0 1',
        title: 'Gajah (Bishop): Penguasa Diagonal',
        explanation: 'Gajah hanya bergerak secara diagonal sejauh petak yang kosong. Gajah yang mulai di petak terang akan selamanya berada di petak terang (Light-squared Bishop), begitu pula sebaliknya.',
        highlightSquares: ['a1', 'b2', 'c3', 'd4', 'f6', 'g7', 'h8', 'b8', 'c7', 'd6', 'f4', 'g3', 'h2']
      },
      {
        fen: '8/8/8/8/4R3/8/8/8 w - - 0 1',
        title: 'Benteng (Rook): Penguasa Jalur Lurus',
        explanation: 'Benteng bergerak lurus ke depan, belakang, kiri, atau kanan sebanyak petak yang diinginkan. Benteng sangat kuat di akhir permainan dan menyukai lajur terbuka tanpa pion.',
        highlightSquares: ['e1', 'e2', 'e3', 'e5', 'e6', 'e7', 'e8', 'a4', 'b4', 'c4', 'd4', 'f4', 'g4', 'h4']
      }
    ],
    proTips: [
      'Memiliki sepasang gajah (Bishop Pair) sering kali memberi keunggulan besar saat papan mulai terbuka.',
      'Tempatkan benteng di lajur kosong (open file) agar bentengmu bisa leluasa menerobos kamp lawan.'
    ]
  },
  {
    id: 'b5',
    slug: 'menteri-dan-raja',
    title: 'Menteri (Ratu) & Raja: Pemimpin Perang',
    subtitle: 'Bidak terkuat dan bidak terpenting yang wajib dilindungi',
    category: 'basics',
    difficulty: 'Pemula (Dari Nol)',
    duration: '4 Menit',
    icon: 'Crown',
    summary: 'Menteri bernilai 9 poin (gabungan Benteng + Gajah). Raja bernilai tak terhingga karena jika Raja mati (Skakmat), permainan langsung selesai!',
    initialFen: '8/8/8/3Q4/8/8/8/4K3 w - - 0 1',
    steps: [
      {
        fen: '8/8/8/3Q4/8/8/8/4K3 w - - 0 1',
        title: 'Menteri (Queen): Senjata Pemusnah Massal',
        explanation: 'Menteri bisa bergerak ke arah mana pun (lurus vertikal, horizontal, maupun diagonal) sejauh tidak terhalang. Jangan keluarkan Menteri terlalu cepat di awal babak karena mudah diusir perwira musuh!',
        highlightSquares: ['d1', 'd2', 'd3', 'd4', 'd6', 'd7', 'd8', 'a5', 'b5', 'c5', 'e5', 'f5', 'g5', 'h5']
      },
      {
        fen: '8/8/8/8/8/4K3/8/8 w - - 0 1',
        title: 'Raja (King): Nyawa Seluruh Pasukan',
        explanation: 'Raja hanya bisa bergerak 1 petak ke segala arah. Raja TIDAK BOLEH melangkah ke petak yang sedang diserang oleh bidak lawan (tidak boleh bunuh diri).',
        highlightSquares: ['d3', 'd4', 'd5', 'e5', 'f5', 'f4', 'f3', 'e3']
      }
    ],
    proTips: [
      'Kesalahan nomor 1 pemain cupu: Mengeluarkan Ratu di langkah ke-2 atau ke-3. Simpan ratu sampai perwira lain siap membantu!',
      'Lindungi rajamu seawal mungkin dengan melakukan rokade.'
    ]
  },
  {
    id: 'b6',
    slug: 'aturan-spesial-rokade-en-passant',
    title: 'Aturan Spesial: Rokade, En Passant & Promosi',
    subtitle: 'Trik resmi catur yang sering bikin pemain pemula bingung',
    category: 'basics',
    difficulty: 'Pemula (Dari Nol)',
    duration: '5 Menit',
    icon: 'Sparkles',
    summary: 'Tiga aturan khusus dalam catur: Rokade (Castling) untuk mengamankan raja, En Passant untuk pion, dan Promosi pion menjadi Menteri.',
    initialFen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5',
    steps: [
      {
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq - 2 5',
        moveNotation: '5. O-O (Rokade Pendek)',
        title: 'Rokade (Castling): Amankan Raja Sekaligus Aktifkan Benteng',
        explanation: 'Raja bergeser 2 petak ke arah Benteng, dan Benteng melompati Raja ke petak sebelahnya. Syarat: Raja dan Benteng belum pernah bergerak, jalan di antaranya kosong, dan raja tidak sedang diserang.',
        highlightSquares: ['g1', 'f1']
      },
      {
        fen: 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3',
        moveNotation: '3. exf6 (En Passant)',
        title: 'En Passant: Memakan Pion yang Melompat',
        explanation: 'Jika pion lawan melompat 2 petak dan mendarat tepat sejajar di sebelah pionmu, kamu berhak memakannya secara diagonal seolah-olah lawan hanya melangkah 1 petak. Wajib dilakukan seketika pada giliran tersebut!',
        highlightSquares: ['f6', 'f5', 'e5']
      }
    ],
    proTips: [
      'Rokade secepat mungkin (biasanya dalam 5-10 langkah pertama).',
      'En Passant hanya berlaku 1 putaran saja. Jika kamu menunda 1 langkah, hak En Passant hilang.'
    ]
  },
  {
    id: 'b7',
    slug: 'skak-skakmat-dan-remis',
    title: 'Skak, Skakmat vs Remis (Draw)',
    subtitle: 'Ketahui beda menang mutlak dan blunder berakhir seri',
    category: 'basics',
    difficulty: 'Pemula (Dari Nol)',
    duration: '4 Menit',
    icon: 'Trophy',
    summary: 'Skak adalah ancaman terhadap raja. Skakmat adalah akhir permainan karena raja tak bisa selamat. Remis (Stalemate) terjadi saat lawan tidak bisa gerak tapi tidak skak.',
    initialFen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
    steps: [
      {
        fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
        title: 'Blunder Klasik: Paten / Stalemate (Remis)',
        explanation: 'Lihat posisi ini: Giliran Hitam jalan. Raja Hitam TIDAK sedang diserang (tidak skak), tapi semua petak di sekitarnya dikuasai Putih. Hitam tidak punya langkah legal. Hasilnya: REMIS (SERI)! Putih gagal menang karena ceroboh.',
        highlightSquares: ['g8', 'h7']
      },
      {
        fen: '6k1/5Q2/6K1/8/8/8/8/8 b - - 0 1',
        moveNotation: 'Skakmat!',
        title: 'Skakmat (Checkmate): Kemenangan Sempurna',
        explanation: 'Sekarang Ratu berdiri di f7 sambil men-skak Raja Hitam di g8. Raja tidak bisa kabur, tidak ada yang bisa makan Ratu (karena dijaga Raja Putih), dan tidak bisa ditutup. PUTIH MENANG!',
        highlightSquares: ['f7', 'g8', 'h8']
      }
    ],
    proTips: [
      'Sebelum melangkah saat posisi unggul jauh, selalu pastikan raja lawan masih memiliki langkah legal atau berada dalam posisi skak!',
      'Tiga cara selamat dari skak (CPR): Capture (Makan penyerang), Protect (Tutup jalur), Run (Lari petak aman).'
    ]
  },

  // ================= OPENINGS (UNTUK YANG UDAH NGERTI TAPI MASIH CUPU) =================
  {
    id: 'o1',
    slug: 'tiga-prinsip-emas-pembukaan',
    title: '3 Prinsip Emas Pembukaan (Openings)',
    subtitle: 'Fondasi wajib agar tidak kena bantai di 10 langkah pertama',
    category: 'openings',
    difficulty: 'Menengah (Masih Cupu)',
    duration: '5 Menit',
    icon: 'Key',
    summary: 'Pemain cupu sering main sembarangan di awal: jalan pion pinggir, keluarin ratu kecepetan, lupa amankan raja. Terapkan 3 aturan ini dan ratingmu langsung naik!',
    initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    steps: [
      {
        fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
        moveNotation: '1. e4 (Kuasai Petak Tengah)',
        title: 'Prinsip 1: Kuasai 4 Petak Pusat (e4, d4, e5, d5)',
        explanation: 'Siapa yang menguasai pusat papan, dialah yang mengendalikan tempo permainan. Jangan jalankan pion pinggir seperti a3 atau h3 di langkah pertama.',
        highlightSquares: ['e4', 'd4', 'e5', 'd5']
      },
      {
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        moveNotation: '2. Nf3 (Kembangkan Perwira Minor)',
        title: 'Prinsip 2: Kuda dan Gajah Dulu, Bukan Ratu!',
        explanation: 'Keluarkan Kuda dan Gajah terlebih dahulu untuk mengontrol papan. Jangan gerakkan bidak yang sama dua kali di awal babak jika tidak terpaksa.',
        highlightSquares: ['f3', 'c6']
      },
      {
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq - 2 5',
        moveNotation: '5. O-O (Amankan Raja)',
        title: 'Prinsip 3: Segera Rokade',
        explanation: 'Raja di tengah papan sangat rentan dihujani serangan oleh Benteng dan Menteri musuh saat pion tengah mulai bertukar. Rokade seawal mungkin!',
        highlightSquares: ['g1', 'f1']
      }
    ],
    proTips: [
      'Jangan gerakkan pion lebih dari 2-3 kali di fase pembukaan.',
      'Hubungkan kedua bentengmu (setelah minor piece dan ratu sedikit bergeser) tanda pembukaanmu sukses.'
    ]
  },
  {
    id: 'o2',
    slug: 'italian-game-giuoco-piano',
    title: 'Italian Game: Pembukaan Paling Populer & Mematikan',
    subtitle: 'Incar titik terlemah f7 milik Hitam dengan cepat',
    category: 'openings',
    difficulty: 'Menengah (Masih Cupu)',
    duration: '6 Menit',
    icon: 'Sword',
    summary: 'Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4) adalah senjata favorit dari pemula sampai Grandmaster karena idenya sangat logis, terarah, dan agresif.',
    initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    steps: [
      {
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2',
        moveNotation: '1. e4 e5',
        title: 'Langkah 1: Rebutan Pusat',
        explanation: 'Putih membuka jalan untuk Menteri dan Gajah terang dengan 1.e4. Hitam merespons simetris 1... e5 untuk mencegah Putih memainkan d4 dengan gratis.',
        highlightSquares: ['e4', 'e5']
      },
      {
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        moveNotation: '2. Nf3 Nc6',
        title: 'Langkah 2: Menyerang & Bertahan',
        explanation: 'Putih mengembangkan Kuda sekaligus mengancam pion e5. Hitam merespons dengan mengembangkan Kuda ke c6 untuk menjaga pion e5.',
        highlightSquares: ['f3', 'c6', 'e5']
      },
      {
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
        moveNotation: '3. Bc4! (The Italian Bishop)',
        title: 'Langkah 3: Menembak Titik Lemah f7',
        explanation: 'Inilah langkah penentu Italian Game! Gajah Putih di c4 langsung membidik petak f7. Petak f7 adalah petak paling rentan dalam catur Hitam karena hanya dijaga oleh Raja!',
        highlightSquares: ['c4', 'f7']
      },
      {
        fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 4',
        moveNotation: '3... Bc5 4. c3 (Giuoco Piano)',
        title: 'Rencana Lanjutan: Bangun Dinding Pusat',
        explanation: 'Dengan memainkan 4.c3, Putih bersiap meluncurkan 5.d4 untuk menghancurkan pusat papan Hitam dan mendapatkan keunggulan ruang yang masif.',
        highlightSquares: ['c3', 'd4']
      }
    ],
    proTips: [
      'Waspadai serangan balik Hitam dengan 3... Nf6 (Two Knights Defense). Kamu bisa membalasnya dengan 4.Ng5 untuk menekan f7 lebih ganas lagi!',
      'Gajah di c4 adalah aset berhargamu, jangan biarkan ditukar cuma-cuma.'
    ]
  },
  {
    id: 'o3',
    slug: 'sicilian-defense-senjata-rahasia-hitam',
    title: 'Sicilian Defense: Senjata Paling Tajam Hitam',
    subtitle: 'Bosan kalah saat pegang hitam? Gunakan respon 1... c5!',
    category: 'openings',
    difficulty: 'Menengah (Masih Cupu)',
    duration: '6 Menit',
    icon: 'Flame',
    summary: 'Pertahanan Sisilia adalah respon statistik dengan persentase menang tertinggi untuk Hitam melawan 1.e4. Membawa permainan ke pertarungan asimetris yang penuh intrik.',
    initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    steps: [
      {
        fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2',
        moveNotation: '1. e4 c5!',
        title: 'Langkah 1: Menghancurkan Keseimbangan',
        explanation: 'Alih-alih meniru dengan e5, Hitam memainkan c5! Tujuannya mengontrol petak d4 dari samping tanpa menaruh pion tepat di tengah. Jika Putih jalan d4, Hitam akan menukar pion sayapnya dengan pion pusat Putih.',
        highlightSquares: ['c5', 'd4']
      },
      {
        fen: 'r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4',
        moveNotation: 'Open Sicilian (1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4)',
        title: 'Open Sicilian: Pertukaran Menguntungkan',
        explanation: 'Hitam berhasil menukar pion c dengan pion d Putih. Sekarang Hitam memiliki lajur semi-terbuka c untuk benteng dan dominasi 2 pion pusat (e7 dan d7) vs 1 pion pusat Putih (e4).',
        highlightSquares: ['c8', 'c1', 'd4']
      }
    ],
    proTips: [
      'Pegang Hitam jangan takut serangan! Sisilia memang tajam tapi memberi peluang menang lebih besar daripada sekadar cari remis.',
      'Kuasai variasi dasar seperti Najdorf atau Dragon untuk level selanjutnya.'
    ]
  },
  {
    id: 'o4',
    slug: 'queens-gambit-solid-dan-elegan',
    title: "Queen's Gambit: Penguasaan Papan Posisi",
    subtitle: 'Kuasai pembukaan favorit para Juara Dunia dengan 1.d4',
    category: 'openings',
    difficulty: 'Menengah (Masih Cupu)',
    duration: '5 Menit',
    icon: 'Crown',
    summary: "Queen's Gambit (1.d4 d5 2.c4) mengorbankan pion c4 untuk menguasai pusat secara total. Jika Hitam memakannya, Putih akan merebutnya kembali dengan posisi superior.",
    initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    steps: [
      {
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2',
        moveNotation: '1. d4 d5 2. c4!',
        title: 'Umpan Beracun di Petak c4',
        explanation: 'Putih menawarkan pion c4. Jika Hitam makan (2... dxc4 - Accepted), Hitam melepaskan kontrol pusat d5 dan Putih bisa langsung memainkan e4 dengan menguasai seluruh petak sentral!',
        highlightSquares: ['c4', 'd4', 'd5', 'e4']
      },
      {
        fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3',
        moveNotation: "Queen's Gambit Declined (2... e6)",
        title: 'Penolakan Solid: Benteng Baja Hitam',
        explanation: 'Hitam yang pintar biasanya menolak umpan dengan 2... e6 untuk memperkokoh pion d5. Putih kemudian mengembangkan kuda ke c3 dan gajah ke g5 untuk memberikan tekanan tiada henti.',
        highlightSquares: ['e6', 'd5', 'c3']
      }
    ],
    proTips: [
      "Queen's Gambit bukan sekadar 'korban bidak' biasa, karena pion c4 hampir selalu bisa direbut kembali.",
      'Cocok untuk kamu yang lebih suka gaya bermain strategis, posisional, dan minim blunder acak.'
    ]
  },

  // ================= TACTICS (TRIK & SENJATA MENANG) =================
  {
    id: 't1',
    slug: 'taktik-garpu-fork',
    title: 'Garpu (Fork): Serangan Bercabang Mematikan',
    subtitle: 'Satu langkah menyerang dua atau lebih bidak berharga',
    category: 'tactics',
    difficulty: 'Taktik Lanjutan',
    duration: '4 Menit',
    icon: 'GitFork',
    summary: 'Fork terjadi ketika satu bidak (terutama Kuda atau Pion) menyerang dua atau lebih bidak musuh secara bersamaan. Lawan hanya bisa menyelamatkan satu bidak!',
    initialFen: '4k3/8/8/8/3N4/8/4q3/4K3 w - - 0 1',
    steps: [
      {
        fen: '4k3/8/5N2/8/8/8/4q3/4K3 b - - 0 1',
        moveNotation: '1. Nf6+ (Royal Fork)',
        title: 'Royal Fork: Skak Raja Sekaligus Incar Ratu!',
        explanation: 'Kuda Putih melompat ke f6: menskak Raja di e8 SEKALIGUS menyerang Ratu Hitam di e2. Karena Raja sedang di-skak, Hitam WAJIB melarikan rajanya. Langkah berikutnya: Kuda memakan Ratu!',
        highlightSquares: ['f6', 'e8', 'e2']
      }
    ],
    proTips: [
      'Selalu cari peluang di mana Raja dan Ratu lawan berada di petak dengan warna yang sama—kuda sangat ahli melakukan fork di kondisi ini.',
      'Pion juga bisa melakukan fork mematikan jika dua perwira musuh berdiri sejajar di depannya.'
    ]
  },
  {
    id: 't2',
    slug: 'taktik-paku-pin',
    title: 'Paku (Pin): Bidak Musuh Lumpuh Total',
    subtitle: 'Bikin perwira lawan terdiam kaku tak bisa berkutik',
    category: 'tactics',
    difficulty: 'Taktik Lanjutan',
    duration: '4 Menit',
    icon: 'Pin',
    summary: 'Pin terjadi ketika bidak jarak jauhmu (Gajah, Benteng, Menteri) membidik bidak musuh yang berada di depan sasaran lebih berharga (terutama Raja).',
    initialFen: '4k3/8/8/4b3/8/8/8/4R1K1 w - - 0 1',
    steps: [
      {
        fen: '4k3/8/8/4b3/8/8/8/4R1K1 w - - 0 1',
        title: 'Absolute Pin: Haram Hukumnya Bergerak',
        explanation: 'Benteng Putih di e1 membidik Gajah Hitam di e5. Di belakang gajah ada Raja Hitam di e8. Gajah tersebut TIDAK BOLEH bergerak sama sekali karena jika bergerak, Raja akan kena skak ilegal!',
        highlightSquares: ['e1', 'e5', 'e8']
      }
    ],
    proTips: [
      'Pepatah GM: "Put pressure on the pinned piece!" (Tambahkan penyerang ke bidak yang sedang kena pin, biasanya dengan memajukan pion murah).',
      'Pin relatif (di belakangnya ada Ratu) juga sangat kuat karena lawan akan rugi besar jika memindahkan bidak tersebut.'
    ]
  },
  {
    id: 't3',
    slug: 'taktik-tusukan-skewer',
    title: 'Tusukan / Sate (Skewer)',
    subtitle: 'Kebalikan dari Pin: sasaran berharga di depan dipaksa lari',
    category: 'tactics',
    difficulty: 'Taktik Lanjutan',
    duration: '4 Menit',
    icon: 'Crosshair',
    summary: 'Skewer mirip sate: kamu menyerang bidak paling berharga lawan di depan (misal Raja atau Ratu), memaksanya minggir, sehingga bidak di belakangnya tertusuk dan kena santap.',
    initialFen: '8/8/4k3/8/8/8/8/B3r1K1 w - - 0 1',
    steps: [
      {
        fen: '8/8/4k3/8/8/8/8/B3r1K1 w - - 0 1',
        title: 'Tusukan Gajah Mematikan',
        explanation: 'Bayangkan Gajah menyerang Raja yang berdiri di depan Benteng musuh. Raja wajib lari menyelamatkan diri, dan saat Raja menyingkir, Benteng di belakangnya langsung dimakan!',
        highlightSquares: ['a1', 'e5', 'e1']
      }
    ],
    proTips: [
      'Skewer sering terjadi di babak akhir (endgame) saat papan mulai sepi dan perwira besar berkeliaran di satu garis lurus.'
    ]
  },
  {
    id: 't4',
    slug: 'skakmat-baris-belakang-back-rank',
    title: 'Back-Rank Mate: Jebakan Maut Baris Belakang',
    subtitle: 'Raja terkurung oleh pionnya sendiri tanpa celah udara',
    category: 'tactics',
    difficulty: 'Taktik Lanjutan',
    duration: '4 Menit',
    icon: 'Skull',
    summary: 'Salah satu skakmat paling sering terjadi di level pemula dan cupu: Raja sudah rokade, tetapi ketiga pion pelindungnya belum pernah maju sehingga raja terjebak di baris ke-8.',
    initialFen: '6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1',
    steps: [
      {
        fen: '4R1k1/5ppp/8/8/8/8/8/6K1 b - - 1 1',
        moveNotation: '1. Re8# (Checkmate!)',
        title: 'Benteng Meluncur ke Baris 8: Mat Seketika!',
        explanation: 'Benteng Putih meluncur ke e8. Raja Hitam tidak bisa lari ke f7, g7, atau h7 karena terhalang oleh pion-pionnya sendiri. Permainan langsung berakhir kemenangan untuk Putih!',
        highlightSquares: ['e8', 'g8', 'f7', 'g7', 'h7']
      }
    ],
    proTips: [
      'Untuk mencegah Back-rank mate: Majukan satu pion (misal h6 atau g6) untuk memberi rajamu "Luft" (lubang angin bernapas).',
      'Selalu cek apakah baris belakang lawan dijaga oleh benteng lain sebelum mengeksekusi.'
    ]
  }
];
