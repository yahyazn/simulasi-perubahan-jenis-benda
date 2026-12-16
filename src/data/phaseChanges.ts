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
      {
        title: 'Es Balok di Dalam Minuman',
        explanation: 'Es balok menyerap panas dari minuman dan udara sehingga permukaannya mencair menjadi air.',
      },
      {
        title: 'Lilin di Atas Kue',
        explanation: 'Lilin padat meleleh menjadi cairan saat menerima panas dari api sumbu.',
      },
    ],
    scienceDetail:
      'Mencair terjadi karena benda padat menerima energi panas (kalor) sehingga suhunya naik. Pada titik leleh, ikatan antpartikel padat melemah dan partikel mulai dapat bergeser. Es murni mencair pada 0°C, sedangkan mentega dan cokelat mencair pada suhu yang lebih rendah.',
    particleStory:
      'Partikel padat yang semula berbaris rapat dan hanya bergetar di tempat mendapat energi panas. Getarannya makin kuat, ikatan antpartikel melemah, lalu partikel dapat berpindah mengikuti bentuk wadah.',
    keyFacts: [
      'Es murni mencair pada suhu 0°C; di atas suhu itu es berubah menjadi air.',
      'Mencair membutuhkan kalor, bukan mengeluarkan kalor.',
      'Benda berbeda memiliki titik leleh berbeda, misalnya cokelat meleleh pada suhu ruang yang hangat.',
    ],
    misconception: {
      myth: 'Benda mencair karena mengeluarkan panas ke udara.',
      truth: 'Mencair terjadi karena benda menyerap panas dari lingkungan atau sumber panas.',
    },
    applications: [
      'Peleburan logam di industri untuk membuat perhiasan dan suku cadang mesin.',
      'Pembuatan es lilin dan cokelat cetak yang dicetak dalam keadaan cair lalu didinginkan.',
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
        prompt: 'Simulasi Lab: Bantu es batu mencair di laboratorium!',
        instruction: 'Geser pengatur suhu sampai melewati 15°C agar es mencair cepat.',
        targetMin: 15,
        targetMax: 45,
        unit: '°C',
        successFeedback: 'Tepat sekali! Saat suhu di atas 0°C, es menyerap panas dan berubah menjadi air.',
        hintFeedback: 'Suhu masih terlalu dingin untuk mencairkan es dengan cepat. Coba naikkan ke 15°C atau lebih!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 1: Raka menaruh cokelat batangan di meja yang terkena sinar matahari langsung. Apa yang terjadi pada cokelat itu?',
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
      {
        kind: 'situation-choice',
        prompt: 'Soal 2: Bandingkan es krim yang dibiarkan di ruang terbuka dengan lilin yang dinyalakan. Apa persamaan kedua peristiwa tersebut?',
        options: [
          {
            id: 'a',
            label: 'Keduanya berubah dari benda padat menjadi cair karena menyerap panas',
            sceneHint: 'Sama-sama proses mencair',
          },
          {
            id: 'b',
            label: 'Keduanya berubah dari cair menjadi gas',
            sceneHint: 'Es krim dan lilin awalnya berwujud padat',
          },
          {
            id: 'c',
            label: 'Keduanya melepaskan panas ke lingkungan sekitar',
            sceneHint: 'Mencair membutuhkan panas masuk',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat! Baik es krim maupun lilin sama-sama mencair dari padat menjadi cair karena menerima kalor.',
        hintFeedback: 'Lihat wujud awal es krim dan lilin sebelum dan sesudah terkena panas.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 3: Bagaimana kondisi mentega padat sebelum dan sesudah dipanaskan di atas wajan?',
        options: [
          {
            id: 'a',
            label: 'Sebelum dipanaskan cair, sesudah dipanaskan membeku keras',
            sceneHint: 'Terbalik arahnya',
          },
          {
            id: 'b',
            label: 'Sebelum dipanaskan padat dan kaku, sesudah menerima kalor menjadi cair dan mengalir',
            sceneHint: 'Padat → cair karena kalor',
          },
          {
            id: 'c',
            label: 'Tetap padat meskipun dipanaskan terus-menerus',
            sceneHint: 'Mentega mudah meleleh saat dipanaskan',
          },
        ],
        correctId: 'b',
        successFeedback: 'Bagus! Mentega padat berubah menjadi cairan kuning keemasan setelah menerima kalor dari wajan.',
        hintFeedback: 'Bayangkan mentega saat pertama diletakkan di wajan lalu saat api kompor menyala.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 4: Dini berkata, "Es batu di dalam gelas mengecil dan air di gelas bertambah karena es batu berubah menjadi gas." Berdasarkan pengamatan, apakah pernyataan itu tepat?',
        options: [
          {
            id: 'a',
            label: 'Tepat, es batu langsung hilang menjadi uap',
            sceneHint: 'Air di gelas bertambah artinya ada cairan',
          },
          {
            id: 'b',
            label: 'Kurang tepat, bukti genangan air menunjukkan es mencair menjadi benda cair',
            sceneHint: 'Air bertambah sebagai bukti mencair',
          },
          {
            id: 'c',
            label: 'Kurang tepat, karena air berasal dari gelas yang bocor',
            sceneHint: 'Gelas kaca tidak bocor',
          },
        ],
        correctId: 'b',
        successFeedback: 'Jeli sekali! Bertambahnya air di dalam gelas membuktikan bahwa es batu mencair menjadi zat cair.',
        hintFeedback: 'Perhatikan buktinya: air di dalam gelas bertambah, bukan hilang!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 5: Kesimpulan ilmiah yang tepat mengenai mengapa es batu bisa mencair di suhu ruang (27°C) adalah ...',
        options: [
          {
            id: 'a',
            label: 'Suhu ruang lebih hangat dari es sehingga es menyerap kalor dan partikelnya bergerak lepas menjadi cair',
            sceneHint: 'Kalor masuk melepaskan ikatan partikel padat',
          },
          {
            id: 'b',
            label: 'Es batu melepaskan kalor sehingga partikelnya merapat',
            sceneHint: 'Partikel merapat terjadi saat membeku',
          },
          {
            id: 'c',
            label: 'Es batu berubah wujud tanpa pengaruh suhu atau kalor',
            sceneHint: 'Perubahan wujud selalu dipengaruhi kalor',
          },
        ],
        correctId: 'a',
        successFeedback: 'Penjelasan ilmiah yang sempurna! Penyerapan kalor membuat partikel es bergerak lebih bebas menjadi air.',
        hintFeedback: 'Ingat hubungan antara suhu ruang yang lebih hangat, aliran kalor, dan gerakan partikel!',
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
      {
        title: 'Air di dalam Cetakan Es',
        explanation: 'Air cair melepaskan panas ke freezer hingga suhunya di bawah 0°C dan berubah menjadi es padat.',
      },
      {
        title: 'Es Lilin yang Mengeras',
        explanation: 'Lilin cair yang didinginkan kembali mengeras menjadi lilin padat.',
      },
    ],
    scienceDetail:
      'Membeku adalah kebalikan mencair: zat cair melepaskan kalor sehingga suhunya turun dan partikelnya makin lambat bergerak. Pada titik beku, partikel tersusun rapat membentuk struktur padat. Air membeku pada 0°C, sedangkan lilin membeku pada suhu yang lebih rendah.',
    particleStory:
      'Partikel cair yang semula bebas bergeser kehilangan energi panas. Gerakannya melambat, jaraknya makin rapat, lalu partikel terkunci dalam susunan teratur sehingga zat menjadi padat dan bentuknya tetap.',
    keyFacts: [
      'Air membeku pada 0°C dan mengembang saat menjadi es sehingga es lebih ringan dari air.',
      'Membeku melepaskan kalor ke lingkungan yang lebih dingin.',
      'Titik beku suatu zat sama dengan titik lelehnya pada tekanan normal.',
    ],
    misconception: {
      myth: 'Air membeku karena freezer menambahkan "dingin" ke dalam air.',
      truth: 'Freezer menyerap panas dari air; saat air melepaskan cukup banyak kalor, air membeku.',
    },
    applications: [
      'Freezer dan kulkas untuk mengawetkan makanan dengan membekukan air di dalamnya.',
      'Pembuatan es batu, es krim, dan es lilin di industri makanan.',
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
        prompt: 'Simulasi Lab: Bekukan air di dalam wadah lab!',
        instruction: 'Turunkan suhu hingga -5°C atau lebih dingin supaya air berubah padat sempurna.',
        targetMin: -18,
        targetMax: -5,
        unit: '°C',
        successFeedback: 'Hebat! Di suhu -5°C ke bawah, air melepaskan panas dan membeku keras menjadi es.',
        hintFeedback: 'Air belum beku sempurna. Geser pengatur suhu ke arah kiri sampai -5°C atau lebih dingin!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 1: Ibu menuangkan adonan agar-agar hangat ke cetakan lalu membiarkannya dingin. Mengapa agar-agar bisa menjadi kenyal dan padat?',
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
      {
        kind: 'situation-choice',
        prompt: 'Soal 2: Apa perbedaan utama antara peristiwa membeku dan mencair?',
        options: [
          {
            id: 'a',
            label: 'Membeku mengubah cair menjadi padat (melepas kalor), sedangkan mencair mengubah padat menjadi cair (menyerap kalor)',
            sceneHint: 'Arah perubahan dan kalornya berlawanan',
          },
          {
            id: 'b',
            label: 'Membeku dan mencair sama-sama membutuhkan panas dari kompor',
            sceneHint: 'Membeku justru didinginkan',
          },
          {
            id: 'c',
            label: 'Membeku menghasilkan gas, sedangkan mencair menghasilkan es',
            sceneHint: 'Membeku menghasilkan zat padat',
          },
        ],
        correctId: 'a',
        successFeedback: 'Cerdas! Membeku dan mencair adalah dua proses yang saling berkebalikan.',
        hintFeedback: 'Bandingkan wujud awal dan akhir serta apakah panas dilepas atau diserap.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 3: Bima memasukkan sebotol air minum (20°C) ke dalam freezer (-12°C). Perubahan yang terjadi setelah air melepaskan kalor adalah ...',
        options: [
          {
            id: 'a',
            label: 'Air tetap cair namun warnanya berubah merah',
            sceneHint: 'Air murni membeku menjadi es bening/putih',
          },
          {
            id: 'b',
            label: 'Air berubah wujud menjadi es padat yang keras dan bentuknya tetap',
            sceneHint: 'Cair melepaskan kalor menjadi padat',
          },
          {
            id: 'c',
            label: 'Air menguap habis meninggalkan botol kosong',
            sceneHint: 'Freezer sangat dingin',
          },
        ],
        correctId: 'b',
        successFeedback: 'Benar! Setelah melepaskan kalor di freezer, air cair berubah menjadi balok es padat.',
        hintFeedback: 'Air berada di suhu -12°C (jauh di bawah 0°C). Wujud apa yang terbentuk?',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 4: Setelah lilin padam, cairan lilin di pinggir sumbu segera mengeras kembali. Pernyataan manakah yang sesuai dengan bukti pengamatan tersebut?',
        options: [
          {
            id: 'a',
            label: 'Cairan lilin membeku karena suhu di sekitarnya lebih dingin setelah api padam',
            sceneHint: 'Lilin cair melepaskan panas lalu mengeras',
          },
          {
            id: 'b',
            label: 'Lilin menyerap panas lampu kamar agar mengeras',
            sceneHint: 'Menyerap panas justru melelehkan lilin',
          },
          {
            id: 'c',
            label: 'Cairan lilin menyublim menjadi padat',
            sceneHint: 'Cair ke padat disebut membeku',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat sekali! Ketika api padam, lilin cair melepas panasnya dan membeku kembali menjadi padat.',
        hintFeedback: 'Ingat perubahan cair menjadi padat disebut apa dan kapan terjadi.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 5: Bagaimana bukti ilmiah menjelaskan bahwa partikel air berubah saat proses membeku?',
        options: [
          {
            id: 'a',
            label: 'Karena kalor dilepaskan, gerak partikel melambat lalu terkunci rapat dan teratur membentuk es padat',
            sceneHint: 'Partikel padat tersusun rapat dan bergetar di tempat',
          },
          {
            id: 'b',
            label: 'Partikel air menghilang sehingga hanya tersisa udara',
            sceneHint: 'Partikel tidak menghilang, hanya tersusun rapat',
          },
          {
            id: 'c',
            label: 'Partikel air melompat bebas ke segala arah seperti gas',
            sceneHint: 'Itu ciri-ciri partikel gas',
          },
        ],
        correctId: 'a',
        successFeedback: 'Penjelasan yang sangat akurat! Pelepasan kalor memperlambat gerak partikel hingga terkunci rapat menjadi padat.',
        hintFeedback: 'Ingat susunan partikel benda padat dibandingkan benda cair.',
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
      {
        title: 'Air di Kulit Tangan Mengering',
        explanation: 'Setelah mencuci tangan, air di kulit menyerap panas tubuh dan udara lalu menguap menjadi uap air.',
      },
      {
        title: 'Air di Dalam Panci Berkurang',
        explanation: 'Saat direbus, sebagian air menyerap panas kompor dan berubah menjadi uap yang keluar dari panci.',
      },
    ],
    scienceDetail:
      'Menguap terjadi saat zat cair menyerap kalor hingga partikelnya cukup energik untuk lepas dari permukaan menjadi gas. Penguapan dapat terjadi bahkan di bawah titik didih, misalnya baju basah yang kering di bawah matahari. Saat air mencapai 100°C pada tekanan normal, penguapan berlangsung cepat di seluruh bagian air dan disebut mendidih.',
    particleStory:
      'Partikel air yang semula saling bergeser di dalam wadah mendapat energi panas. Partikel yang paling banyak menerima panas bergerak sangat cepat dan lepas dari permukaan, lalu terbang bebas di udara sebagai uap air (gas).',
    keyFacts: [
      'Air mendidih pada 100°C di tekanan udara normal (1 atmosfer).',
      'Penguapan menyerap kalor, sehingga kulit terasa sejuk saat terkena alkohol atau parfum yang menguap.',
      'Penguapan dapat terjadi di suhu berapa pun, tetapi makin cepat bila suhu tinggi dan permukaan air luas.',
    ],
    misconception: {
      myth: 'Air hanya bisa menguap saat mendidih.',
      truth: 'Air dapat menguap pada suhu ruang, misalnya genangan air yang kering di bawah sinar matahari.',
    },
    applications: [
      'Menjemur pakaian dan mengeringkan rambut dengan hembusan udara hangat.',
      'Proses penyulingan (distilasi) untuk memisahkan air dari garam atau bahan lain.',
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
        prompt: 'Simulasi Lab: Buat air mendidih dan menghasilkan banyak uap!',
        instruction: 'Naikkan suhu pemanas sampai 95°C – 110°C agar gelembung dan uap muncul deras.',
        targetMin: 95,
        targetMax: 110,
        unit: '°C',
        successFeedback: 'Keren! Di suhu dekat 100°C, air menyerap banyak panas dan cepat berubah menjadi gas.',
        hintFeedback: 'Airnya masih hangat saja. Naikkan terus hingga mendekati 100°C!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 1: Setelah hujan reda, genangan air di halaman sekolah lama-lama habis saat matahari bersinar terik. Ke mana perginya air itu?',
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
      {
        kind: 'situation-choice',
        prompt: 'Soal 2: Bandingkan menjemur pakaian basah dengan merebus air di panci hingga berkurang. Apa persamaan keduanya?',
        options: [
          {
            id: 'a',
            label: 'Keduanya merupakan proses menguap dari cair menjadi gas karena menyerap kalor',
            sceneHint: 'Sama-sama penguapan akibat menerima panas',
          },
          {
            id: 'b',
            label: 'Keduanya hanya terjadi pada suhu 0°C',
            sceneHint: 'Penguapan terjadi karena panas masuk',
          },
          {
            id: 'c',
            label: 'Menjemur baju adalah membeku sedangkan merebus adalah menyublim',
            sceneHint: 'Keduanya sama-sama melibatkan air cair menjadi uap gas',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat! Keduanya sama-sama mengubah air cair menjadi uap air setelah menyerap kalor.',
        hintFeedback: 'Lihat persamaan wujud awal (air) dan wujud akhirnya (uap gas).',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 3: Apa yang terjadi pada volume air di dalam panci terbuka sebelum dan sesudah dipanaskan lama hingga mendidih?',
        options: [
          {
            id: 'a',
            label: 'Volume air bertambah banyak karena udara masuk ke panci',
            sceneHint: 'Air yang menguap keluar ke udara',
          },
          {
            id: 'b',
            label: 'Volume air berkurang karena sebagian air menyerap kalor dan berubah menjadi uap gas',
            sceneHint: 'Sebagian air keluar sebagai uap',
          },
          {
            id: 'c',
            label: 'Volume air sama persis dan tidak ada uap yang keluar',
            sceneHint: 'Air mendidih selalu menghasilkan uap',
          },
        ],
        correctId: 'b',
        successFeedback: 'Benar! Air berkurang karena menerima kalor terus-menerus dan berubah menjadi uap gas.',
        hintFeedback: 'Ingat ke mana air yang menjadi kepulan uap di atas panci pergi.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 4: Saat meneteskan parfum di punggung tangan, kulit terasa sejuk dan parfum cepat menghilang. Bukti pengamatan tersebut menunjukkan bahwa ...',
        options: [
          {
            id: 'a',
            label: 'Cairan parfum menyerap panas dari kulit kita untuk menguap menjadi gas harum',
            sceneHint: 'Menguap menyerap kalor dari tangan sehingga terasa sejuk',
          },
          {
            id: 'b',
            label: 'Cairan parfum membeku di atas kulit tangan',
            sceneHint: 'Kulit tangan hangat dan parfum menghilang menjadi gas',
          },
          {
            id: 'c',
            label: 'Parfum menghilang karena melepaskan panas ke kulit',
            sceneHint: 'Jika melepaskan panas, kulit terasa hangat',
          },
        ],
        correctId: 'a',
        successFeedback: 'Analisismu hebat! Parfum menyerap panas kulit untuk menguap sehingga tangan terasa sejuk.',
        hintFeedback: 'Mengapa kulit terasa dingin saat parfum menguap? Karena panas kulit diserap parfum!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 5: Mengapa air laut bisa berubah menjadi uap air pembentuk awan di langit? Penjelasan ilmiahnya adalah ...',
        options: [
          {
            id: 'a',
            label: 'Panas matahari menyinari permukaan laut sehingga molekul air menyerap kalor dan terlepas ke udara sebagai gas',
            sceneHint: 'Penguapan air laut terjadi karena energi panas matahari',
          },
          {
            id: 'b',
            label: 'Air laut membeku di dasar laut lalu terbang ke langit',
            sceneHint: 'Air naik ke langit dalam bentuk uap gas',
          },
          {
            id: 'c',
            label: 'Angin mendorong air laut membeku menjadi batu es',
            sceneHint: 'Pembentukan awan diawali penguapan',
          },
        ],
        correctId: 'a',
        successFeedback: 'Luar biasa! Kamu berhasil membuktikan proses siklus penguapan secara ilmiah.',
        hintFeedback: 'Pikirkan sumber panas alami yang memanaskan air laut setiap hari.',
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
      {
        title: 'Kaca Mobil Berembun di Pagi Hari',
        explanation: 'Uap air hangat di dalam mobil melepas panas saat menyentuh kaca dingin lalu menjadi titik-titik air.',
      },
      {
        title: 'Tutup Panci Berair',
        explanation: 'Uap air panas dari masakan naik, menyentuh tutup panci yang lebih dingin, lalu mengembun menjadi tetesan air.',
      },
    ],
    scienceDetail:
      'Mengembun adalah perubahan gas menjadi cair karena gas melepaskan kalor saat bersentuhan dengan permukaan yang lebih dingin. Uap air di udara berubah menjadi titik-titik air pada kaca, gelas, atau daun yang suhunya lebih rendah.',
    particleStory:
      'Partikel uap air yang melayang bebas kehilangan energi panas ketika menyentuh permukaan dingin. Gerakannya melambat, jaraknya merapat, dan partikel saling berkumpul membentuk titik-titik air cair.',
    keyFacts: [
      'Mengembun melepaskan kalor ke permukaan yang lebih dingin.',
      'Udara mengandung uap air yang tidak terlihat; embun membuktikan keberadaannya.',
      'Titik embun adalah suhu saat uap air mulai mengembun di permukaan.',
    ],
    misconception: {
      myth: 'Titik air di luar gelas es berasal dari es yang merembes menembus kaca.',
      truth: 'Titik air berasal dari uap air di udara yang mengembun saat menyentuh dinding gelas yang dingin.',
    },
    applications: [
      'Proses penyulingan air minum dan pemisahan uap di industri.',
      'Cara kerja dehumidifier (pengering udara) yang menangkap uap air menjadi cairan.',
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
        prompt: 'Simulasi Lab: Munculkan butiran embun di dinding luar teko kaca!',
        instruction: 'Dinginkan suhu isi teko hingga 8°C atau lebih rendah.',
        targetMin: 0,
        targetMax: 8,
        unit: '°C',
        successFeedback: 'Mantap! Dinding kaca yang dingin menangkap uap air di udara menjadi butiran embun.',
        hintFeedback: 'Teko masih kurang dingin. Turunkan suhunya sampai 8°C atau lebih rendah!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 1: Di pagi hari yang sejuk, kaca jendela mobil bagian dalam kadang berair/berkabut. Dari mana asal air itu?',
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
      {
        kind: 'situation-choice',
        prompt: 'Soal 2: Bandingkan peristiwa mengembun dengan menguap. Apa perbedaan utama kedua proses tersebut?',
        options: [
          {
            id: 'a',
            label: 'Mengembun mengubah gas menjadi cair (melepas panas), sedangkan menguap mengubah cair menjadi gas (menyerap panas)',
            sceneHint: 'Keduanya berlawanan wujud dan arah kalornya',
          },
          {
            id: 'b',
            label: 'Mengembun dan menguap sama-sama mengubah benda padat menjadi cair',
            sceneHint: 'Mengembun melibatkan gas dan cair',
          },
          {
            id: 'c',
            label: 'Mengembun membutuhkan api kompor, sedangkan menguap membutuhkan es batu',
            sceneHint: 'Justru kebalikannya',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat sekali! Mengembun dan menguap saling berkebalikan antara wujud gas dan cair.',
        hintFeedback: 'Perhatikan wujud awal dan akhir masing-masing proses.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 3: Bagaimana kondisi dinding luar gelas sebelum dan sesudah diisi es batu dingin?',
        options: [
          {
            id: 'a',
            label: 'Sebelum diisi es kering, sesudah diisi es menjadi basah oleh titik-titik air embun',
            sceneHint: 'Uap air udara melepaskan kalor di kaca dingin',
          },
          {
            id: 'b',
            label: 'Dinding gelas selalu berair walaupun diisi air panas maupun dingin',
            sceneHint: 'Embun terbentuk di permukaan dingin',
          },
          {
            id: 'c',
            label: 'Es batu keluar menembus dinding gelas kaca',
            sceneHint: 'Kaca tidak tembus air',
          },
        ],
        correctId: 'a',
        successFeedback: 'Benar! Setelah diisi es, permukaan luar gelas mendingin dan membuat uap air di udara mengembun.',
        hintFeedback: 'Coba bayangkan bagian luar gelas kaca sebelum dan sesudah ada es batu di dalamnya.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 4: Saat tutup panci berisi sup panas dibuka, tampak banyak tetesan air di bagian bawah tutup panci. Pernyataan pengamatan yang tepat adalah ...',
        options: [
          {
            id: 'a',
            label: 'Uap sup panas naik mengenai tutup panci yang lebih dingin lalu mengembun menjadi titik air',
            sceneHint: 'Gas uap air berubah menjadi titik air saat menyentuh tutup panci',
          },
          {
            id: 'b',
            label: 'Tutup panci logam mencair menjadi air',
            sceneHint: 'Logam tidak mencair pada suhu masakan',
          },
          {
            id: 'c',
            label: 'Air masuk dari luar panci yang tertutup rapat',
            sceneHint: 'Air berasal dari uap di dalam panci',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat! Uap panas melepaskan kalor saat menempel di tutup panci yang lebih sejuk dan membentuk embun.',
        hintFeedback: 'Lihat bagian bawah tutup panci yang bersentuhan dengan uap air panas.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 5: Mengapa di pagi hari sering muncul titik-titik air di permukaan daun meskipun malamnya tidak turun hujan?',
        options: [
          {
            id: 'a',
            label: 'Udara malam yang dingin membuat uap air di atmosfer melepaskan kalor dan mengembun di daun',
            sceneHint: 'Uap air di udara berubah jadi embun cair di permukaan daun yang sejuk',
          },
          {
            id: 'b',
            label: 'Daun pohon membekukan air hujan dari siang kemarin',
            sceneHint: 'Embun berbentuk cair, bukan es beku',
          },
          {
            id: 'c',
            label: 'Tanah menguapkan batu menjadi air di daun',
            sceneHint: 'Batu tidak menguap menjadi embun',
          },
        ],
        correctId: 'a',
        successFeedback: 'Penjelasan ilmiah yang hebat! Embun pagi terbentuk dari uap air di udara yang mengembun.',
        hintFeedback: 'Ingat suhu udara pada dini hari yang sejuk bertemu uap air di udara.',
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
      {
        title: 'Pewangi Ruangan Padat Menghilang',
        explanation: 'Pewangi ruangan padat mengecil perlahan karena partikelnya langsung menjadi gas beraroma tanpa menjadi cair.',
      },
      {
        title: 'Es Kering yang Menyusut di Wadah',
        explanation: 'Es kering yang dibiarkan di wadah terbuka makin kecil dan habis tanpa meninggalkan air di dasar wadah.',
      },
    ],
    scienceDetail:
      'Menyublim adalah perubahan padat menjadi gas tanpa melalui wujud cair. Peristiwa ini terjadi pada zat yang memiliki tekanan uap cukup tinggi pada suhu tertentu, seperti kapur barus dan es kering (karbon dioksida padat). Zat menyerap kalor dari lingkungan.',
    particleStory:
      'Partikel padat di permukaan zat menyerap panas dari udara. Energi itu cukup untuk melepaskan partikel dari ikatannya tanpa meleleh, sehingga partikel langsung melompat ke udara menjadi gas.',
    keyFacts: [
      'Kapur barus dan es kering menyublim tanpa meninggalkan cairan.',
      'Menyublim menyerap kalor dari lingkungan sehingga zat terasa mendingin.',
      'Es kering adalah karbon dioksida padat dengan suhu sekitar -78°C.',
    ],
    misconception: {
      myth: 'Kapur barus di lemari mencair lalu menguap sehingga baju basah.',
      truth: 'Kapur barus menyublim langsung dari padat ke gas sehingga tidak ada cairan yang membasahi baju.',
    },
    applications: [
      'Pengharum ruangan padat dan kamper untuk mengusir serangga.',
      'Es kering untuk efek kabut panggung dan pengiriman makanan beku.',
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
        prompt: 'Simulasi Lab: Buat kapur barus menyublim dengan cepat tanpa mencair!',
        instruction: 'Atur kehangatan ruangan ke 42°C atau lebih agar uap harum memenuhi sungkup kaca.',
        targetMin: 42,
        targetMax: 60,
        unit: '°C',
        successFeedback: 'Luar biasa! Tidak ada air sedikit pun di piring—padat langsung melompat jadi gas!',
        hintFeedback: 'Suasananya masih agak sejuk. Naikkan pengatur hangat sampai 42°C atau lebih!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 1: Mengapa setelah sebulan di lemari pakaian, kapur barus menghilang namun baju tidak basah?',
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
      {
        kind: 'situation-choice',
        prompt: 'Soal 2: Apa perbedaan proses menyublim (seperti kapur barus) dengan proses mencair (seperti es batu)?',
        options: [
          {
            id: 'a',
            label: 'Menyublim mengubah padat langsung menjadi gas, sedangkan mencair mengubah padat menjadi cair',
            sceneHint: 'Menyublim melewati wujud cair langsung menjadi gas',
          },
          {
            id: 'b',
            label: 'Menyublim mengubah cair menjadi padat, sedangkan mencair mengubah gas menjadi cair',
            sceneHint: 'Keduanya sama-sama dimulai dari benda padat',
          },
          {
            id: 'c',
            label: 'Menyublim tidak memerlukan panas, sedangkan mencair selalu membutuhkan freezer',
            sceneHint: 'Baik menyublim maupun mencair sama-sama menyerap kalor',
          },
        ],
        correctId: 'a',
        successFeedback: 'Benar! Keduanya sama-sama menyerap panas, bedanya menyublim langsung menghasilkan gas.',
        hintFeedback: 'Bandingkan hasil akhir kapur barus (gas) dengan hasil akhir es batu (air cair).',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 3: Bagaimana perubahan ukuran pewangi ruangan padat yang diletakkan di depan kipas angin hangat sebelum dan sesudah menerima kalor?',
        options: [
          {
            id: 'a',
            label: 'Semula padat dan besar, setelah menerima kalor menyusut mengecil karena partikelnya berubah menjadi gas harum',
            sceneHint: 'Padat menyublim langsung menjadi gas',
          },
          {
            id: 'b',
            label: 'Semula cair lalu membeku membesar dua kali lipat',
            sceneHint: 'Pewangi padat justru mengecil habis',
          },
          {
            id: 'c',
            label: 'Berubah menjadi bongkahan es berair',
            sceneHint: 'Pewangi menyublim tidak membasahi meja',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat! Pewangi padat menyusut karena partikelnya terlepas ke udara menjadi gas beraroma wangi.',
        hintFeedback: 'Amati ukuran pewangi padat dari minggu ke minggu saat terus mengeluarkan bau wangi.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 4: Di panggung pertunjukan, es kering (dry ice) mengeluarkan kabut putih tebal tanpa meninggalkan genangan air di lantai. Bukti ini menandakan ...',
        options: [
          {
            id: 'a',
            label: 'Es kering mengalami penyubliman dari padat langsung menjadi gas',
            sceneHint: 'Tidak ada cairan tersisa di lantai',
          },
          {
            id: 'b',
            label: 'Es kering mencair lalu menguap dengan mesin pompa',
            sceneHint: 'Dry ice tidak membentuk genangan air cair',
          },
          {
            id: 'c',
            label: 'Es kering membeku menjadi salju cair',
            sceneHint: 'Tidak ada istilah salju cair dari gas',
          },
        ],
        correctId: 'a',
        successFeedback: 'Cerdas! Ketiadaan genangan air di lantai adalah bukti nyata terjadinya peristiwa menyublim.',
        hintFeedback: 'Perhatikan fakta tidak adanya genangan air cair di sekitar dry ice.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 5: Mengapa ruangan menjadi harum saat kapur barus menyublim? Kesimpulan ilmiah yang tepat adalah ...',
        options: [
          {
            id: 'a',
            label: 'Partikel kapur barus padat menyerap kalor sehingga terlepas langsung menjadi gas dan menyebar ke seluruh ruangan',
            sceneHint: 'Partikel gas bergerak bebas memenuhi seluruh ruang',
          },
          {
            id: 'b',
            label: 'Partikel kapur barus meleleh di lantai lalu naik ke hidung',
            sceneHint: 'Kapur barus tidak meleleh menjadi cair',
          },
          {
            id: 'c',
            label: 'Kapur barus melepaskan kalor hingga membeku menjadi aroma',
            sceneHint: 'Menyublim memerlukan penyerapan kalor',
          },
        ],
        correctId: 'a',
        successFeedback: 'Kesimpulan yang sempurna! Gas menyebar ke seluruh ruang sehingga aromanya bisa kita cium.',
        hintFeedback: 'Ingat sifat partikel gas yang selalu bergerak bebas mengisi seluruh ruangan.',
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
      {
        title: 'Embun Beku di Rumput Pagi Hari',
        explanation: 'Uap air di udara yang sangat dingin melepaskan panas dan langsung menempel sebagai kristal embun beku di rumput.',
      },
      {
        title: 'Lapisan Es pada Kaca Jendela',
        explanation: 'Uap air di dalam ruangan menyentuh kaca jendela yang sangat dingin lalu langsung membentuk kristal es.',
      },
    ],
    scienceDetail:
      'Mengkristal (deposisi) adalah perubahan gas menjadi padat tanpa melalui wujud cair. Peristiwa ini terjadi saat gas melepaskan kalor secara cepat ke lingkungan yang sangat dingin, sehingga partikel langsung tersusun menjadi kristal. Contohnya pembentukan bunga es dan salju.',
    particleStory:
      'Partikel gas yang bergerak bebas kehilangan energi panas dengan cepat saat bersentuhan dengan suhu sangat dingin. Partikel langsung melekat dan tersusun rapi membentuk susunan kristal padat.',
    keyFacts: [
      'Mengkristal adalah kebalikan menyublim.',
      'Salju dan bunga es terbentuk langsung dari uap air tanpa melalui fase cair.',
      'Bentuk kristal salju umumnya bersudut enam karena susunan partikel air yang teratur.',
    ],
    misconception: {
      myth: 'Salju terbentuk dari hujan yang membeku menjadi es.',
      truth: 'Salju terbentuk langsung dari uap air di awan yang sangat dingin melalui proses mengkristal.',
    },
    applications: [
      'Pembentukan bunga es di freezer untuk menjaga suhu dingin.',
      'Pembuatan kristal salju buatan dan pemurnian zat melalui kristalisasi di laboratorium.',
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
        prompt: 'Simulasi Lab: Tumbuhkan bunga kristal dari uap di pelat dingin!',
        instruction: 'Turunkan suhu pelat pendingin ke -8°C atau lebih dingin.',
        targetMin: -20,
        targetMax: -8,
        unit: '°C',
        successFeedback: 'Menakjubkan! Gas langsung berubah menjadi kristal padat yang berkilau!',
        hintFeedback: 'Pelat atas masih kurang dingin untuk membentuk kristal lebat. Turunkan hingga -8°C atau lebih dingin!',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 1: Di dalam freezer kulkas yang jarang dibersihkan, muncul lapisan bunga es putih seperti salju halus. Proses apakah itu?',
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
      {
        kind: 'situation-choice',
        prompt: 'Soal 2: Bandingkan peristiwa mengkristal dengan menyublim. Apa perbedaan keduanya?',
        options: [
          {
            id: 'a',
            label: 'Mengkristal mengubah gas langsung menjadi padat (melepas kalor), sedangkan menyublim mengubah padat langsung menjadi gas (menyerap kalor)',
            sceneHint: 'Keduanya saling berlawanan antara gas dan padat',
          },
          {
            id: 'b',
            label: 'Mengkristal dan menyublim sama-sama menghasilkan cairan bening',
            sceneHint: 'Keduanya melewati fase cair tanpa menghasilkan cairan',
          },
          {
            id: 'c',
            label: 'Mengkristal terjadi di tempat panas, sedangkan menyublim hanya di salju',
            sceneHint: 'Mengkristal justru membutuhkan pendinginan ekstrem',
          },
        ],
        correctId: 'a',
        successFeedback: 'Hebat! Mengkristal dan menyublim adalah pasangan perubahan wujud yang saling berkebalikan.',
        hintFeedback: 'Ingat wujud awal dan akhir masing-masing serta suhu terjadinya.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 3: Bagaimana kondisi uap air di awan sebelum dan sesudah melepaskan kalor secara cepat di langit yang sangat dingin (-15°C)?',
        options: [
          {
            id: 'a',
            label: 'Semula berupa gas uap air, setelah melepaskan kalor langsung berubah menjadi kristal salju padat',
            sceneHint: 'Gas → padat secara langsung',
          },
          {
            id: 'b',
            label: 'Semula es batu padat lalu mencair menjadi kabut panas',
            sceneHint: 'Di langit dingin uap air melepas panas',
          },
          {
            id: 'c',
            label: 'Tetap menjadi gas selamanya tanpa berubah bentuk',
            sceneHint: 'Pada suhu -15°C uap air langsung membeku jadi kristal salju',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat! Pelepasan kalor yang cepat mengubah uap air di awan menjadi kepingan salju bersudut enam.',
        hintFeedback: 'Ingat perubahan gas menjadi padat akibat suhu yang sangat dingin.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 4: Petani garam tradisional menjemur air laut hingga terbentuk kristal garam, sedangkan di dinding freezer muncul bunga es dari uap udara. Manakah yang merupakan contoh mengkristal dari gas ke padat?',
        options: [
          {
            id: 'a',
            label: 'Terbentuknya bunga es dari uap air di dinding freezer yang sangat dingin',
            sceneHint: 'Bunga es berasal dari gas uap air yang langsung memadat',
          },
          {
            id: 'b',
            label: 'Mengalirnya air sungai ke laut',
            sceneHint: 'Bukan perubahan wujud gas ke padat',
          },
          {
            id: 'c',
            label: 'Melelehnya es krim di terik matahari',
            sceneHint: 'Itu peristiwa mencair',
          },
        ],
        correctId: 'a',
        successFeedback: 'Tepat sekali! Bunga es terbentuk langsung dari gas uap air di udara freezer yang melepaskan kalor.',
        hintFeedback: 'Cari proses yang berawal dari gas uap air dan berakhir menjadi kristal padat.',
      },
      {
        kind: 'situation-choice',
        prompt: 'Soal 5: Kesimpulan ilmiah terbaik untuk menjelaskan proses terbentuknya salju atau embun beku (frost) di alam adalah ...',
        options: [
          {
            id: 'a',
            label: 'Uap air di udara melepaskan kalor dalam jumlah besar ke lingkungan super dingin sehingga partikelnya langsung tersusun rapat menjadi kristal padat',
            sceneHint: 'Mengkristal terjadi tanpa melewati fase cair terlebih dahulu',
          },
          {
            id: 'b',
            label: 'Salju adalah kapur barus yang jatuh dari gunung berapi',
            sceneHint: 'Salju terbentuk dari uap air di atmosfer',
          },
          {
            id: 'c',
            label: 'Uap air menyerap panas matahari agar mengeras menjadi kristal',
            sceneHint: 'Kristal terbentuk saat panas dilepaskan ke udara dingin',
          },
        ],
        correctId: 'a',
        successFeedback: 'Luar biasa! Kamu sudah menguasai konsep mengkristal secara ilmiah dari bukti hingga kesimpulan.',
        hintFeedback: 'Hubungkan suhu super dingin, pelepasan kalor, dan susunan partikel kristal padat.',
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

