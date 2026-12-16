import { LearningMilestone, MatterStateInfo } from '../types/science';

export const LEARNING_OUTCOME_CP = {
  student: {
    heading: 'Capaian Pembelajaran',
    summary: 'Murid dalam pembelajaran mampu menyimpulkan proses perubahan wujud zat.',
  },
  teacher: {
    heading: 'Capaian Pembelajaran (CP)',
    summary: 'Murid dalam pembelajaran mampu menyimpulkan proses perubahan wujud zat.',
  },
};

export const LEARNING_MILESTONES: LearningMilestone[] = [
  {
    id: 'tp-1',
    code: 'TP 1',
    studentTitle: 'Identifikasi Perubahan Wujud',
    studentSummary:
      'Murid mampu mengidentifikasi jenis perubahan wujud benda melalui contoh sehari-hari.',
    teacherTitle: 'Identifikasi Perubahan Wujud Benda',
    teacherSummary:
      'Murid mampu mengidentifikasi jenis perubahan wujud benda melalui contoh sehari-hari.',
    targetView: 'materi',
    actionLabel: 'Buka Bahan Ajar',
  },
  {
    id: 'tp-2',
    code: 'TP 2',
    studentTitle: 'Bandingkan Dua Fenomena',
    studentSummary:
      'Murid mampu membandingkan dua fenomena perubahan wujud dan menjelaskan persamaan atau perbedaannya.',
    teacherTitle: 'Perbandingan Fenomena Perubahan Wujud',
    teacherSummary:
      'Murid mampu membandingkan dua fenomena perubahan wujud dan menjelaskan persamaan atau perbedaannya.',
    targetView: 'materi',
    actionLabel: 'Pelajari Prosesnya',
  },
  {
    id: 'tp-3',
    code: 'TP 3',
    studentTitle: 'Pengaruh Menerima & Melepas Kalor',
    studentSummary:
      'Murid mampu menentukan perubahan pada benda sebelum dan sesudah menerima atau melepaskan kalor.',
    teacherTitle: 'Peran Kalor Sebelum & Sesudah Perubahan',
    teacherSummary:
      'Murid mampu menentukan perubahan pada benda sebelum dan sesudah menerima atau melepaskan kalor.',
    targetView: 'lab',
    actionLabel: 'Uji di Lab 3D',
  },
  {
    id: 'tp-4',
    code: 'TP 4',
    studentTitle: 'Telaah Bukti Pengamatan',
    studentSummary:
      'Murid mampu menelaah pernyataan tentang perubahan wujud berdasarkan bukti dari pengamatannya.',
    teacherTitle: 'Analisis Pernyataan Berbasis Bukti',
    teacherSummary:
      'Murid mampu menelaah pernyataan tentang perubahan wujud berdasarkan bukti dari pengamatannya.',
    targetView: 'lab',
    actionLabel: 'Amati Simulasi 3D',
  },
  {
    id: 'tp-5',
    code: 'TP 5',
    studentTitle: 'Buktikan Penjelasan Ilmiah',
    studentSummary:
      'Murid mampu membuktikan penjelasan ilmiah tentang fenomena perubahan wujud secara lisan atau tertulis.',
    teacherTitle: 'Pembuktian Ilmiah Lisan & Tertulis',
    teacherSummary:
      'Murid mampu membuktikan penjelasan ilmiah tentang fenomena perubahan wujud secara lisan atau tertulis.',
    targetView: 'lab',
    actionLabel: 'Coba Tantangan Kilat',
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
    characteristics: [
      { label: 'Jarak Partikel', value: 'Sangat rapat dan teratur' },
      { label: 'Gerak Partikel', value: 'Bergetar di tempat, tidak berpindah' },
      { label: 'Kompresibilitas', value: 'Sulit dimampatkan' },
      { label: 'Bentuk', value: 'Tetap, tidak mengikuti wadah' },
      { label: 'Volume', value: 'Tetap' },
    ],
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
      {
        name: 'Batu Kerikil',
        detail: 'Butiran batu tetap keras dan bentuknya tidak berubah walau dipindah dari piring ke kantong plastik.',
        iconType: 'wood',
      },
      {
        name: 'Pensil Kayu',
        detail: 'Pensil mempertahankan bentuk panjangnya karena partikel kayu tersusun rapat dan saling mengikat.',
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
    characteristics: [
      { label: 'Jarak Partikel', value: 'Agak renggang dan tidak teratur' },
      { label: 'Gerak Partikel', value: 'Bergerak bebas saling bergeser' },
      { label: 'Kompresibilitas', value: 'Sulit dimampatkan' },
      { label: 'Bentuk', value: 'Mengikuti bentuk wadah' },
      { label: 'Volume', value: 'Tetap' },
    ],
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
      {
        name: 'Kecap & Minyak',
        detail: 'Keduanya dapat dituang dan bentuknya mengikuti botol atau wadah tempatnya disimpan.',
        iconType: 'syrup',
      },
      {
        name: 'Air Teh Hangat',
        detail: 'Teh mengalir mengikuti bentuk gelas dan permukaannya selalu mendatar saat tenang.',
        iconType: 'water',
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
    characteristics: [
      { label: 'Jarak Partikel', value: 'Sangat berjauhan' },
      { label: 'Gerak Partikel', value: 'Bergerak cepat ke segala arah' },
      { label: 'Kompresibilitas', value: 'Mudah dimampatkan' },
      { label: 'Bentuk', value: 'Mengisi seluruh wadah' },
      { label: 'Volume', value: 'Mengembang memenuhi wadah' },
    ],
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
      {
        name: 'Asap Dupa',
        detail: 'Asap menyebar ke seluruh ruangan mengikuti arah angin karena partikelnya bergerak bebas.',
        iconType: 'steam',
      },
      {
        name: 'Gas Elpiji di Tabung',
        detail: 'Gas elpiji tidak terlihat, tetapi memenuhi seluruh tabung dan mudah dimampatkan ke ruang kecil.',
        iconType: 'balloon',
      },
    ],
  },
];
