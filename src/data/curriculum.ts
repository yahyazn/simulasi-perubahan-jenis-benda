import { LearningMilestone, MatterStateInfo } from '../types/science';

export const LEARNING_OUTCOME_CP = {
  student: {
    heading: 'Misi Besar Penjelajah Sains Kelas 4',
    summary:
      'Kamu akan menyelidiki bagaimana benda padat, cair, dan gas di sekitarmu bisa berubah wujud dan bentuk saat dipanaskan atau didinginkan.',
  },
  teacher: {
    heading: 'Capaian Pembelajaran IPAS Fase B (Kelas 4 SD/MI)',
    summary:
      'Peserta didik mengidentifikasi wujud zat (padat, cair, gas), menganalisis proses perubahan wujud zat akibat penyerapan atau pelepasan kalor, serta mengaitkannya dengan peristiwa sehari-hari melalui pengamatan dan eksperimen sederhana.',
  },
};

export const LEARNING_MILESTONES: LearningMilestone[] = [
  {
    id: 'tp-1',
    code: 'TP 1',
    studentTitle: 'Kenali 3 Wujud Benda & Sifatnya',
    studentSummary:
      'Membedakan benda padat, cair, dan gas dengan melihat gerak partikel penyusunnya serta bentuknya di berbagai wadah.',
    teacherTitle: 'Karakteristik Wujud Zat (Padat, Cair, Gas)',
    teacherSummary:
      'Mendeskripsikan susunan partikel, ketetapan bentuk, dan volume pada zat padat, cair, dan gas melalui model visual interaktif.',
    targetView: 'materi',
    actionLabel: 'Buka Bahan Ajar',
  },
  {
    id: 'tp-2',
    code: 'TP 2',
    studentTitle: 'Amati Pengaruh Panas & Dingin',
    studentSummary:
      'Membuktikan di Lab 3D bagaimana suhu panas atau dingin membuat benda mencair, membeku, menguap, mengembun, menyublim, dan mengkristal.',
    teacherTitle: 'Simulasi Peran Kalor dalam Perubahan Wujud',
    teacherSummary:
      'Mendemonstrasikan hubungan antara kenaikan/penurunan suhu (penyerapan & pelepasan energi kalor) terhadap transisi enam wujud zat.',
    targetView: 'lab',
    actionLabel: 'Masuk Lab 3D',
  },
  {
    id: 'tp-3',
    code: 'TP 3',
    studentTitle: 'Pecahkan Misteri Sehari-hari',
    studentSummary:
      'Menghubungkan hasil percobaan dengan kejadian nyata seperti es mencair, embun pagi di gelas, dan kapur barus yang mengecil.',
    teacherTitle: 'Kontekstualisasi & Evaluasi Detektif Sains',
    teacherSummary:
      'Mengaplikasikan konsep perubahan wujud zat untuk memecahkan persoalan kontekstual melalui tantangan interaktif per fenomena.',
    targetView: 'lab',
    actionLabel: 'Coba Tantangan',
  },
];

export const MATTER_STATES: MatterStateInfo[] = [
  {
    id: 'padat',
    name: 'Benda Padat',
    tagline: 'Bentuknya tetap dan partikelnya berbaris rapat',
    accentHex: '#D97706',
    particleBehavior:
      'Partikel benda padat tersusun sangat rapat dan hanya bergetar kecil di tempatnya.',
    shapeRule: 'Bentuk tidak berubah meski dipindah ke wadah berbeda.',
    volumeRule: 'Isi atau volumenya selalu tetap.',
    everydayObjects: [
      {
        name: 'Es Batu',
        detail: 'Saat dimasukkan ke gelas atau piring, bentuk balok es tetap kotak sebelum meleleh.',
        iconType: 'ice',
      },
      {
        name: 'Balok Kayu & Batu',
        detail: 'Keras dan kokoh karena partikel penyusunnya saling mengikat kuat.',
        iconType: 'wood',
      },
    ],
  },
  {
    id: 'cair',
    name: 'Benda Cair',
    tagline: 'Mengalir mengikuti bentuk wadahnya',
    accentHex: '#0284C7',
    particleBehavior:
      'Partikel benda cair agak renggang sehingga bisa saling bergeser dan mengalir.',
    shapeRule: 'Bentuk selalu mengikuti bentuk gelas, botol, atau mangkuk.',
    volumeRule: 'Isi atau volumenya tetap sama meski wadahnya diganti.',
    everydayObjects: [
      {
        name: 'Air Minum',
        detail: 'Permukaan air yang tenang selalu mendatar dan mengalir ke tempat lebih rendah.',
        iconType: 'water',
      },
      {
        name: 'Sirup & Madu',
        detail: 'Walau ada yang encer dan kental, keduanya tetap benda cair yang bisa dituang.',
        iconType: 'syrup',
      },
    ],
  },
  {
    id: 'gas',
    name: 'Benda Gas',
    tagline: 'Menyebar bebas mengisi seluruh ruangan',
    accentHex: '#059669',
    particleBehavior:
      'Partikel gas sangat berjauhan, bergerak sangat cepat, dan memantul ke segala arah.',
    shapeRule: 'Bentuk berubah mengisi penuh ruangan atau balon.',
    volumeRule: 'Isi atau volumenya ikut mengembang memenuhi wadah tertutup.',
    everydayObjects: [
      {
        name: 'Udara di Balon',
        detail: 'Udara mendorong dinding balon dari dalam sehingga balon mengembang.',
        iconType: 'balloon',
      },
      {
        name: 'Uap Air Hangat',
        detail: 'Saat air dipanaskan, partikel air terlepas ke udara menjadi gas yang ringan.',
        iconType: 'steam',
      },
    ],
  },
];
