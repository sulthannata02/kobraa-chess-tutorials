export interface Puzzle {
  id: string;
  title: string;
  category: 'fork' | 'pin' | 'skewer' | 'back-rank' | 'mate-in-1';
  difficulty: 'Mudah' | 'Menengah' | 'Taktik Master';
  playerColor: 'white' | 'black';
  fen: string;
  // Move format: source to target, e.g. from "e1" to "e8"
  solution: {
    from: string;
    to: string;
    promotion?: string;
  };
  hint: string;
  explanation: string;
  rewardXp: number;
}

export const PUZZLES: Puzzle[] = [
  {
    id: 'p1',
    title: 'Eksekusi Back-Rank Mate',
    category: 'back-rank',
    difficulty: 'Mudah',
    playerColor: 'white',
    // White Rook on e1, Black King on g8 with pawns on f7, g7, h7
    fen: '6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1',
    solution: {
      from: 'e1',
      to: 'e8',
    },
    hint: 'Gunakan Bentengmu di e1 untuk menyerang baris paling belakang!',
    explanation: 'Benteng meluncur ke e8 (Re8#)! Raja Hitam tidak bisa bergerak karena terkurung oleh pion-pionnya sendiri di f7, g7, dan h7. Skakmat mutlak!',
    rewardXp: 25,
  },
  {
    id: 'p2',
    title: 'Garpu Maut Sang Kuda (Royal Fork)',
    category: 'fork',
    difficulty: 'Menengah',
    playerColor: 'white',
    // White Knight on e4, Black King on g8, Black Queen on d7 (no g7 pawn guarding f6)
    fen: '6k1/3q1p1p/8/8/4N3/8/5PPP/6K1 w - - 0 1',
    solution: {
      from: 'e4',
      to: 'f6',
    },
    hint: 'Lompatkan kudamu dari e4 ke petak yang men-skak Raja sekaligus mengincar Ratu di d7!',
    explanation: 'Langkah brilian 1. Nf6+! Kuda melompat ke f6, men-skak Raja Hitam di g8 sekaligus menyerang Ratu di d7. Hitam wajib melarikan Raja, dan langkah berikutnya Putih memakan Ratu gratis!',
    rewardXp: 35,
  },
  {
    id: 'p3',
    title: 'Skakmat 1 Langkah dengan Ratu (Scholar Pattern)',
    category: 'mate-in-1',
    difficulty: 'Mudah',
    playerColor: 'white',
    // White Queen on f3, Bishop on c4, Black King on e8 with pawn on f7
    fen: 'r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 4',
    solution: {
      from: 'f3',
      to: 'f7',
    },
    hint: 'Targetkan titik terlemah Hitam di f7 yang dijaga oleh Gajahmu di c4!',
    explanation: '1. Qxf7# Skakmat! Ratu memakan pion f7 dengan perlindungan Gajah c4. Raja Hitam tidak bisa kabur dan tidak bisa memakan Ratu karena dijaga Gajah.',
    rewardXp: 25,
  },
  {
    id: 'p4',
    title: 'Paku Sang Gajah (Absolute Pin)',
    category: 'pin',
    difficulty: 'Menengah',
    playerColor: 'white',
    // White Bishop on f1, Pawn on b3, Black Queen on d5, Black King on g8
    fen: '6k1/6pp/8/3q4/8/1P6/5PPP/5BK1 w - - 0 1',
    solution: {
      from: 'f1',
      to: 'c4',
    },
    hint: 'Gerakkan Gajah terangmu di f1 untuk mengunci Ratu Hitam (d5) lurus ke Rajanya (g8) — pion b3 siap menjaganya!',
    explanation: '1. Bc4! Pin Absolut! Ratu Hitam di d5 kini terpaku lurus di depan Raja Hitam di g8. Ratu tidak bisa lari dari diagonal c4–g8, dan jika memakan Gajah (1... Qxc4), Putih membalas 2. bxc4 dan unggul telak!',
    rewardXp: 30,
  },
  {
    id: 'p5',
    title: 'Tusukan Benteng di Jalur Terbuka (Skewer)',
    category: 'skewer',
    difficulty: 'Taktik Master',
    playerColor: 'white',
    // White Rook on a1, White King on h1, Black King on c5, Black Rook on g5
    fen: '8/8/8/2k3r1/8/8/8/R6K w - - 0 1',
    solution: {
      from: 'a1',
      to: 'a5',
    },
    hint: 'Skak Raja Hitam dari samping di baris ke-5 agar Raja terpaksa menyingkir dan Benteng g5 di belakangnya jatuh!',
    explanation: '1. Ra5+! Skewer sempurna! Benteng Putih men-skak Raja Hitam di c5 pada baris ke-5. Raja Hitam wajib minggir, sehingga Benteng Hitam di g5 langsung menjadi santapan gratis!',
    rewardXp: 40,
  },
  {
    id: 'p6',
    title: 'Skakmat Tercekik (Smothered Mate)',
    category: 'mate-in-1',
    difficulty: 'Taktik Master',
    playerColor: 'white',
    // White Knight on g5, Black King on h8 boxed in by Rg8, pg7, ph7
    fen: '6rk/6pp/8/6N1/8/8/5PPP/6K1 w - - 0 1',
    solution: {
      from: 'g5',
      to: 'f7',
    },
    hint: 'Raja Hitam di pojok h8 terkurung oleh Benteng dan pionnya sendiri. Cari petak skakmat dengan Kuda!',
    explanation: '1. Nf7# Skakmat Tercekik! Kuda Putih melompat ke f7 men-skak Raja di h8. Raja tidak bisa bergerak karena terhalang oleh Benteng g8 serta pion g7 dan h7 miliknya sendiri!',
    rewardXp: 45,
  },
  {
    id: 'p7',
    title: 'Promosi Pion Mematikan',
    category: 'mate-in-1',
    difficulty: 'Menengah',
    playerColor: 'white',
    // White pawn on c7, White King on e6, Black King on e8
    fen: '4k3/2P5/4K3/8/8/8/8/8 w - - 0 1',
    solution: {
      from: 'c7',
      to: 'c8',
      promotion: 'q',
    },
    hint: 'Majukan pionmu di c7 sampai baris ujung agar langsung promosi menjadi Ratu sekaligus skakmat!',
    explanation: '1. c8=Q# Skakmat! Pion Putih promosi menjadi Menteri (Ratu) di c8 sambil memblokir semua petak kabur Raja Hitam yang sudah dijaga oleh Raja Putih di e6.',
    rewardXp: 30,
  },
  {
    id: 'p8',
    title: 'Garpu Pion Sederhana (Pawn Fork)',
    category: 'fork',
    difficulty: 'Mudah',
    playerColor: 'white',
    // White pawn on d3 protected by c3, Black Knight on c5 and Bishop on e5
    fen: '4k3/8/8/2n1b3/8/2PP4/5PPP/5K2 w - - 0 1',
    solution: {
      from: 'd3',
      to: 'd4',
    },
    hint: 'Majukan pion d3 satu langkah untuk menyerang Kuda dan Gajah lawan secara bersamaan!',
    explanation: '1. d4! Pion Putih di d4 menyerang Kuda (c5) dan Gajah (e5) sekaligus sambil dilindungi pion c3. Hitam hanya bisa menyelamatkan satu perwira, Putih menang materi!',
    rewardXp: 25,
  },
];
