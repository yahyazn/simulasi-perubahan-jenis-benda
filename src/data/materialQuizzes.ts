import { MaterialQuickCheck, PhaseChangeId } from '../types/science';

export const MATERIAL_QUIZZES: Record<PhaseChangeId, MaterialQuickCheck[]> = {
  mencair: [
    {
      id: 'mat-mencair-1',
      prompt: 'Mengapa es batu atau es krim yang dibiarkan di ruang terbuka lama-kelamaan meleleh menjadi air?',
    },
    {
      id: 'mat-mencair-2',
      prompt: 'Sebutkan satu contoh benda padat di dapur yang dapat mencair ketika terkena panas!',
    },
    {
      id: 'mat-mencair-3',
      prompt: 'Mengapa lilin yang menyala lama-kelamaan menjadi lebih pendek dan meleleh di dekat sumbu?',
    },
    {
      id: 'mat-mencair-4',
      prompt: 'Apa yang terjadi pada partikel es ketika es mulai mencair karena menerima panas?',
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
    {
      id: 'mat-membeku-3',
      prompt: 'Mengapa air di dalam freezer bisa berubah menjadi es padat? Jelaskan arah kalornya!',
    },
    {
      id: 'mat-membeku-4',
      prompt: 'Apa persamaan titik leleh dan titik beku pada air murni?',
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
    {
      id: 'mat-menguap-3',
      prompt: 'Sebutkan dua cara mempercepat penguapan air pada pakaian yang basah!',
    },
    {
      id: 'mat-menguap-4',
      prompt: 'Mengapa tangan terasa sejuk saat terkena cairan alkohol yang menguap?',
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
    {
      id: 'mat-mengembun-3',
      prompt: 'Mengapa muncul titik-titik air di bagian luar gelas yang berisi es batu?',
    },
    {
      id: 'mat-mengembun-4',
      prompt: 'Sebutkan dua contoh peristiwa mengembun dalam kehidupan sehari-hari!',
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
    {
      id: 'mat-menyublim-3',
      prompt: 'Sebutkan dua contoh zat yang dapat menyublim!',
    },
    {
      id: 'mat-menyublim-4',
      prompt: 'Mengapa tidak ada genangan air saat es kering menyublim?',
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
    {
      id: 'mat-mengkristal-3',
      prompt: 'Sebutkan dua contoh peristiwa mengkristal yang dapat kamu temui di sekitar!',
    },
    {
      id: 'mat-mengkristal-4',
      prompt: 'Apa persamaan antara menyublim dan mengkristal terkait wujud yang dilewati?',
    },
  ],
};
