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
    // White Knight on e4, Black King on g8, Black Queen on c7
    fen: '6k1/2q2ppp/8/8/4N3/8/5PPP/6K1 w - - 0 1',
    solution: {
      from: 'e4',
      to: 'f6',
    },
    hint: 'Lompatkan kudamu untuk men-skak raja sekaligus mengincar ratu musuh!',
    explanation: 'Langkah brilian Nf6+! Kuda menyerang Raja di g8 dan Ratu di c7. Hitam wajib melarikan raja atau makan dengan pion (yang akan membuka pertahanan rajanya).',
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
    hint: 'Targetkan titik terlemah Hitam di f7 yang dijaga oleh Gajahmu!',
    explanation: 'Qxf7# Skakmat! Ratu memakan f7 dengan perlindungan dari Gajah c4. Raja hitam tidak bisa kabur dan tidak bisa memakan Ratu karena dilindungi Gajah.',
    rewardXp: 25,
  },
  {
    id: 'p4',
    title: 'Paku Sang Gajah (Absolute Pin)',
    category: 'pin',
    difficulty: 'Menengah',
    playerColor: 'white',
    // White Bishop on c4, Black Queen on d5, Black King on e8
    fen: '4k3/4r3/8/3q4/2B5/8/8/4K3 w - - 0 1',
    solution: {
      from: 'c4',
      to: 'd5',
    },
    hint: 'Ratu Hitam sedang terdiam kaku karena di belakangnya ada Raja.',
    explanation: 'Bxd5! Gajah putih memakan Ratu hitam gratis. Ratu hitam tidak bisa bergerak sembarangan karena terjepit di antara Gajah dan Raja.',
    rewardXp: 30,
  },
  {
    id: 'p5',
    title: 'Tusukan Benteng di Jalur Terbuka (Skewer)',
    category: 'skewer',
    difficulty: 'Taktik Master',
    playerColor: 'white',
    // White Rook on a1, Black King on a7, Black Rook on a8
    fen: 'r7/k7/8/8/8/8/8/R5K1 w - - 0 1',
    solution: {
      from: 'a1',
      to: 'a8',
    },
    hint: 'Makan benteng musuh secara langsung!',
    explanation: 'Rxa8! Putih langsung memenangkan benteng hitam di a8. Pertandingan berakhir mudah untuk Putih!',
    rewardXp: 40,
  }
];
