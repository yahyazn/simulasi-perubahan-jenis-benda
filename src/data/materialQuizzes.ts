import { MaterialQuickCheck, PhaseChangeId } from '../types/science';

export const MATERIAL_QUIZZES: Record<PhaseChangeId, [MaterialQuickCheck, MaterialQuickCheck]> = {
  mencair: [
    {
      id: 'mat-mencair-1',
      prompt: 'Mengapa es batu atau es krim yang dibiarkan di ruang terbuka lama-kelamaan meleleh menjadi air?',
    },
    {
      id: 'mat-mencair-2',
      prompt: 'Sebutkan satu contoh benda padat di dapur yang dapat mencair ketika terkena panas!',
    },
  ],
  membeku: [
    {
      id: 'mat-membeku-1',
      prompt: 'Apa yang terjadi pada jus atau air di dalam cetakan es setelah dimasukkan ke dalam freezer?',
    },
    {
      id: 'mat-membeku-2',
      prompt: 'Ketika air cair berubah membeku menjadi es padat, apakah air menerima panas atau melepaskan panas?',
    },
  ],
  menguap: [
    {
      id: 'mat-menguap-1',
      prompt: 'Mengapa pakaian basah yang dijemur di bawah sinar matahari terik bisa menjadi kering?',
    },
    {
      id: 'mat-menguap-2',
      prompt: 'Berubah menjadi wujud apakah air yang mendidih dan terus dipanaskan di dalam panci?',
    },
  ],
  mengembun: [
    {
      id: 'mat-mengembun-1',
      prompt: 'Dari mana asal butiran-butiran air yang muncul di dinding luar gelas berisi es?',
    },
    {
      id: 'mat-mengembun-2',
      prompt: 'Bagaimana arah perubahan wujud benda yang terjadi pada peristiwa mengembun?',
    },
  ],
  menyublim: [
    {
      id: 'mat-menyublim-1',
      prompt: 'Mengapa kapur barus di lemari pakaian lama-kelamaan mengecil dan habis tanpa membuat baju basah?',
    },
    {
      id: 'mat-menyublim-2',
      prompt: 'Wujud benda apakah yang langsung terbentuk dari benda padat saat proses menyublim berlangsung?',
    },
  ],
  mengkristal: [
    {
      id: 'mat-mengkristal-1',
      prompt: 'Bagaimana bunga es putih bisa langsung terbentuk di dinding freezer yang sangat dingin?',
    },
    {
      id: 'mat-mengkristal-2',
      prompt: 'Apa perbedaan utama antara hasil perubahan wujud pada proses mengembun dan mengkristal?',
    },
  ],
};
