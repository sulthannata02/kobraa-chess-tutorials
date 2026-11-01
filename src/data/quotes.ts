export interface Quote {
  id: string;
  quote: string;
  author: string;
  title: string;
}

export const QUOTES: Quote[] = [
  {
    id: 'q1',
    quote: 'Satu langkah dapat mengubah jalannya permainan, satu keputusan dapat mengubah seluruh hidupmu.',
    author: 'Garry Kasparov',
    title: 'Juara Dunia Catur ke-13',
  },
  {
    id: 'q2',
    quote: 'Catur bukanlah tentang sekadar menghafal langkah, melainkan tentang memahami seni pengambilan keputusan di bawah tekanan.',
    author: 'Magnus Carlsen',
    title: 'Juara Dunia Catur 5 Kali',
  },
  {
    id: 'q3',
    quote: 'Taktik mengalir dari posisi yang unggul. Kuasai dasar-dasarnya, maka peluang akan datang dengan sendirinya.',
    author: 'Bobby Fischer',
    title: 'Legenda Grandmaster Dunia',
  },
  {
    id: 'q4',
    quote: 'Kamu harus membawa lawanmu ke dalam hutan yang gelap dan pekat di mana 2+2=5, dan jalan setapaknya hanya muat untuk satu orang.',
    author: 'Mikhail Tal',
    title: 'Sang Penyihir dari Riga',
  }
];
