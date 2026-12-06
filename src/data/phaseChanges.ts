import { PhaseChangeId, PhaseChangeStation } from '../types/science';

export const PHASE_CHANGE_STATIONS: PhaseChangeStation[] = [
  {
    id: 'mencair',
    title: 'Mencair',
    fromState: 'padat',
    toState: 'cair',
    heatFlow: 'menyerap',
    heatLabel: 'Menyerap Panas',
    shortDefinition: 'Perubahan benda padat menjadi benda cair karena menerima panas.',
    accentHex: '#EA580C',
    softBgHex: '#FFF3E8',
    minTemp: -10,
    maxTemp: 45,
    defaultTemp: -4,
    triggerTemp: 1,
    tempPresets: [
      { label: 'Beku (-6°C)', temp: -6 },
      { label: 'Mulai Meleleh (6°C)', temp: 6 },
      { label: 'Hangat (32°C)', temp: 32 },
    ],
    everydayExamples: [
      {
        title: 'Es Krim Meleleh di Siang Hari',
        explanation: 'Es krim menyerap panas dari udara sekitar sehingga berubah menjadi cairan manis.',
      },
      {
        title: 'Mentega di Wajan Panas',
        explanation: 'Mentega padat cepat mencair ketika menerima panas dari api kompor.',
      },
    ],
    hotspots: [
      {
        id: 'es-balok',
        label: 'Balok Es Padat',
        hint: 'Partikel es bergetar makin cepat saat suhu naik melewati 0°C hingga ikatannya lepas.',
        worldPos: [0, 0.68, 0.12],
      },
      {
        id: 'pemanas-bawah',
        label: 'Lempeng Pemanas',
        hint: 'Sumber energi panas yang mengalirkan kalor ke wadah kaca.',
        worldPos: [0, 0.18, 0.85],
      },
    ],
    badgeTitle: 'Penakluk Es Cair',
    badgeIcon: 'sun-ice',
    getStageObservation: (temp: number) => {
      if (temp <= 0) {
        return {
          phaseLabel: 'Masih Padat',
          explanation: 'Suhu masih dingin (di bawah 0°C). Es batu tetap kokoh dan tidak menetes.',
          particleSpeedLabel: 'Bergetar pelan',
        };
      }
      if (temp < 22) {
        return {
          phaseLabel: 'Sedang Mencair',
          explanation: 'Es mulai menyerap panas! Tepi balok es melunak dan genangan air mulai naik.',
          particleSpeedLabel: 'Mulai bergerak bebas',
        };
      }
      return {
        phaseLabel: 'Cair Sempurna',
        explanation: 'Suhu hangat membuat seluruh es mencair menjadi air yang mengalir mengikuti wadah.',
        particleSpeedLabel: 'Mengalir lincah',
      };
    },
    quests: [
      {
        kind: 'slider-target',
        prompt: 'Misi 1: Bantu es batu mencair di laboratorium!',
        instruction: 'Geser pengatur suhu sampai melewati 15°C agar es mencair cepat.',
        targetMin: 15,
        targetMax: 45,
        unit: '°C',
        successFeedback: 'Tepat sekali! Saat suhu di atas 0°C, es menyerap panas dan berubah menjadi air.',
        hintFeedback: 'Suhu masih terlalu dingin untuk mencairkan es dengan cepat. Coba naikkan ke 15°C atau lebih!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Misi 2: Raka menaruh cokelat batangan di meja yang terkena sinar matahari langsung. Apa yang terjadi pada cokelat itu?',
        options: [
          {
            id: 'a',
            label: 'Cokelat menjadi lebih keras seperti batu',
            sceneHint: 'Jika didinginkan baru mengeras',
          },
          {
            id: 'b',
            label: 'Cokelat menyerap panas matahari lalu mencair',
            sceneHint: 'Padat berubah menjadi cair',
          },
          {
            id: 'c',
            label: 'Cokelat langsung menghilang menjadi gas',
            sceneHint: 'Itu peristiwa menyublim',
          },
        ],
        correctId: 'b',
        successFeedback: 'Benar, Detektif! Panas matahari membuat cokelat padat berubah menjadi cair.',
        hintFeedback: 'Ingat, sinar matahari membawa energi panas. Apa yang terjadi pada benda padat saat terkena panas?',
      },
    ],
  },
  {
    id: 'membeku',
    title: 'Membeku',
    fromState: 'cair',
    toState: 'padat',
    heatFlow: 'melepas',
    heatLabel: 'Melepas Panas',
    shortDefinition: 'Perubahan benda cair menjadi benda padat karena didinginkan (melepas panas).',
    accentHex: '#0891B2',
    softBgHex: '#E6F7FB',
    minTemp: -18,
    maxTemp: 25,
    defaultTemp: 16,
    triggerTemp: 0,
    tempPresets: [
      { label: 'Air Suhu Ruang (18°C)', temp: 18 },
      { label: 'Mulai Beku (0°C)', temp: 0 },
      { label: 'Kulkas Beku (-14°C)', temp: -14 },
    ],
    everydayExamples: [
      {
        title: 'Membuat Es Batu di Freezer',
        explanation: 'Air cair melepaskan panas di dalam freezer sehingga mengeras menjadi es.',
      },
      {
        title: 'Cairan Lilin yang Mendingin',
        explanation: 'Tetesan lilin cair yang jatuh ke meja cepat mengeras kembali saat suhunya turun.',
      },
    ],
    hotspots: [
      {
        id: 'cetakan-es',
        label: 'Wadah Pendingin',
        hint: 'Menarik panas keluar dari air sehingga gerakan molekul melambat dan terkunci.',
        worldPos: [0, 0.55, 0],
      },
      {
        id: 'kristal-es',
        label: 'Kristal Beku',
        hint: 'Di bawah 0°C, molekul air tersusun rapi membentuk struktur padat yang keras.',
        worldPos: [0.35, 0.95, 0.1],
      },
    ],
    badgeTitle: 'Penjaga Kristal Beku',
    badgeIcon: 'snowflake',
    getStageObservation: (temp: number) => {
      if (temp > 2) {
        return {
          phaseLabel: 'Masih Cair',
          explanation: 'Air masih bebas mengalir karena suhunya belum cukup dingin untuk membeku.',
          particleSpeedLabel: 'Bergerak bebas',
        };
      }
      if (temp > -5) {
        return {
          phaseLabel: 'Mulai Membeku',
          explanation: 'Suhu menyentuh titik beku! Lapisan es tipis mulai mengunci air dari bagian luar.',
          particleSpeedLabel: 'Melambat rapat',
        };
      }
      return {
        phaseLabel: 'Beku Padat',
        explanation: 'Air telah melepas panasnya dan berubah menjadi balok es padat yang keras.',
        particleSpeedLabel: 'Terkunci berbaris',
      };
    },
    quests: [
      {
        kind: 'slider-target',
        prompt: 'Misi 1: Bekukan air di dalam wadah lab!',
        instruction: 'Turunkan suhu hingga -5°C atau lebih dingin supaya air berubah padat sempurna.',
        targetMin: -18,
        targetMax: -5,
        unit: '°C',
        successFeedback: 'Hebat! Di suhu -5°C ke bawah, air melepaskan panas dan membeku keras menjadi es.',
        hintFeedback: 'Air belum beku sempurna. Geser pengatur suhu ke arah kiri sampai -5°C atau lebih dingin!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Misi 2: Ibu menuangkan adonan agar-agar hangat ke cetakan lalu membiarkannya dingin. Mengapa agar-agar bisa menjadi kenyal dan padat?',
        options: [
          {
            id: 'a',
            label: 'Karena adonan melepaskan panas ke udara dan membeku',
            sceneHint: 'Cair menjadi padat saat dingin',
          },
          {
            id: 'b',
            label: 'Karena adonan menyerap api dari udara',
            sceneHint: 'Udara ruangan lebih dingin dari adonan hangat',
          },
          {
            id: 'c',
            label: 'Karena adonan berubah menjadi uap air',
            sceneHint: 'Menguap berarti menjadi gas',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat! Agar-agar cair melepas panasnya sehingga partikelnya merapat dan memadat.',
        hintFeedback: 'Perhatikan arah suhu: adonan yang tadinya hangat menjadi dingin. Artinya panasnya keluar atau masuk?',
      },
    ],
  },
  {
    id: 'menguap',
    title: 'Menguap',
    fromState: 'cair',
    toState: 'gas',
    heatFlow: 'menyerap',
    heatLabel: 'Menyerap Panas',
    shortDefinition: 'Perubahan benda cair menjadi gas karena menerima energi panas.',
    accentHex: '#0284C7',
    softBgHex: '#EAF5FF',
    minTemp: 20,
    maxTemp: 110,
    defaultTemp: 26,
    triggerTemp: 75,
    tempPresets: [
      { label: 'Tenang (25°C)', temp: 25 },
      { label: 'Uap Hangat (70°C)', temp: 70 },
      { label: 'Mendidih (100°C)', temp: 100 },
    ],
    everydayExamples: [
      {
        title: 'Menjemur Baju Basah',
        explanation: 'Air di kain menyerap panas matahari lalu menguap ke udara sehingga baju kering.',
      },
      {
        title: 'Air Mendidih di Ketel',
        explanation: 'Saat dipanaskan sampai 100°C, gelembung uap naik dan keluar lewat corong ketel.',
      },
    ],
    hotspots: [
      {
        id: 'gelembung-air',
        label: 'Gelembung Panas',
        hint: 'Air di dasar gelas menerima panas paling banyak dan berubah menjadi gas yang naik ke atas.',
        worldPos: [0, 0.72, 0.15],
      },
      {
        id: 'awan-uap',
        label: 'Uap Air (Gas)',
        hint: 'Partikel air melompat bebas ke udara menjadi gas yang ringan.',
        worldPos: [0, 1.65, 0],
      },
    ],
    badgeTitle: 'Pengamat Awan Uap',
    badgeIcon: 'steam',
    getStageObservation: (temp: number) => {
      if (temp < 55) {
        return {
          phaseLabel: 'Penguapan Pelan',
          explanation: 'Air tampak tenang. Hanya sedikit partikel di permukaan yang menguap perlahan.',
          particleSpeedLabel: 'Mengalir tenang',
        };
      }
      if (temp < 95) {
        return {
          phaseLabel: 'Mulai Menguap Cepat',
          explanation: 'Uap hangat mulai mengepul ke atas! Gelembung kecil bermunculan di dalam air.',
          particleSpeedLabel: 'Bergerak cepat',
        };
      }
      return {
        phaseLabel: 'Mendidih & Menguap Hebat',
        explanation: 'Pada 100°C air mendidih! Banyak gelembung pecah melepaskan uap gas ke udara.',
        particleSpeedLabel: 'Terbang bebas ke udara',
      };
    },
    quests: [
      {
        kind: 'slider-target',
        prompt: 'Misi 1: Buat air mendidih dan menghasilkan banyak uap!',
        instruction: 'Naikkan suhu pemanas sampai 95°C – 110°C agar gelembung dan uap muncul deras.',
        targetMin: 95,
        targetMax: 110,
        unit: '°C',
        successFeedback: 'Keren! Di suhu dekat 100°C, air menyerap banyak panas dan cepat berubah menjadi gas.',
        hintFeedback: 'Airnya masih hangat saja. Naikkan terus hingga mendekati 100°C!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Misi 2: Setelah hujan reda, genangan air di halaman sekolah lama-lama habis saat matahari bersinar terik. Ke mana perginya air itu?',
        options: [
          {
            id: 'a',
            label: 'Berubah menjadi es di bawah tanah',
            sceneHint: 'Matahari memanaskan, bukan membekukan',
          },
          {
            id: 'b',
            label: 'Menguap menjadi gas di udara karena panas matahari',
            sceneHint: 'Cair berubah menjadi gas',
          },
          {
            id: 'c',
            label: 'Membeku menjadi batu kerikil',
            sceneHint: 'Air tidak bisa menjadi batu',
          },
        ],
        correctId: 'b',
        successFeedback: 'Betul! Panas matahari membuat air genangan menguap tak terlihat ke udara.',
        hintFeedback: 'Air terkena panas terik matahari. Perubahan cair menjadi gas disebut apa?',
      },
    ],
  },
  {
    id: 'mengembun',
    title: 'Mengembun',
    fromState: 'gas',
    toState: 'cair',
    heatFlow: 'melepas',
    heatLabel: 'Melepas Panas',
    shortDefinition: 'Perubahan benda gas (uap air) menjadi titik-titik air karena menyentuh permukaan dingin.',
    accentHex: '#0D9488',
    softBgHex: '#E8FAF6',
    minTemp: 0,
    maxTemp: 30,
    defaultTemp: 24,
    triggerTemp: 12,
    tempPresets: [
      { label: 'Gelas Hangat (26°C)', temp: 26 },
      { label: 'Sejuk (12°C)', temp: 12 },
      { label: 'Es Dingin (3°C)', temp: 3 },
    ],
    everydayExamples: [
      {
        title: 'Butiran Air di Luar Gelas Es',
        explanation: 'Uap air di udara menempel pada dinding gelas yang dingin lalu berubah menjadi air.',
      },
      {
        title: 'Embun Pagi di Daun',
        explanation: 'Uap air malam hari mendingin menjelang pagi sehingga menempel sebagai titik air di daun.',
      },
    ],
    hotspots: [
      {
        id: 'dinding-gelas',
        label: 'Dinding Gelas Dingin',
        hint: 'Saat uap air udara menyentuh kaca dingin, uap melepaskan panas dan menjadi tetesan air.',
        worldPos: [0.58, 0.92, 0.2],
      },
      {
        id: 'uap-sekitar',
        label: 'Uap Air di Udara',
        hint: 'Di sekitar kita selalu ada gas uap air yang tak terlihat sebelum menyentuh benda dingin.',
        worldPos: [-0.7, 1.3, 0.3],
      },
    ],
    badgeTitle: 'Penangkap Embun Pagi',
    badgeIcon: 'droplet',
    getStageObservation: (temp: number) => {
      if (temp > 15) {
        return {
          phaseLabel: 'Belum Berembun',
          explanation: 'Dinding gelas masih cukup hangat sehingga uap air di udara tetap berbentuk gas.',
          particleSpeedLabel: 'Uap melayang bebas',
        };
      }
      if (temp > 6) {
        return {
          phaseLabel: 'Mulai Mengembun',
          explanation: 'Gelas mendingin! Titik-titik embun halus mulai menempel di dinding luar kaca.',
          particleSpeedLabel: 'Uap melambat & menempel',
        };
      }
      return {
        phaseLabel: 'Embun Mengalir Deras',
        explanation: 'Sangat dingin! Banyak uap air melepas panas dan berubah menjadi butiran air bening di kaca.',
        particleSpeedLabel: 'Berkumpul jadi tetesan',
      };
    },
    quests: [
      {
        kind: 'slider-target',
        prompt: 'Misi 1: Munculkan butiran embun di dinding luar teko kaca!',
        instruction: 'Dinginkan suhu isi teko hingga 8°C atau lebih rendah.',
        targetMin: 0,
        targetMax: 8,
        unit: '°C',
        successFeedback: 'Mantap! Dinding kaca yang dingin menangkap uap air di udara menjadi butiran embun.',
        hintFeedback: 'Teko masih kurang dingin. Turunkan suhunya sampai 8°C atau lebih rendah!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Misi 2: Di pagi hari yang sejuk, kaca jendela mobil bagian dalam kadang berair/berkabut. Dari mana asal air itu?',
        options: [
          {
            id: 'a',
            label: 'Air hujan menembus kaca yang rapat',
            sceneHint: 'Kaca tidak berlubang',
          },
          {
            id: 'b',
            label: 'Uap air hangat di dalam mobil mengembun saat menyentuh kaca dingin',
            sceneHint: 'Gas berubah menjadi cair di kaca dingin',
          },
          {
            id: 'c',
            label: 'Kaca mobil mencair karena dingin',
            sceneHint: 'Kaca tidak mencair karena dingin',
          },
        ],
        correctId: 'b',
        successFeedback: 'Cerdas! Uap air dari napas dan udara hangat mengembun saat menyentuh kaca yang dingin.',
        hintFeedback: 'Udara di dalam mobil mengandung uap air. Apa yang terjadi saat uap menyentuh kaca dingin?',
      },
    ],
  },
  {
    id: 'menyublim',
    title: 'Menyublim',
    fromState: 'padat',
    toState: 'gas',
    heatFlow: 'menyerap',
    heatLabel: 'Menyerap Panas',
    shortDefinition: 'Perubahan langsung dari benda padat menjadi gas tanpa menjadi cair terlebih dahulu.',
    accentHex: '#7C3AED',
    softBgHex: '#F3EEFF',
    minTemp: 15,
    maxTemp: 60,
    defaultTemp: 20,
    triggerTemp: 35,
    tempPresets: [
      { label: 'Sejuk (18°C)', temp: 18 },
      { label: 'Lemari Hangat (36°C)', temp: 36 },
      { label: 'Cepat Menyublim (55°C)', temp: 55 },
    ],
    everydayExamples: [
      {
        title: 'Kapur Barus di Lemari',
        explanation: 'Kapur barus padat mengecil dan lemari jadi harum karena berubah langsung menjadi gas.',
      },
      {
        title: 'Es Kering (Dry Ice) di Panggung',
        explanation: 'Es kering mengeluarkan kabut putih tebal tanpa meninggalkan genangan air cair.',
      },
    ],
    hotspots: [
      {
        id: 'tablet-kamper',
        label: 'Keping Kapur Barus',
        hint: 'Kapur barus tidak pernah meleleh menjadi air—ukurannya mengecil langsung jadi gas harum.',
        worldPos: [0.15, 0.35, 0.12],
      },
      {
        id: 'pusaran-gas',
        label: 'Uap Harum (Gas)',
        hint: 'Partikel terlepas dari permukaan padat dan memenuhi ruang dalam sungkup kaca.',
        worldPos: [0, 1.35, 0],
      },
    ],
    badgeTitle: 'Detektif Kamper Ajaib',
    badgeIcon: 'crystal-air',
    getStageObservation: (temp: number) => {
      if (temp < 28) {
        return {
          phaseLabel: 'Menyublim Lambat',
          explanation: 'Kapur barus masih utuh besar. Hanya sedikit aroma gas yang keluar perlahan.',
          particleSpeedLabel: 'Lepas sedikit demi sedikit',
        };
      }
      if (temp < 45) {
        return {
          phaseLabel: 'Aktif Menyublim',
          explanation: 'Kapur barus mengecil! Terlihat uap halus terlepas langsung tanpa ada genangan air.',
          particleSpeedLabel: 'Melompat menjadi gas',
        };
      }
      return {
        phaseLabel: 'Menyublim Cepat',
        explanation: 'Panas membuat kapur barus cepat menyusut dan mengisi sungkup dengan uap harum.',
        particleSpeedLabel: 'Menyebar sangat cepat',
      };
    },
    quests: [
      {
        kind: 'slider-target',
        prompt: 'Misi 1: Buat kapur barus menyublim dengan cepat tanpa mencair!',
        instruction: 'Atur kehangatan ruangan ke 42°C atau lebih agar uap harum memenuhi sungkup kaca.',
        targetMin: 42,
        targetMax: 60,
        unit: '°C',
        successFeedback: 'Luar biasa! Tidak ada air sedikit pun di piring—padat langsung melompat jadi gas!',
        hintFeedback: 'Suasananya masih agak sejuk. Naikkan pengatur hangat sampai 42°C atau lebih!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Misi 2: Mengapa setelah sebulan di lemari pakaian, kapur barus menghilang namun baju tidak basah?',
        options: [
          {
            id: 'a',
            label: 'Karena kapur barus menyublim langsung menjadi gas harum',
            sceneHint: 'Padat langsung menjadi gas',
          },
          {
            id: 'b',
            label: 'Karena kapur barus dimakan cahaya lampu',
            sceneHint: 'Cahaya tidak memakan benda padat',
          },
          {
            id: 'c',
            label: 'Karena kapur barus mencair lalu diserap kayu',
            sceneHint: 'Kapur barus tidak berubah menjadi cairan di lemari',
          },
        ],
        correctId: 'a',
        successFeedback: 'Betul, Detektif! Menyublim membuat benda padat langsung menjadi gas tanpa fase cair.',
        hintFeedback: 'Pikirkan mengapa lemari menjadi harum dan tetap kering tanpa ada cairan.',
      },
    ],
  },
  {
    id: 'mengkristal',
    title: 'Mengkristal',
    fromState: 'gas',
    toState: 'padat',
    heatFlow: 'melepas',
    heatLabel: 'Melepas Panas',
    shortDefinition: 'Perubahan langsung dari gas menjadi benda padat kristal tanpa melalui wujud cair.',
    accentHex: '#2563EB',
    softBgHex: '#ECF2FF',
    minTemp: -20,
    maxTemp: 25,
    defaultTemp: 18,
    triggerTemp: 0,
    tempPresets: [
      { label: 'Uap Hangat (20°C)', temp: 20 },
      { label: 'Mulai Membentuk (-2°C)', temp: -2 },
      { label: 'Sangat Dingin (-16°C)', temp: -16 },
    ],
    everydayExamples: [
      {
        title: 'Bunga Es di Dinding Freezer',
        explanation: 'Uap air dingin langsung membentuk jarum-jarum es putih menempel di dinding freezer.',
      },
      {
        title: 'Kristal Salju di Langit Dingin',
        explanation: 'Uap air di awan yang sangat dingin berubah langsung menjadi keping salju bersudut enam.',
      },
    ],
    hotspots: [
      {
        id: 'pelat-dingin',
        label: 'Pelat Pendingin Atas',
        hint: 'Menarik panas dari gas dengan sangat cepat sehingga gas langsung mengunci menjadi kristal.',
        worldPos: [0, 1.85, 0],
      },
      {
        id: 'jarum-kristal',
        label: 'Kristal Padat',
        hint: 'Susunan partikel gas yang langsung membeku membentuk jarum kristal berkilau.',
        worldPos: [0.3, 1.48, 0.2],
      },
    ],
    badgeTitle: 'Arsitek Kristal Salju',
    badgeIcon: 'frost-gem',
    getStageObservation: (temp: number) => {
      if (temp > 2) {
        return {
          phaseLabel: 'Masih Berbentuk Gas',
          explanation: 'Pelat atas belum cukup dingin. Partikel gas masih melayang bebas di dalam tabung.',
          particleSpeedLabel: 'Gas melayang bebas',
        };
      }
      if (temp > -8) {
        return {
          phaseLabel: 'Kristal Mulai Tumbuh',
          explanation: 'Suhu turun di bawah 0°C! Jarum kristal kecil mulai menempel langsung dari uap gas.',
          particleSpeedLabel: 'Menempel membeku',
        };
      }
      return {
        phaseLabel: 'Kristal Mekar Penuh',
        explanation: 'Suhu beku ekstrem membuat uap gas langsung mengkristal rapi seperti bunga es!',
        particleSpeedLabel: 'Tersusun jadi kristal',
      };
    },
    quests: [
      {
        kind: 'slider-target',
        prompt: 'Misi 1: Tumbuhkan bunga kristal dari uap di pelat dingin!',
        instruction: 'Turunkan suhu pelat pendingin ke -8°C atau lebih dingin.',
        targetMin: -20,
        targetMax: -8,
        unit: '°C',
        successFeedback: 'Menakjubkan! Gas langsung berubah menjadi kristal padat yang berkilau!',
        hintFeedback: 'Pelat atas masih kurang dingin untuk membentuk kristal lebat. Turunkan hingga -8°C atau lebih dingin!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Misi 2: Di dalam freezer kulkas yang jarang dibersihkan, muncul lapisan bunga es putih seperti salju halus. Proses apakah itu?',
        options: [
          {
            id: 'a',
            label: 'Mencair karena kulkas mati',
            sceneHint: 'Bunga es berbentuk padat, bukan cair',
          },
          {
            id: 'b',
            label: 'Menyublim karena ruangannya panas',
            sceneHint: 'Freezer sangat dingin, bukan panas',
          },
          {
            id: 'c',
            label: 'Mengkristal dari uap air yang langsung menjadi kristal es',
            sceneHint: 'Gas langsung menjadi padat',
          },
        ],
        correctId: 'c',
        successFeedback: 'Sempurna! Uap air di udara dingin freezer langsung mengkristal menjadi bunga es.',
        hintFeedback: 'Uap air berbentuk gas bertemu suhu sangat dingin lalu menjadi kristal padat. Apa namanya?',
      },
    ],
  },
];

export const STATION_MAP: Record<PhaseChangeId, PhaseChangeStation> = PHASE_CHANGE_STATIONS.reduce(
  (acc, station) => {
    acc[station.id] = station;
    return acc;
  },
  {} as Record<PhaseChangeId, PhaseChangeStation>,
);

export function isStationUnlocked(
  stationId: PhaseChangeId,
  completedStations: PhaseChangeId[],
): boolean {
  const idx = PHASE_CHANGE_STATIONS.findIndex((s) => s.id === stationId);
  if (idx <= 0) return true;
  return completedStations.includes(PHASE_CHANGE_STATIONS[idx - 1].id);
}

export function getPreviousStation(stationId: PhaseChangeId): PhaseChangeStation | null {
  const idx = PHASE_CHANGE_STATIONS.findIndex((s) => s.id === stationId);
  if (idx <= 0) return null;
  return PHASE_CHANGE_STATIONS[idx - 1];
}

export function getNextUnlockedStationId(completedStations: PhaseChangeId[]): PhaseChangeId {
  for (const station of PHASE_CHANGE_STATIONS) {
    if (!completedStations.includes(station.id)) {
      return station.id;
    }
  }
  return PHASE_CHANGE_STATIONS[PHASE_CHANGE_STATIONS.length - 1].id;
}

