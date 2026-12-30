export interface EcoEntry {
  code: string;
  name: string;
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
}

export interface OpeningConcept {
  term: string;
  english: string;
  description: string;
}

export interface OpeningGoal {
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export const OPENING_CONCEPTS: OpeningConcept[] = [
  {
    term: 'Pembukaan (Opening)',
    english: 'Inisiatif Putih',
    description: 'Serangkaian langkah awal yang dikembangkan oleh Putih untuk merebut ruang dan inisiatif permainan.'
  },
  {
    term: 'Pertahanan (Defence)',
    english: 'Respon Hitam',
    description: 'Pilihan sistem pertahanan pasif atau kontra-agresif yang dimainkan oleh Hitam (contoh: Sicilia, Caro-Kann, Perancis).'
  },
  {
    term: 'Sistem (System)',
    english: 'Pola Universal',
    description: 'Serangkaian langkah struktural oleh satu pihak yang dapat dipakai melawan berbagai variasi respon lawan (contoh: Sistem London, Sistem Reti, Sistem Barcza).'
  },
  {
    term: 'Gambit',
    english: 'Pengorbanan Materi',
    description: 'Mengorbankan satu atau dua pion (atau perwira) demi mempercepat pengembangan perwira dan merebut tempo serangan (contoh: Gambit Raja, Gambit Mentri, Evans Gambit).'
  },
  {
    term: 'Kontra Gambit (Counter-Gambit)',
    english: 'Balasan Gambit Hitam',
    description: 'Serangan balasan berupa pengorbanan pion dari pihak Hitam (contoh: Kontra Gambit Falkbeer, Kontra Gambit Albin, Gambit Budapest).'
  },
  {
    term: 'Serangan (Attack) & Kontra Serangan',
    english: 'Inisiatif Agresif',
    description: 'Varian proaktif atau agresif oleh Putih (contoh: Fried Liver Attack, Serangan India Raja) atau serangan balik tajam Hitam (Counter-Attack).'
  },
  {
    term: 'Varian (Variation) & Langkah Baru (Novelty)',
    english: 'Cabang Teori',
    description: 'Alur alternatif dalam pembukaan utama. Langkah baru yang belum pernah dimainkan di turnamen resmi sebelumnya disebut Novelty.'
  },
  {
    term: 'Terbalik (Reversed) & Anti',
    english: 'Pola Terbalik / Penghindaran',
    description: 'Pembukaan Hitam yang dimainkan Putih dengan ekstra satu tempo (misal Sicilia Terbalik dari 1.c4 e5), sedangkan "Anti" berarti menghindari varian tajam tertentu (misal Anti-Marshall).'
  }
];

export const OPENING_GOALS: OpeningGoal[] = [
  {
    number: '01',
    title: 'Pengembangan Permainan (Development)',
    description: 'Buah catur di posisi awal hanyalah batu loncatan. Semakin cepat perwira minor berkembang, semakin kuat posisimu.',
    highlights: [
      'Kuda biasanya melangkah ke petak ideal f3, c3, f6, dan c6 (atau kadang e2, d2, e7, d7).',
      'Pion e dan d didorong agar Gajah dan Menteri bisa bebas keluar.',
      'Jangan memajukan Ratu (Menteri) terlalu dini di tengah papan karena mudah diusir perwira kecil lawan.'
    ]
  },
  {
    number: '02',
    title: 'Mengontrol Pusat Permainan (Center Control)',
    description: 'Menguasai pusat papan memudahkan manuver pasukan ke kedua sayap. Terdapat 3 aliran utama dalam catur:',
    highlights: [
      'Aliran Klasik: Menempatkan pion langsung di petak pusat d4 & e4 (atau d5 & e5).',
      'Aliran Modern: Menganggap penguasaan tengah terlalu awal bisa rentan diserang balik jika tidak terjaga.',
      'Aliran Hypermodern: Mengontrol pusat dari jarak jauh dengan Gajah Fianchetto/Kuda lalu menghancurkan pion pusat lawan (contoh: Pertahanan Alekhine, Reti, Pirc).'
    ]
  },
  {
    number: '03',
    title: 'Mengamankan Raja (King Safety / Rokade)',
    description: 'Di awal permainan, Raja terbuka di tengah lajur e yang rawan skak oleh Menteri dan Benteng lawan.',
    highlights: [
      'Lakukan rokade (O-O atau O-O-O) seawal mungkin untuk menyembunyikan Raja di balik barisan pion.',
      'Rokade sekaligus mengaktifkan salah satu Benteng ke pusat atau lajur terbuka.'
    ]
  },
  {
    number: '04',
    title: 'Membangun Struktur Bidak yang Baik',
    description: 'Hindari pion tumpuk (doubled pawns) atau pion terisolasi tanpa kompensasi taktis, atau justru manfaatkan untuk membuka lajur serang.',
    highlights: [
      'Contoh: Pada Pertahanan Perancis Varian Winawer atau Nimzo-India, Hitam menukar Gajah dengan Kuda c3 untuk merusak struktur pion sayap menteri Putih.'
    ]
  }
];

export const ECO_CATALOG: EcoEntry[] = [
  {
    "code": "A00",
    "name": "Pembukaan Tak Beraturan",
    "letter": "A"
  },
  {
    "code": "A01",
    "name": "Serangan Nimzovich-Larsen",
    "letter": "A"
  },
  {
    "code": "A02",
    "name": "Pembukaan Bird",
    "letter": "A"
  },
  {
    "code": "A03",
    "name": "Pembukaan Bird",
    "letter": "A"
  },
  {
    "code": "A04",
    "name": "Pembukaan Reti",
    "letter": "A"
  },
  {
    "code": "A05",
    "name": "Pembukaan Reti, 2..Kf6",
    "letter": "A"
  },
  {
    "code": "A06",
    "name": "Pembukaan Reti, 2..d5",
    "letter": "A"
  },
  {
    "code": "A07",
    "name": "Pembukaan Reti, Serangan India Raja (Sistem Barcza)",
    "letter": "A"
  },
  {
    "code": "A08",
    "name": "Pembukaan Reti, Serangan India Raja",
    "letter": "A"
  },
  {
    "code": "A09",
    "name": "Pembukaan Reti, 2..d5 3.c4",
    "letter": "A"
  },
  {
    "code": "A10",
    "name": "Pembukaan Inggris",
    "letter": "A"
  },
  {
    "code": "A11",
    "name": "Inggris, Sistem Pertahanan Caro-Kann",
    "letter": "A"
  },
  {
    "code": "A12",
    "name": "Inggris, Sistem Pertahanan Caro-Kann",
    "letter": "A"
  },
  {
    "code": "A13",
    "name": "Pembukaan Inggris",
    "letter": "A"
  },
  {
    "code": "A14",
    "name": "Inggris, Neo-Catalan Ditolak",
    "letter": "A"
  },
  {
    "code": "A15",
    "name": "Inggris, 1...Kf6 (Pertahanan Anglo-India )",
    "letter": "A"
  },
  {
    "code": "A16",
    "name": "Pembukaan Inggris",
    "letter": "A"
  },
  {
    "code": "A17",
    "name": "Pembukaan Inggris",
    "letter": "A"
  },
  {
    "code": "A18",
    "name": "Inggris, Varian Mikenas-Carls",
    "letter": "A"
  },
  {
    "code": "A19",
    "name": "Inggris, Mikenas-Carls, Varian Sicilia",
    "letter": "A"
  },
  {
    "code": "A20",
    "name": "Pembukaan Inggris",
    "letter": "A"
  },
  {
    "code": "A21",
    "name": "Pembukaan Inggris",
    "letter": "A"
  },
  {
    "code": "A22",
    "name": "Pembukaan Inggris",
    "letter": "A"
  },
  {
    "code": "A23",
    "name": "Pembukaan Inggris, Sistem Bremen, Varian Keres",
    "letter": "A"
  },
  {
    "code": "A24",
    "name": "Pembukaan Inggris, Sistem Bremen dengan 3...g6",
    "letter": "A"
  },
  {
    "code": "A25",
    "name": "Pembukaan Inggris, Sicilia Terbalik",
    "letter": "A"
  },
  {
    "code": "A26",
    "name": "Pembukaan Inggris, Sistem Tertutup",
    "letter": "A"
  },
  {
    "code": "A27",
    "name": "Pembukaan Inggris, Sistem 3 Kuda",
    "letter": "A"
  },
  {
    "code": "A28",
    "name": "Pembukaan Inggris, Sistem 4 Kuda",
    "letter": "A"
  },
  {
    "code": "A29",
    "name": "Pembukaan Inggris, 4 Kuda, Sisi Raja Fianchetto",
    "letter": "A"
  },
  {
    "code": "A30",
    "name": "Pembukaan Inggris, Varian Simetris",
    "letter": "A"
  },
  {
    "code": "A31",
    "name": "Pembukaan Inggris, Simetris, Formasi Benoni",
    "letter": "A"
  },
  {
    "code": "A32",
    "name": "Pembukaan Inggris, Simetris",
    "letter": "A"
  },
  {
    "code": "A33",
    "name": "Pembukaan Inggris, Simetris",
    "letter": "A"
  },
  {
    "code": "A34",
    "name": "Pembukaan Inggris, Simetris",
    "letter": "A"
  },
  {
    "code": "A35",
    "name": "Pembukaan Inggris, Simetris",
    "letter": "A"
  },
  {
    "code": "A36",
    "name": "Pembukaan Inggris, Simetris",
    "letter": "A"
  },
  {
    "code": "A37",
    "name": "Pembukaan Inggris, Simetris",
    "letter": "A"
  },
  {
    "code": "A38",
    "name": "Pembukaan Inggris, Simetris",
    "letter": "A"
  },
  {
    "code": "A39",
    "name": "Pembukaan Inggris, Simetris, Jalur Utama dengan d4",
    "letter": "A"
  },
  {
    "code": "A40",
    "name": "Gambit Mentri",
    "letter": "A"
  },
  {
    "code": "A41",
    "name": "Gambit Mentri",
    "letter": "A"
  },
  {
    "code": "A42",
    "name": "Pertahanan Modern, Sistem Averbakh",
    "letter": "A"
  },
  {
    "code": "A43",
    "name": "Pertahanan Benoni Kuno",
    "letter": "A"
  },
  {
    "code": "A44",
    "name": "Pertahanan Benoni Kuno",
    "letter": "A"
  },
  {
    "code": "A45",
    "name": "Permainan Gambit Mentri",
    "letter": "A"
  },
  {
    "code": "A46",
    "name": "Permainan Gambit Mentri",
    "letter": "A"
  },
  {
    "code": "A47",
    "name": "Pertahanan India Mentri",
    "letter": "A"
  },
  {
    "code": "A48",
    "name": "India Raja, Pertahanan India Timur",
    "letter": "A"
  },
  {
    "code": "A49",
    "name": "India Raja, Fianchetto tanpa c4",
    "letter": "A"
  },
  {
    "code": "A50",
    "name": "Permainan Gambit Mentri",
    "letter": "A"
  },
  {
    "code": "A51",
    "name": "Pertahanan Budapest Ditolak",
    "letter": "A"
  },
  {
    "code": "A52",
    "name": "Pertahanan Budapest",
    "letter": "A"
  },
  {
    "code": "A53",
    "name": "Pertahanan India Kuno",
    "letter": "A"
  },
  {
    "code": "A54",
    "name": "India Kuno, Varian Ukrainia",
    "letter": "A"
  },
  {
    "code": "A55",
    "name": "India Kuno, Jalur Utama",
    "letter": "A"
  },
  {
    "code": "A56",
    "name": "Pertahanan Benoni",
    "letter": "A"
  },
  {
    "code": "A57",
    "name": "Gambit Benko",
    "letter": "A"
  },
  {
    "code": "A58",
    "name": "Gambit Benko Diterima",
    "letter": "A"
  },
  {
    "code": "A59",
    "name": "Gambit Benko, 7.e4",
    "letter": "A"
  },
  {
    "code": "A60",
    "name": "Pertahanan Benoni",
    "letter": "A"
  },
  {
    "code": "A61",
    "name": "Pertahanan Benoni",
    "letter": "A"
  },
  {
    "code": "A62",
    "name": "Benoni, Varian Fianchetto",
    "letter": "A"
  },
  {
    "code": "A63",
    "name": "Benoni, Varian Fianchetto, 9...Kbd7",
    "letter": "A"
  },
  {
    "code": "A64",
    "name": "Benoni, Varian Fianchetto, 11...Be8",
    "letter": "A"
  },
  {
    "code": "A65",
    "name": "Benoni, 6.e4",
    "letter": "A"
  },
  {
    "code": "A66",
    "name": "Benoni, Varian Badai Gambit",
    "letter": "A"
  },
  {
    "code": "A67",
    "name": "Benoni, Varian Taimanov",
    "letter": "A"
  },
  {
    "code": "A68",
    "name": "Benoni, Serangan 4 Bidak",
    "letter": "A"
  },
  {
    "code": "A69",
    "name": "Benoni, Serangan 4 Bidak, Jalur Utama",
    "letter": "A"
  },
  {
    "code": "A70",
    "name": "Benoni, Klasik dengan e4 dan Kf3",
    "letter": "A"
  },
  {
    "code": "A71",
    "name": "Benoni, Klasik, 8.Gg5",
    "letter": "A"
  },
  {
    "code": "A72",
    "name": "Benoni, Klasik tanpa 9.O-O",
    "letter": "A"
  },
  {
    "code": "A73",
    "name": "Benoni, Klasik, 9.O-O",
    "letter": "A"
  },
  {
    "code": "A74",
    "name": "Benoni, Klasik, 9...a6, 10.a4",
    "letter": "A"
  },
  {
    "code": "A75",
    "name": "Benoni, Klasik dengan ...a6 dan 10...Gg4",
    "letter": "A"
  },
  {
    "code": "A76",
    "name": "Benoni, Klasik, 9...Be8",
    "letter": "A"
  },
  {
    "code": "A77",
    "name": "Benoni, Klasik, 9...Be8, 10.Kd2",
    "letter": "A"
  },
  {
    "code": "A78",
    "name": "Benoni, Klasik dengan ...Be8 dan ...Ka6",
    "letter": "A"
  },
  {
    "code": "A79",
    "name": "Benoni, Klasik, 11.f3",
    "letter": "A"
  },
  {
    "code": "A80",
    "name": "Belanda",
    "letter": "A"
  },
  {
    "code": "A81",
    "name": "Pertahanan Belanda",
    "letter": "A"
  },
  {
    "code": "A82",
    "name": "Belanda, Gambit Staunton",
    "letter": "A"
  },
  {
    "code": "A83",
    "name": "Belanda, Gambit Staunton, Jalur Staunton",
    "letter": "A"
  },
  {
    "code": "A84",
    "name": "Pertahanan Belanda",
    "letter": "A"
  },
  {
    "code": "A85",
    "name": "Belanda dengan 2.c4 & 3.Kc3",
    "letter": "A"
  },
  {
    "code": "A86",
    "name": "Belanda dengan 2.c4 & 3.g3",
    "letter": "A"
  },
  {
    "code": "A87",
    "name": "Belanda, Leningrad, Varian Utama",
    "letter": "A"
  },
  {
    "code": "A88",
    "name": "Belanda, Leningrad, Varian Utama dengan 7...c6",
    "letter": "A"
  },
  {
    "code": "A89",
    "name": "Belanda, Leningrad, Varian Utama dengan Kc6",
    "letter": "A"
  },
  {
    "code": "A90",
    "name": "Pertahanan Belanda",
    "letter": "A"
  },
  {
    "code": "A91",
    "name": "Pertahanan Belanda",
    "letter": "A"
  },
  {
    "code": "A92",
    "name": "Pertahanan Belanda",
    "letter": "A"
  },
  {
    "code": "A93",
    "name": "Belanda, Stonewall, Varian Botwinnik",
    "letter": "A"
  },
  {
    "code": "A94",
    "name": "Belanda, Stonewall dengan Ga3",
    "letter": "A"
  },
  {
    "code": "A95",
    "name": "Belanda, Stonewall dengan Kc3",
    "letter": "A"
  },
  {
    "code": "A96",
    "name": "Belanda, Varian Klasik",
    "letter": "A"
  },
  {
    "code": "A97",
    "name": "Belanda, Varian Ilyin-Genevsky",
    "letter": "A"
  },
  {
    "code": "A98",
    "name": "Belanda, Varian Ilyin-Genevsky dengan Mc2",
    "letter": "A"
  },
  {
    "code": "A99",
    "name": "Belanda, Varian Ilyin-Genevsky dengan b3",
    "letter": "A"
  },
  {
    "code": "B00",
    "name": "Pembukaan Gambit Raja",
    "letter": "B"
  },
  {
    "code": "B01",
    "name": "Pertahanan Tengah Skandinavia (serangan balik di pusat)",
    "letter": "B"
  },
  {
    "code": "B02",
    "name": "Pertahanan Alekhine",
    "letter": "B"
  },
  {
    "code": "B03",
    "name": "Pertahanan Alekhine",
    "letter": "B"
  },
  {
    "code": "B04",
    "name": "Pertahanan Alekhine, Varian Modern",
    "letter": "B"
  },
  {
    "code": "B05",
    "name": "Pertahanan Alekhine, Varian Modern, 4...Gg4",
    "letter": "B"
  },
  {
    "code": "B06",
    "name": "Pertahanan Robatsch (Modern)",
    "letter": "B"
  },
  {
    "code": "B07",
    "name": "Pertahanan Pirc",
    "letter": "B"
  },
  {
    "code": "B08",
    "name": "Pirc, Sistem Klasik (2 Kuda)",
    "letter": "B"
  },
  {
    "code": "B09",
    "name": "Pirc, Serangan Austria",
    "letter": "B"
  },
  {
    "code": "B10",
    "name": "Pertahanan Caro-Kann",
    "letter": "B"
  },
  {
    "code": "B11",
    "name": "Caro-Kann, 2 Kuda, 3...Gg4",
    "letter": "B"
  },
  {
    "code": "B12",
    "name": "Pertahanan Caro-Kann",
    "letter": "B"
  },
  {
    "code": "B13",
    "name": "Caro-Kann, Varian Pertukaran",
    "letter": "B"
  },
  {
    "code": "B14",
    "name": "Caro-Kann, Serangan Panov-Botvinnik, 5...e6",
    "letter": "B"
  },
  {
    "code": "B15",
    "name": "Pertahanan Caro-Kann",
    "letter": "B"
  },
  {
    "code": "B16",
    "name": "Caro-Kann, Varian Bronstein-Larsen",
    "letter": "B"
  },
  {
    "code": "B17",
    "name": "Caro-Kann, Varian Steinitz",
    "letter": "B"
  },
  {
    "code": "B18",
    "name": "Caro-Kann, Varian Klasik",
    "letter": "B"
  },
  {
    "code": "B19",
    "name": "Caro-Kann, Klasik, 7...Kd7",
    "letter": "B"
  },
  {
    "code": "B20",
    "name": "Pertahanan Sicilia",
    "letter": "B"
  },
  {
    "code": "B21",
    "name": "Sicilia, serangan Grand Prix",
    "letter": "B"
  },
  {
    "code": "B22",
    "name": "Sicilia, Varian Alapin (2.c3)",
    "letter": "B"
  },
  {
    "code": "B23",
    "name": "Sicilia, Tertutup",
    "letter": "B"
  },
  {
    "code": "B24",
    "name": "Sicilia, Tertutup",
    "letter": "B"
  },
  {
    "code": "B25",
    "name": "Sicilia, Tertutup",
    "letter": "B"
  },
  {
    "code": "B26",
    "name": "Sicilia, Tertutup, 6.Ge3",
    "letter": "B"
  },
  {
    "code": "B27",
    "name": "Pertahanan Sicilia",
    "letter": "B"
  },
  {
    "code": "B28",
    "name": "Sicilia, Varian O’Kelly",
    "letter": "B"
  },
  {
    "code": "B29",
    "name": "Sicilia, Varian Nimzovich-Rubinstein",
    "letter": "B"
  },
  {
    "code": "B30",
    "name": "Pertahanan Sicilia",
    "letter": "B"
  },
  {
    "code": "B31",
    "name": "Sicilia, Serangan Nimzovich-Rossolimo (dengan ...g6, tanpa",
    "letter": "B"
  },
  {
    "code": "B32",
    "name": "Pertahanan Sicilia",
    "letter": "B"
  },
  {
    "code": "B33",
    "name": "Pertahanan Sicilia",
    "letter": "B"
  },
  {
    "code": "B34",
    "name": "Sicilia, Akselerasi Fianchetto, Varian Pertukaran",
    "letter": "B"
  },
  {
    "code": "B35",
    "name": "Sicilia, Akselerasi Fianchetto, Varian Modern dengan Gc4",
    "letter": "B"
  },
  {
    "code": "B36",
    "name": "Sicilia, Akselerasi Fianchetto, Maroczy Terikat",
    "letter": "B"
  },
  {
    "code": "B37",
    "name": "Sicilia, Akselerasi Fianchetto, Maroczy Terikat, 5...Gg7",
    "letter": "B"
  },
  {
    "code": "B38",
    "name": "Sicilia, Akselerasi Fianchetto, Maroczy Terikat, 6.Ge3",
    "letter": "B"
  },
  {
    "code": "B39",
    "name": "Sicilia, Akselerasi Fianchetto, Varian Breyer",
    "letter": "B"
  },
  {
    "code": "B40",
    "name": "Pertahanan Sicilia",
    "letter": "B"
  },
  {
    "code": "B41",
    "name": "Sicilia, Varian Kan",
    "letter": "B"
  },
  {
    "code": "B42",
    "name": "Sicilia, Varian Kan, 5.Gd3",
    "letter": "B"
  },
  {
    "code": "B43",
    "name": "Sicilia, Varian Kan, 5.Kc3",
    "letter": "B"
  },
  {
    "code": "B44",
    "name": "Pertahanan Sicilia",
    "letter": "B"
  },
  {
    "code": "B45",
    "name": "Sicilia, Varian Taimanov",
    "letter": "B"
  },
  {
    "code": "B46",
    "name": "Sicilia, Varian Taimanov",
    "letter": "B"
  },
  {
    "code": "B47",
    "name": "Sicilia, Varian Taimanov (Bastrikov)",
    "letter": "B"
  },
  {
    "code": "B48",
    "name": "Sicilia, Varian Taimanov",
    "letter": "B"
  },
  {
    "code": "B49",
    "name": "Sicilia, Varian Taimanov",
    "letter": "B"
  },
  {
    "code": "B50",
    "name": "Sicilia",
    "letter": "B"
  },
  {
    "code": "B51",
    "name": "Sicilia, Serangan Canal-Sokolsky (Nimzovich-Rossolimo, Moskow)",
    "letter": "B"
  },
  {
    "code": "B52",
    "name": "Sicilia, Serangan Canal-Sokolsky , 3...Gd7",
    "letter": "B"
  },
  {
    "code": "B53",
    "name": "Sicilia, Varian Chekhover",
    "letter": "B"
  },
  {
    "code": "B54",
    "name": "Sicilia",
    "letter": "B"
  },
  {
    "code": "B55",
    "name": "Sicilia, Varian Prins, Serangan Venice",
    "letter": "B"
  },
  {
    "code": "B56",
    "name": "Sicilia",
    "letter": "B"
  },
  {
    "code": "B57",
    "name": "Sicilia, Sozin (bukan Scheveningen)",
    "letter": "B"
  },
  {
    "code": "B58",
    "name": "Sicilia, Klasik",
    "letter": "B"
  },
  {
    "code": "B59",
    "name": "Sicilia, Varian Boleslavsky, 7.Kb3",
    "letter": "B"
  },
  {
    "code": "B60",
    "name": "Sicilia, Richter-Rauzer",
    "letter": "B"
  },
  {
    "code": "B61",
    "name": "Sicilia, Richter-Rauzer, Varian Larsen, 7.Md2",
    "letter": "B"
  },
  {
    "code": "B62",
    "name": "Sicilia, Richter-Rauzer, 6...e6",
    "letter": "B"
  },
  {
    "code": "B63",
    "name": "Sicilia, Richter-Rauzer, Serangan Rauzer",
    "letter": "B"
  },
  {
    "code": "B64",
    "name": "Sicilia, Richter-Rauzer, Serangan Rauzer, Pertahanan 7...Ge7, 9.f4",
    "letter": "B"
  },
  {
    "code": "B65",
    "name": "Sicilia, Richter-Rauzer, Serangan Rauzer, Pertahanan 7...Ge7, 9...Kxd4",
    "letter": "B"
  },
  {
    "code": "B66",
    "name": "Sicilia, Richter-Rauzer, Serangan Rauzer, 7...a6",
    "letter": "B"
  },
  {
    "code": "B67",
    "name": "Sicilia, Richter-Rauzer, Serangan Rauzer, Pertahanan 7...a6, 8...Gd7",
    "letter": "B"
  },
  {
    "code": "B68",
    "name": "Sicilia, Richter-Rauzer, Serangan Rauzer, Pertahanan 7...a6, 9...Ge7",
    "letter": "B"
  },
  {
    "code": "B69",
    "name": "Sicilia, Richter-Rauzer, Serangan Rauzer, Pertahanan 7...a6, 11.Gxf6",
    "letter": "B"
  },
  {
    "code": "B70",
    "name": "Sicilia, Varian Naga",
    "letter": "B"
  },
  {
    "code": "B71",
    "name": "Sicilia, Naga, Varian Levenfish",
    "letter": "B"
  },
  {
    "code": "B72",
    "name": "Sicilia, Naga, 6.Ge3",
    "letter": "B"
  },
  {
    "code": "B73",
    "name": "Sicilia, Naga, Klasik, 8.O-O",
    "letter": "B"
  },
  {
    "code": "B74",
    "name": "Sicilia, Naga, Klasik, 9.Kb3",
    "letter": "B"
  },
  {
    "code": "B75",
    "name": "Sicilia, Naga, Serangan Yugoslavia",
    "letter": "B"
  },
  {
    "code": "B76",
    "name": "Sicilia, Naga, Serangan Yugoslavia, 7...O-O",
    "letter": "B"
  },
  {
    "code": "B77",
    "name": "Sicilia, Naga, Serangan Yugoslavia, 9.Gc4",
    "letter": "B"
  },
  {
    "code": "B78",
    "name": "Sicilia, Naga, Serangan Yugoslavia, 10.O-O-O",
    "letter": "B"
  },
  {
    "code": "B79",
    "name": "Sicilia, Naga, Serangan Yugoslavia, 12.h4",
    "letter": "B"
  },
  {
    "code": "B80",
    "name": "Sicilia, Varian Scheveningen",
    "letter": "B"
  },
  {
    "code": "B81",
    "name": "Sicilia, Scheveningen, Serangan Keres",
    "letter": "B"
  },
  {
    "code": "B82",
    "name": "Sicilia, Scheveningen, 6.f4",
    "letter": "B"
  },
  {
    "code": "B83",
    "name": "Sicilia, Scheveningen, 6.Ge2",
    "letter": "B"
  },
  {
    "code": "B84",
    "name": "Sicilia, Scheveningen (Paulsen), Varian Klasik",
    "letter": "B"
  },
  {
    "code": "B85",
    "name": "Sicilia, Scheveningen, Varian Klasik dengan ...Mc7 dan ...Kc6",
    "letter": "B"
  },
  {
    "code": "B86",
    "name": "Sicilia, Serangan Sozin",
    "letter": "B"
  },
  {
    "code": "B87",
    "name": "Sozin dengan ...a6 dan ...b5",
    "letter": "B"
  },
  {
    "code": "B88",
    "name": "Sicilia, Sozin, Varian Leonhardt",
    "letter": "B"
  },
  {
    "code": "B89",
    "name": "Sicilia, Sozin, 7.Ge3",
    "letter": "B"
  },
  {
    "code": "B90",
    "name": "Sicilia, Najdorf",
    "letter": "B"
  },
  {
    "code": "B91",
    "name": "Sicilia, Najdorf, Varian Zagreb (Fianchetto)",
    "letter": "B"
  },
  {
    "code": "B92",
    "name": "Sicilia, Najdorf, Varian Zagreb (Fianchetto)",
    "letter": "B"
  },
  {
    "code": "B93",
    "name": "Sicilia, Najdorf, 6.f4",
    "letter": "B"
  },
  {
    "code": "B94",
    "name": "Sicilia, Najdorf, 6.Gg5",
    "letter": "B"
  },
  {
    "code": "B95",
    "name": "Sicilia, Najdorf, 6...e6",
    "letter": "B"
  },
  {
    "code": "B96",
    "name": "Sicilia, Najdorf, 7.f4",
    "letter": "B"
  },
  {
    "code": "B97",
    "name": "Sicilia, Najdorf, 7...Mb6",
    "letter": "B"
  },
  {
    "code": "B98",
    "name": "Sicilia, Najdorf, 7...Ge7",
    "letter": "B"
  },
  {
    "code": "B99",
    "name": "Sicilia, Najdorf, Jalur Utama 7...Ge7",
    "letter": "B"
  },
  {
    "code": "C00",
    "name": "Pertahanan Perancis",
    "letter": "C"
  },
  {
    "code": "C01",
    "name": "Perancis, Varian Pertukaran",
    "letter": "C"
  },
  {
    "code": "C02",
    "name": "Perancis, Varian Tingkat Lanjut",
    "letter": "C"
  },
  {
    "code": "C03",
    "name": "Perancis, Tarrasch",
    "letter": "C"
  },
  {
    "code": "C04",
    "name": "Perancis, Tarrasch, Jalur Utama Guimard",
    "letter": "C"
  },
  {
    "code": "C05",
    "name": "Perancis, Tarrasch, Varian Tertutup",
    "letter": "C"
  },
  {
    "code": "C06",
    "name": "Perancis, Tarrasch, Varian Tertutup, Jalur Utama",
    "letter": "C"
  },
  {
    "code": "C07",
    "name": "Perancis, Tarrasch, Varian Terbuka",
    "letter": "C"
  },
  {
    "code": "C08",
    "name": "Perancis, Tarrasch, Terbuka, 4.exd5 exd5",
    "letter": "C"
  },
  {
    "code": "C09",
    "name": "Perancis, Tarrasch, Varian Terbuka, Jalur Utama",
    "letter": "C"
  },
  {
    "code": "C10",
    "name": "Perancis, Varian Paulsen",
    "letter": "C"
  },
  {
    "code": "C11",
    "name": "Pertahanan Perancis",
    "letter": "C"
  },
  {
    "code": "C12",
    "name": "Perancis, Varian MacCutcheon",
    "letter": "C"
  },
  {
    "code": "C13",
    "name": "Perancis, Klasik",
    "letter": "C"
  },
  {
    "code": "C14",
    "name": "Perancis, Varian Klasik",
    "letter": "C"
  },
  {
    "code": "C15",
    "name": "Perancis, Varian Winawer (Nimzovich)",
    "letter": "C"
  },
  {
    "code": "C16",
    "name": "Perancis, Winawer, Varian Tingkat Lanjut",
    "letter": "C"
  },
  {
    "code": "C17",
    "name": "Perancis, Winawer, Varian Tingkat Lanjut",
    "letter": "C"
  },
  {
    "code": "C18",
    "name": "Perancis, Winawer, Varian Tingkat Lanjut",
    "letter": "C"
  },
  {
    "code": "C19",
    "name": "Perancis, Winawer, Tingkat Lanjut, 6...Ke7",
    "letter": "C"
  },
  {
    "code": "C20",
    "name": "Permainan Gambit Raja",
    "letter": "C"
  },
  {
    "code": "C21",
    "name": "Permainan Tengah",
    "letter": "C"
  },
  {
    "code": "C22",
    "name": "Permainan Tengah",
    "letter": "C"
  },
  {
    "code": "C23",
    "name": "Pembukaan Gajah",
    "letter": "C"
  },
  {
    "code": "C24",
    "name": "Pembukaan Gajah, Pertahanan Berlin",
    "letter": "C"
  },
  {
    "code": "C25",
    "name": "Permainan Berlin",
    "letter": "C"
  },
  {
    "code": "C26",
    "name": "Vienna, Falkbeer Varian",
    "letter": "C"
  },
  {
    "code": "C27",
    "name": "Permainan Berlin",
    "letter": "C"
  },
  {
    "code": "C28",
    "name": "Permainan Berlin",
    "letter": "C"
  },
  {
    "code": "C29",
    "name": "Gambit Vienna, Varian Kaufmann",
    "letter": "C"
  },
  {
    "code": "C30",
    "name": "Gambit Raja",
    "letter": "C"
  },
  {
    "code": "C31",
    "name": "Pertahanan Gambit Raja (King Gambit Defense, KGD), Kontra-Gambit Falkbeer",
    "letter": "C"
  },
  {
    "code": "C32",
    "name": "KGD, Falkbeer, 5.dxe4",
    "letter": "C"
  },
  {
    "code": "C33",
    "name": "Gambit Raja Diterima",
    "letter": "C"
  },
  {
    "code": "C34",
    "name": "Gambit Kuda Raja",
    "letter": "C"
  },
  {
    "code": "C35",
    "name": "Gambir Raja Diterima (King Gambit Accepted, KGA), Pertahanan Cunningham",
    "letter": "C"
  },
  {
    "code": "C36",
    "name": "KGA, Pertahanan Abbazia (Pertahanan Klasik, Pertahanan Modern)",
    "letter": "C"
  },
  {
    "code": "C37",
    "name": "KGA, Gambit Quaade",
    "letter": "C"
  },
  {
    "code": "C38",
    "name": "Gambit Kuda Raja",
    "letter": "C"
  },
  {
    "code": "C39",
    "name": "Gambit Kuda Raja",
    "letter": "C"
  },
  {
    "code": "C40",
    "name": "Pembukaan Kuda Raja atau Latvian Gambit",
    "letter": "C"
  },
  {
    "code": "C41",
    "name": "Pertahanan Philidor",
    "letter": "C"
  },
  {
    "code": "C42",
    "name": "Pertahanan Petrov",
    "letter": "C"
  },
  {
    "code": "C43",
    "name": "Petrov, Serangan Modern (Steinitz)",
    "letter": "C"
  },
  {
    "code": "C44",
    "name": "Permainan Gambit Raja",
    "letter": "C"
  },
  {
    "code": "C45",
    "name": "Permainan Scotch",
    "letter": "C"
  },
  {
    "code": "C46",
    "name": "Permainan 3 Kuda",
    "letter": "C"
  },
  {
    "code": "C47",
    "name": "4 Kuda, Varian Scotch",
    "letter": "C"
  },
  {
    "code": "C48",
    "name": "4 Kuda, Varian Spanyol",
    "letter": "C"
  },
  {
    "code": "C49",
    "name": "4 Kuda, Ruy Lopez ganda",
    "letter": "C"
  },
  {
    "code": "C50",
    "name": "Permainan Gambit Raja",
    "letter": "C"
  },
  {
    "code": "C51",
    "name": "Gambit Evans Ditolak",
    "letter": "C"
  },
  {
    "code": "C52",
    "name": "Gambit Evans",
    "letter": "C"
  },
  {
    "code": "C53",
    "name": "Giuoco Piano",
    "letter": "C"
  },
  {
    "code": "C54",
    "name": "Giuoco Piano",
    "letter": "C"
  },
  {
    "code": "C55",
    "name": "Pertahanan 2 Kuda",
    "letter": "C"
  },
  {
    "code": "C56",
    "name": "Pertahanan 2 Kuda",
    "letter": "C"
  },
  {
    "code": "C57",
    "name": "Pertahanan 2 Kuda",
    "letter": "C"
  },
  {
    "code": "C58",
    "name": "Pertahanan 2 Kuda",
    "letter": "C"
  },
  {
    "code": "C59",
    "name": "Pertahanan 2 Kuda",
    "letter": "C"
  },
  {
    "code": "C60",
    "name": "Ruy Lopez atau Pembukaan Spanyol",
    "letter": "C"
  },
  {
    "code": "C61",
    "name": "Ruy Lopez, Pertahanan Bird",
    "letter": "C"
  },
  {
    "code": "C62",
    "name": "Ruy Lopez, Pertahanan Steinitz Kuno",
    "letter": "C"
  },
  {
    "code": "C63",
    "name": "Ruy Lopez, Pertahanan Schliemann",
    "letter": "C"
  },
  {
    "code": "C64",
    "name": "Ruy Lopez, Pertahanan Klasik (Cordel)",
    "letter": "C"
  },
  {
    "code": "C65",
    "name": "Ruy Lopez, Pertahanan Berlin",
    "letter": "C"
  },
  {
    "code": "C66",
    "name": "Ruy Lopez, Pertahanan Berlin, 4.O-O, d6",
    "letter": "C"
  },
  {
    "code": "C67",
    "name": "Ruy Lopez, Pertahanan Berlin, Varian Terbuka",
    "letter": "C"
  },
  {
    "code": "C68",
    "name": "Ruy Lopez, Varian Pertukaran",
    "letter": "C"
  },
  {
    "code": "C69",
    "name": "Ruy Lopez, Varian Pertukaran, 5.O-O",
    "letter": "C"
  },
  {
    "code": "C70",
    "name": "Ruy Lopez,",
    "letter": "C"
  },
  {
    "code": "C71",
    "name": "Ruy Lopez, Pertahanan Steinitz Modern",
    "letter": "C"
  },
  {
    "code": "C72",
    "name": "Ruy Lopez, Pertahanan Steinitz Modern 5.0-0",
    "letter": "C"
  },
  {
    "code": "C73",
    "name": "Ruy Lopez, Pertahanan Steinitz Modern, Varian Richter",
    "letter": "C"
  },
  {
    "code": "C74",
    "name": "Ruy Lopez, Pertahanan Steinitz Modern",
    "letter": "C"
  },
  {
    "code": "C75",
    "name": "Ruy Lopez, Pertahanan Steinitz Modern",
    "letter": "C"
  },
  {
    "code": "C76",
    "name": "Ruy Lopez, Pertahanan Steinitz Modern, Varian Fianchetto (Bronstein)",
    "letter": "C"
  },
  {
    "code": "C77",
    "name": "Ruy Lopez, Pertahanan Morphy",
    "letter": "C"
  },
  {
    "code": "C78",
    "name": "Ruy Lopez, 5.O-O",
    "letter": "C"
  },
  {
    "code": "C79",
    "name": "Ruy Lopez, Pertahanan Steinitz Ditunda (Pertahanan Rusia)",
    "letter": "C"
  },
  {
    "code": "C80",
    "name": "Ruy Lopez, Pertahanan Terbuka (Tarrasch)",
    "letter": "C"
  },
  {
    "code": "C81",
    "name": "Ruy Lopez, Terbuka, Serangan Howell",
    "letter": "C"
  },
  {
    "code": "C82",
    "name": "Ruy Lopez, Terbuka, 9.c3",
    "letter": "C"
  },
  {
    "code": "C83",
    "name": "Ruy Lopez, Terbuka, Pertahanan Klasik",
    "letter": "C"
  },
  {
    "code": "C84",
    "name": "Ruy Lopez, Pertahanan Tertutup",
    "letter": "C"
  },
  {
    "code": "C85",
    "name": "Ruy Lopez, Varian Pertukaran Ganda Ditunda (DERLD)",
    "letter": "C"
  },
  {
    "code": "C86",
    "name": "Serangan Worrall",
    "letter": "C"
  },
  {
    "code": "C87",
    "name": "Ruy Lopez, Tertutup, Varian Averbach",
    "letter": "C"
  },
  {
    "code": "C88",
    "name": "Ruy Lopez, Tertutup",
    "letter": "C"
  },
  {
    "code": "C89",
    "name": "Ruy Lopez, Serangan Balik Marshall",
    "letter": "C"
  },
  {
    "code": "C90",
    "name": "Ruy Lopez, Tertutup (dengan ...d6)",
    "letter": "C"
  },
  {
    "code": "C91",
    "name": "Ruy Lopez, Tertutup, 9.d4",
    "letter": "C"
  },
  {
    "code": "C92",
    "name": "Ruy Lopez, Tertutup, 9.d4",
    "letter": "C"
  },
  {
    "code": "C93",
    "name": "Ruy Lopez, Tertutup, Pertahanan Smyslov",
    "letter": "C"
  },
  {
    "code": "C94",
    "name": "Ruy Lopez, Tertutup, Pertahanan Breyer",
    "letter": "C"
  },
  {
    "code": "C95",
    "name": "Ruy Lopez, Tertutup, Breyer, 10.d4",
    "letter": "C"
  },
  {
    "code": "C96",
    "name": "Ruy Lopez, Tertutup, 8...Ka5",
    "letter": "C"
  },
  {
    "code": "C97",
    "name": "Ruy Lopez, Tertutup, Pertahanan Chigorin",
    "letter": "C"
  },
  {
    "code": "C98",
    "name": "Ruy Lopez, Tertutup, Chigorin, 12...Kc6",
    "letter": "C"
  },
  {
    "code": "C99",
    "name": "Ruy Lopez, Tertutup, Chigorin, 12...c5d4",
    "letter": "C"
  },
  {
    "code": "D00",
    "name": "Permainan Gambit Mentri",
    "letter": "D"
  },
  {
    "code": "D01",
    "name": "Serangan Richter-Veresov",
    "letter": "D"
  },
  {
    "code": "D02",
    "name": "Permainan Gambit Mentri, 2. Kf3",
    "letter": "D"
  },
  {
    "code": "D03",
    "name": "Torre Serangan, Varian Tartakower",
    "letter": "D"
  },
  {
    "code": "D04",
    "name": "Permainan Gambit Mentri",
    "letter": "D"
  },
  {
    "code": "D05",
    "name": "Permainan Gambit Mentri, Varian Zukertort",
    "letter": "D"
  },
  {
    "code": "D06",
    "name": "Gambit Mentri",
    "letter": "D"
  },
  {
    "code": "D07",
    "name": "Pertahanan Gambit Mentri (Queen Gambit Defense, QGD); Pertahanan Chigorin",
    "letter": "D"
  },
  {
    "code": "D08",
    "name": "QGD; Jawaban Gambit Albin",
    "letter": "D"
  },
  {
    "code": "D09",
    "name": "QGD; Jawaban Gambit Albin, 5.g3",
    "letter": "D"
  },
  {
    "code": "D10",
    "name": "QGD; Pertahanan Slav",
    "letter": "D"
  },
  {
    "code": "D11",
    "name": "QGD; Pertahanan Slav, 3.Kf3",
    "letter": "D"
  },
  {
    "code": "D12",
    "name": "QGD; Pertahanan Slav, 4.e3 Gf5",
    "letter": "D"
  },
  {
    "code": "D13",
    "name": "QGD; Pertahanan Slav, Varian Pertukaran",
    "letter": "D"
  },
  {
    "code": "D14",
    "name": "QGD; Pertahanan Slav, Varian Pertukaran",
    "letter": "D"
  },
  {
    "code": "D15",
    "name": "QGD; Slav Diterima, Varian Pertukaran, 6.Gf4 Gf5",
    "letter": "D"
  },
  {
    "code": "D16",
    "name": "QGD; Slav Diterima, Varian Alapin",
    "letter": "D"
  },
  {
    "code": "D17",
    "name": "QGD; Pertahanan Slav, Pertahanan Czech",
    "letter": "D"
  },
  {
    "code": "D18",
    "name": "QGD; Varian Belanda",
    "letter": "D"
  },
  {
    "code": "D19",
    "name": "QGD; Varian Belanda",
    "letter": "D"
  },
  {
    "code": "D20",
    "name": "Gambit Mentri Diterima",
    "letter": "D"
  },
  {
    "code": "D21",
    "name": "Gambit Mentri Diterima (Queen Gambit Accepted, QGA), 3.Kf3",
    "letter": "D"
  },
  {
    "code": "D22",
    "name": "QGA; Pertahanan Alekhine",
    "letter": "D"
  },
  {
    "code": "D23",
    "name": "Gambit Mentri Diterima",
    "letter": "D"
  },
  {
    "code": "D24",
    "name": "QGA, 4.Kc3",
    "letter": "D"
  },
  {
    "code": "D25",
    "name": "QGA, 4.e3",
    "letter": "D"
  },
  {
    "code": "D26",
    "name": "QGA; Varian Klasik",
    "letter": "D"
  },
  {
    "code": "D27",
    "name": "QGA; Varian Klasik",
    "letter": "D"
  },
  {
    "code": "D28",
    "name": "QGA; Varian Klasik 7.Me2",
    "letter": "D"
  },
  {
    "code": "D29",
    "name": "QGA; Varian Klasik 8...Gb7",
    "letter": "D"
  },
  {
    "code": "D30",
    "name": "Pertahanan Gambit Mentri (Queen Gambit Defense, QGD)",
    "letter": "D"
  },
  {
    "code": "D31",
    "name": "QGD, 3.Kc3",
    "letter": "D"
  },
  {
    "code": "D32",
    "name": "QGD; Pertahanan Tarrasch",
    "letter": "D"
  },
  {
    "code": "D33",
    "name": "QGD; Tarrasch, Sistem Schlechter-Rubinstein",
    "letter": "D"
  },
  {
    "code": "D34",
    "name": "QGD; Tarrasch, 7...Ge7",
    "letter": "D"
  },
  {
    "code": "D35",
    "name": "QGD; 3...Kf6",
    "letter": "D"
  },
  {
    "code": "D36",
    "name": "QGD; Pertukaran, Jalur Posisi, 6.Mc2",
    "letter": "D"
  },
  {
    "code": "D37",
    "name": "QGD; 4.Kf3",
    "letter": "D"
  },
  {
    "code": "D38",
    "name": "QGD; Varian Ragozin",
    "letter": "D"
  },
  {
    "code": "D39",
    "name": "QGD; Ragozin, Varian Vienna",
    "letter": "D"
  },
  {
    "code": "D40",
    "name": "QGD; Semi-Pertahanan Tarrasch",
    "letter": "D"
  },
  {
    "code": "D41",
    "name": "QGD; Semi-Tarrasch, 5.cd",
    "letter": "D"
  },
  {
    "code": "D42",
    "name": "QGD; Semi-Tarrasch, 7.Gd3",
    "letter": "D"
  },
  {
    "code": "D43",
    "name": "QGD; Semi-Slav",
    "letter": "D"
  },
  {
    "code": "D44",
    "name": "QGD; Semi-Slav 5.Gg5 dc",
    "letter": "D"
  },
  {
    "code": "D45",
    "name": "QGD; Semi-Slav 5.e3",
    "letter": "D"
  },
  {
    "code": "D46",
    "name": "QGD; Semi-Slav 6.Gd3",
    "letter": "D"
  },
  {
    "code": "D47",
    "name": "QGD; Semi-Slav 7.Gc4",
    "letter": "D"
  },
  {
    "code": "D48",
    "name": "QGD; Meran, 8...a6",
    "letter": "D"
  },
  {
    "code": "D49",
    "name": "QGD; Meran, 11. Kxb5",
    "letter": "D"
  },
  {
    "code": "D50",
    "name": "QGD; 4.Gg5",
    "letter": "D"
  },
  {
    "code": "D51",
    "name": "QGD; 4.Gg5 Kbd7",
    "letter": "D"
  },
  {
    "code": "D52",
    "name": "QGD",
    "letter": "D"
  },
  {
    "code": "D53",
    "name": "QGD; 4.Gg5 Ge7",
    "letter": "D"
  },
  {
    "code": "D54",
    "name": "QGD; Varian Anti-neo-Orthodoks",
    "letter": "D"
  },
  {
    "code": "D55",
    "name": "QGD; 6.Kf3",
    "letter": "D"
  },
  {
    "code": "D56",
    "name": "QGD; Pertahanan Lasker",
    "letter": "D"
  },
  {
    "code": "D57",
    "name": "QGD; Pertahanan Lasker, Jalur Utama",
    "letter": "D"
  },
  {
    "code": "D58",
    "name": "QGD; Sistem Tartakower (Makagonov-Bondarevsky)",
    "letter": "D"
  },
  {
    "code": "D59",
    "name": "QGD; Sistem Tartakower (Makagonov-Bondarevsky), 8.cd Kxd5",
    "letter": "D"
  },
  {
    "code": "D60",
    "name": "QGD; Pertahanan Orthodoks",
    "letter": "D"
  },
  {
    "code": "D61",
    "name": "QGD; Pertahanan Orthodoks, Varian Rubinstein",
    "letter": "D"
  },
  {
    "code": "D62",
    "name": "QGD; Pertahanan Orthodoks, 7.Mc2 c5, 8.cd (Rubinstein)",
    "letter": "D"
  },
  {
    "code": "D63",
    "name": "QGD; Pertahanan Orthodoks, 7.Rc1",
    "letter": "D"
  },
  {
    "code": "D64",
    "name": "QGD; Pertahanan Orthodoks, Serangan Rubinstein (dengan Rc1)",
    "letter": "D"
  },
  {
    "code": "D65",
    "name": "QGD; Pertahanan Orthodoks, Serangan Rubinstein , Jalur Utama",
    "letter": "D"
  },
  {
    "code": "D66",
    "name": "QGD; Pertahanan Orthodoks, Jalur Gd3",
    "letter": "D"
  },
  {
    "code": "D67",
    "name": "QGD; Pertahanan Orthodoks, Jalur Gd3, Pembebasan Manuver Capablanca",
    "letter": "D"
  },
  {
    "code": "D68",
    "name": "QGD; Pertahanan Orthodoks, Varian Klasik",
    "letter": "D"
  },
  {
    "code": "D69",
    "name": "QGD; Pertahanan Orthodoks, Klasik, 13.dxe5",
    "letter": "D"
  },
  {
    "code": "D70",
    "name": "Pertahanan Neo-Gruenfeld",
    "letter": "D"
  },
  {
    "code": "D71",
    "name": "Neo-Gruenfeld, 5.cd",
    "letter": "D"
  },
  {
    "code": "D72",
    "name": "Neo-Gruenfeld, 5.cd, Jalur Utama",
    "letter": "D"
  },
  {
    "code": "D73",
    "name": "Neo-Gruenfeld, 5.Kf3",
    "letter": "D"
  },
  {
    "code": "D74",
    "name": "Neo-Gruenfeld, 6.cd Kxd5, 7.O-O",
    "letter": "D"
  },
  {
    "code": "D75",
    "name": "Neo-Gruenfeld, 6.cd Kxd5, 7.O-O c5, 8.Kc3",
    "letter": "D"
  },
  {
    "code": "D76",
    "name": "Neo-Gruenfeld, 6.cd Kxd5, 7.O-O Kb6",
    "letter": "D"
  },
  {
    "code": "D77",
    "name": "Neo-Gruenfeld, 6.O-O",
    "letter": "D"
  },
  {
    "code": "D78",
    "name": "Neo-Gruenfeld, 6.O-O c6",
    "letter": "D"
  },
  {
    "code": "D79",
    "name": "Neo-Gruenfeld, 6.O-O, Jalur Utama",
    "letter": "D"
  },
  {
    "code": "D80",
    "name": "Pertahanan Gruenfeld",
    "letter": "D"
  },
  {
    "code": "D81",
    "name": "Gruenfeld; Varian Rusia",
    "letter": "D"
  },
  {
    "code": "D82",
    "name": "Gruenfeld 4.Gf4",
    "letter": "D"
  },
  {
    "code": "D83",
    "name": "Gambit Gruenfeld",
    "letter": "D"
  },
  {
    "code": "D84",
    "name": "Gambit Gruenfeld Diterima",
    "letter": "D"
  },
  {
    "code": "D85",
    "name": "Gruenfeld, Varian Pertukaran",
    "letter": "D"
  },
  {
    "code": "D86",
    "name": "Gruenfeld, Pertukaran, Varian Klasik",
    "letter": "D"
  },
  {
    "code": "D87",
    "name": "Gruenfeld, Pertukaran, Varian Spassky",
    "letter": "D"
  },
  {
    "code": "D88",
    "name": "Gruenfeld, Varian Spassky, Jalur Utama, 10...cd, 11.cd",
    "letter": "D"
  },
  {
    "code": "D89",
    "name": "Gruenfeld, Varian Spassky, Jalur Utama, 13.Gd3",
    "letter": "D"
  },
  {
    "code": "D90",
    "name": "Gruenfeld, Varian 3 Kuda",
    "letter": "D"
  },
  {
    "code": "D91",
    "name": "Gruenfeld, Varian 3 Kuda",
    "letter": "D"
  },
  {
    "code": "D92",
    "name": "Gruenfeld, 5.Gf4",
    "letter": "D"
  },
  {
    "code": "D93",
    "name": "Gruenfeld dengan 5.Gf4 O-O 6.e3",
    "letter": "D"
  },
  {
    "code": "D94",
    "name": "Gruenfeld, 5.e3",
    "letter": "D"
  },
  {
    "code": "D95",
    "name": "Gruenfeld dengan 5. e3 O-O 6.Mb3",
    "letter": "D"
  },
  {
    "code": "D96",
    "name": "Gruenfeld, Varian Rusia",
    "letter": "D"
  },
  {
    "code": "D97",
    "name": "Gruenfeld, Varian Rusia dengan 7.e4",
    "letter": "D"
  },
  {
    "code": "D98",
    "name": "Gruenfeld, Rusia, Varian Smyslov",
    "letter": "D"
  },
  {
    "code": "D99",
    "name": "Pertahanan Gruenfeld, Smyslov, Jalur Utama",
    "letter": "D"
  },
  {
    "code": "E00",
    "name": "Permainan Gambit Mentri",
    "letter": "E"
  },
  {
    "code": "E01",
    "name": "Catalan, Tertutup",
    "letter": "E"
  },
  {
    "code": "E02",
    "name": "Catalan, Terbuka, 5.Ma4",
    "letter": "E"
  },
  {
    "code": "E03",
    "name": "Catalan, Terbuka, Varian Alekhine",
    "letter": "E"
  },
  {
    "code": "E04",
    "name": "Catalan, Terbuka, 5.Kf3",
    "letter": "E"
  },
  {
    "code": "E05",
    "name": "Catalan, Terbuka, Jalur Klasik",
    "letter": "E"
  },
  {
    "code": "E06",
    "name": "Catalan, Tertutup, 5.Kf3",
    "letter": "E"
  },
  {
    "code": "E07",
    "name": "Catalan, Tertutup, 6...Kbd7",
    "letter": "E"
  },
  {
    "code": "E08",
    "name": "Catalan, Tertutup, 7.Mc2",
    "letter": "E"
  },
  {
    "code": "E09",
    "name": "Catalan, Tertutup, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E10",
    "name": "Permainan Gambit Mentri, 3. Kf3, Gambit Blumenfeld (Kontra Gambit), 1.d4 Kf6 2.c4 c5 3.d5 e6 4.Kf3 b5",
    "letter": "E"
  },
  {
    "code": "E11",
    "name": "Pertahanan Bogo-India",
    "letter": "E"
  },
  {
    "code": "E12",
    "name": "Pertahanan India Mentri",
    "letter": "E"
  },
  {
    "code": "E13",
    "name": "India Mentri, 4.Kc3, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E14",
    "name": "India Mentri, 4.e3",
    "letter": "E"
  },
  {
    "code": "E15",
    "name": "India Mentri, 4.g3",
    "letter": "E"
  },
  {
    "code": "E16",
    "name": "India Mentri, Varian Capablanca",
    "letter": "E"
  },
  {
    "code": "E17",
    "name": "India Mentri, 5.Gg2 Ge7",
    "letter": "E"
  },
  {
    "code": "E18",
    "name": "India Mentri, Jalur Utama Kuno, 7.Kc3",
    "letter": "E"
  },
  {
    "code": "E19",
    "name": "India Mentri, Jalur Utama Kuno, 9.Mxc3",
    "letter": "E"
  },
  {
    "code": "E20",
    "name": "Pertahanan Nimzo-India",
    "letter": "E"
  },
  {
    "code": "E21",
    "name": "Nimzo-India, Varian 3 Kuda",
    "letter": "E"
  },
  {
    "code": "E22",
    "name": "Nimzo-India, Varian Spielmann",
    "letter": "E"
  },
  {
    "code": "E23",
    "name": "Nimzo-India, Spielmann, 4...c5, 5.dc Kc6",
    "letter": "E"
  },
  {
    "code": "E24",
    "name": "Nimzo-India, Varian Saemisch",
    "letter": "E"
  },
  {
    "code": "E25",
    "name": "Nimzo-India, Varian Saemisch, Varian Keres",
    "letter": "E"
  },
  {
    "code": "E26",
    "name": "Nimzo-India, Varian Saemisch, 4. a3 Gxc3+ 5. bxc3 c5 6. e3",
    "letter": "E"
  },
  {
    "code": "E27",
    "name": "Nimzo-India, Varian Saemisch, 5...0-0",
    "letter": "E"
  },
  {
    "code": "E28",
    "name": "Nimzo-India, Varian Saemisch, 6. e3",
    "letter": "E"
  },
  {
    "code": "E29",
    "name": "Nimzo-India, Varian Saemisch, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E30",
    "name": "Nimzo-India, Varian Leningrad,",
    "letter": "E"
  },
  {
    "code": "E31",
    "name": "Nimzo-India, Varian Leningrad, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E32",
    "name": "Nimzo-India, Varian Klasik",
    "letter": "E"
  },
  {
    "code": "E33",
    "name": "Nimzo-India, Varian Klasik, 4...Kc6",
    "letter": "E"
  },
  {
    "code": "E34",
    "name": "Nimzo-India, Klasik, Varian Noa",
    "letter": "E"
  },
  {
    "code": "E35",
    "name": "Nimzo-India, Klasik, Varian Noa, 5. cxd5 exd5",
    "letter": "E"
  },
  {
    "code": "E36",
    "name": "Nimzo-India, Klasik, Varian Noa, 5. a3",
    "letter": "E"
  },
  {
    "code": "E37",
    "name": "Nimzo-India, Klasik, Varian Noa, Jalur Utama, 7.Mc2",
    "letter": "E"
  },
  {
    "code": "E38",
    "name": "Nimzo-India, Klasik, 4...c5",
    "letter": "E"
  },
  {
    "code": "E39",
    "name": "Nimzo-India, Klasik, Varian Pirc",
    "letter": "E"
  },
  {
    "code": "E40",
    "name": "Nimzo-India, 4.e3",
    "letter": "E"
  },
  {
    "code": "E41",
    "name": "Nimzo-India, 4.e3 c5",
    "letter": "E"
  },
  {
    "code": "E42",
    "name": "Nimzo-India, 4.e3 c5, 5.Ke2 (Rubinstein)",
    "letter": "E"
  },
  {
    "code": "E43",
    "name": "Nimzo-India, Varian Fischer",
    "letter": "E"
  },
  {
    "code": "E44",
    "name": "Nimzo-India, Varian Fischer, 5.Ke2",
    "letter": "E"
  },
  {
    "code": "E45",
    "name": "Nimzo-India, 4.e3, Varian Bronstein (Byrne)",
    "letter": "E"
  },
  {
    "code": "E46",
    "name": "Nimzo-India, 4.e3 O-O",
    "letter": "E"
  },
  {
    "code": "E47",
    "name": "Nimzo-India, 4.e3 O-O, 5.Gd3",
    "letter": "E"
  },
  {
    "code": "E48",
    "name": "Nimzo-India, 4.e3 O-O, 5.Gd3 d5",
    "letter": "E"
  },
  {
    "code": "E49",
    "name": "Nimzo-India, 4.e3, Sistem Botvinnik",
    "letter": "E"
  },
  {
    "code": "E50",
    "name": "Nimzo-India, 4.e3 e8g8, 5.Kf3, tanpa ...d5",
    "letter": "E"
  },
  {
    "code": "E51",
    "name": "Nimzo-India, 4.e3 e8g8, 5.Kf3 d7d5",
    "letter": "E"
  },
  {
    "code": "E52",
    "name": "Nimzo-India, 4.e3, Jalur Utama dengan ...b6",
    "letter": "E"
  },
  {
    "code": "E53",
    "name": "Nimzo-India, 4.e3, Jalur Utama dengan ...c5",
    "letter": "E"
  },
  {
    "code": "E54",
    "name": "Nimzo-India, 4.e3, Sistem Gligoric dengan 7...dc",
    "letter": "E"
  },
  {
    "code": "E55",
    "name": "Nimzo-India, 4.e3, Sistem Gligoric, Bronstein Varian",
    "letter": "E"
  },
  {
    "code": "E56",
    "name": "Nimzo-India, 4.e3, Jalur Utama dengan 7...Kc6",
    "letter": "E"
  },
  {
    "code": "E57",
    "name": "Nimzo-India, 4. e3, Jalur Utama dengan 8...dxc4 dan 9...Gxc4 cxd4",
    "letter": "E"
  },
  {
    "code": "E58",
    "name": "Nimzo-India, 4.e3, Jalur Utama dengan 8...Gxc3",
    "letter": "E"
  },
  {
    "code": "E59",
    "name": "Nimzo-India, 4.e3, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E60",
    "name": "Pertahanan India Raja",
    "letter": "E"
  },
  {
    "code": "E61",
    "name": "Pertahanan India Raja , 3.Kc3",
    "letter": "E"
  },
  {
    "code": "E62",
    "name": "India Raja, Varian Fianchetto",
    "letter": "E"
  },
  {
    "code": "E63",
    "name": "India Raja, Fianchetto, Varian Panno",
    "letter": "E"
  },
  {
    "code": "E64",
    "name": "India Raja, Fianchetto, Sistem Yugoslavia",
    "letter": "E"
  },
  {
    "code": "E65",
    "name": "India Raja, Yugoslav, 7.O-O",
    "letter": "E"
  },
  {
    "code": "E66",
    "name": "India Raja, Fianchetto, Panno Yugoslavia",
    "letter": "E"
  },
  {
    "code": "E67",
    "name": "India Raja, Fianchetto dengan ...Kd7",
    "letter": "E"
  },
  {
    "code": "E68",
    "name": "India Raja, Fianchetto, Varian Klasik, 8.e4",
    "letter": "E"
  },
  {
    "code": "E69",
    "name": "India Raja, Fianchetto, Klasik Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E70",
    "name": "India Raja, 4.e4",
    "letter": "E"
  },
  {
    "code": "E71",
    "name": "India Raja, Sistem Makagonov (5.h3)",
    "letter": "E"
  },
  {
    "code": "E72",
    "name": "India Raja dengan e4 & g3",
    "letter": "E"
  },
  {
    "code": "E73",
    "name": "India Raja, 5.Ge2",
    "letter": "E"
  },
  {
    "code": "E74",
    "name": "India Raja, Averbakh, 6...c5",
    "letter": "E"
  },
  {
    "code": "E75",
    "name": "India Raja, Averbakh, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E76",
    "name": "India Raja, Serangan 4 Bidak",
    "letter": "E"
  },
  {
    "code": "E77",
    "name": "India Raja, Serangan 4 Bidak, 6.Ge2",
    "letter": "E"
  },
  {
    "code": "E78",
    "name": "India Raja, Serangan 4 Bidak, dengan Ge2 dan Kf3",
    "letter": "E"
  },
  {
    "code": "E79",
    "name": "India Raja, Serangan 4 Bidak, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E80",
    "name": "India Raja, Varian Saemisch",
    "letter": "E"
  },
  {
    "code": "E81",
    "name": "India Raja, Saemisch, 5...O-O",
    "letter": "E"
  },
  {
    "code": "E82",
    "name": "India Raja, Saemisch, Varian Ganda Fianchetto",
    "letter": "E"
  },
  {
    "code": "E83",
    "name": "India Raja, Saemisch, 6...Kc6",
    "letter": "E"
  },
  {
    "code": "E84",
    "name": "India Raja, Saemisch, Panno Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E85",
    "name": "India Raja, Saemisch, Varian Orthodoks",
    "letter": "E"
  },
  {
    "code": "E86",
    "name": "India Raja, Saemisch, Orthodoks, 7.Kge2 c6",
    "letter": "E"
  },
  {
    "code": "E87",
    "name": "India Raja, Saemisch, Orthodoks, 7.d5",
    "letter": "E"
  },
  {
    "code": "E88",
    "name": "India Raja, Saemisch, Orthodoks, 7.d5 c6",
    "letter": "E"
  },
  {
    "code": "E89",
    "name": "India Raja, Saemisch, Orthodoks Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E90",
    "name": "India Raja, 5.Kf3",
    "letter": "E"
  },
  {
    "code": "E91",
    "name": "India Raja, 6.Ge2",
    "letter": "E"
  },
  {
    "code": "E92",
    "name": "India Raja, Varian Klasik",
    "letter": "E"
  },
  {
    "code": "E93",
    "name": "India Raja, Sistem Petrosian, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E94",
    "name": "India Raja, Varian Orthodoks",
    "letter": "E"
  },
  {
    "code": "E95",
    "name": "India Raja, Orthodoks, 7...Kbd7, 8.Be1",
    "letter": "E"
  },
  {
    "code": "E96",
    "name": "India Raja, Orthodoks, 7...Kbd7, Jalur Utama",
    "letter": "E"
  },
  {
    "code": "E97",
    "name": "India Raja, Orthodoks, Aronin-Varian Taimanov (Serangan Yugoslavia /Varian Mar del Plata )",
    "letter": "E"
  },
  {
    "code": "E98",
    "name": "India Raja, Orthodoks, Aronin-Taimanov, 9.Ke1",
    "letter": "E"
  },
  {
    "code": "E99",
    "name": "India Raja, Orthodoks, Aronin-Taimanov, Jalur Utama",
    "letter": "E"
  }
];
