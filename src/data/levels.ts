import { LevelId, LevelMeta, LevelProgress } from '../types/game';

export const INITIAL_PROGRESS: LevelProgress = {
  l1FoundCrumbs: false,
  l1PeekedSofa: false,
  l1ReadReceipt: false,
  l1BoxLifted: false,
  l2CheckedLaptop: false,
  l2CheckedStorybook: false,
  l2PeekedUnderBed: false,
  l2SequenceSolved: false,
  l3CheckedTable: false,
  l3DropletsFound: [],
  l3FridgeOpened: false,
  l4CheckedMudPrints: false,
  l4PeekedBush: false,
  l4BasketMoved: false,
  l5CheckedFlatTire: false,
  l5PeekedBikeRack: false,
  l5BoxMoved: false,
  l6CheckedBookmark: false,
  l6PeekedBeanbag: false,
  l6BookColorsTapped: [],
  l6SecretOpen: false,
  l7CheckedSink: false,
  l7BubblesFound: [],
  l7TowelsMoved: false,
  l8CheckedRaceCar: false,
  l8TentOpened: false,
  l8ChestOpened: false,
  l9CheckedAlbum: false,
  l9PetalsFound: [],
  l9SequenceSolved: false,
  l9BasketOpened: false,
};

export const CHAPTERS: { id: 1 | 2 | 3; title: string; subtitle: string; levels: LevelId[] }[] = [
  { id: 1, title: 'Bab 1', subtitle: 'Dalam Rumah', levels: [1, 2, 3] },
  { id: 2, title: 'Bab 2', subtitle: 'Sekitar Rumah', levels: [4, 5, 6] },
  { id: 3, title: 'Bab 3', subtitle: 'Petualangan Seru', levels: [7, 8, 9] },
];

export const LEVELS: Record<LevelId, LevelMeta> = {
  1: {
    id: 1,
    chapter: 1,
    roomName: 'Ruang Tamu',
    caseTitle: 'Misteri Kunci Motor Ayah',
    shortDesc: 'Ikuti remah biskuit, intip kolong sofa, dan cek kotak martabak dekat TV!',
    targetItemName: 'Kunci Motor Ayah',
    introSpeaker: 'bunda',
    introName: 'Bunda Nia',
    introText: 'Ayah mau beli sayur sebentar, tapi kunci motornya hilang di ruang tamu! Yuk bantu Ayah cari, Nak!',
    totalSteps: 4,
    sticker: {
      id: 1,
      title: 'Detektif Mata Elang',
      subtitle: 'Penemu Kunci Motor Ayah',
      levelName: 'Level 1 · Ruang Tamu',
      colorBg: '#FEF3C7',
      colorRing: '#F59E0B',
    },
  },
  2: {
    id: 2,
    chapter: 1,
    roomName: 'Kamar Tidur',
    caseTitle: 'Kacamata Baca Ayah',
    shortDesc: 'Susun urutan kegiatan Ayah tadi malam untuk menemukan kacamata bacanya!',
    targetItemName: 'Kacamata Baca Ayah',
    introSpeaker: 'ayah',
    introName: 'Ayah Ismail',
    introText: 'Waduh, semua jadi agak buram nih! Kacamata baca Ayah tertinggal di kamar tidur. Bisa bantu cari?',
    totalSteps: 3,
    sticker: {
      id: 2,
      title: 'Detektif Bintang Ingatan',
      subtitle: 'Ahli Urutan Cerita Ayah',
      levelName: 'Level 2 · Kamar Tidur',
      colorBg: '#E0F2FE',
      colorRing: '#0284C7',
    },
  },
  3: {
    id: 3,
    chapter: 1,
    roomName: 'Dapur',
    caseTitle: 'Bekal Piknik Tertukar',
    shortDesc: 'Ikuti jejak tetesan air dari meja makan hingga ke kulkas untuk mencari bekal biru Ayah!',
    targetItemName: 'Kotak Bekal Biru Ayah',
    introSpeaker: 'bunda',
    introName: 'Bunda Nia',
    introText: 'Kita mau berangkat piknik, tapi kotak bekal warna biru milik Ayah tidak ada di meja makan! Ke mana ya?',
    totalSteps: 3,
    sticker: {
      id: 3,
      title: 'Detektif Jejak Kilau',
      subtitle: 'Penyelamat Piknik Keluarga',
      levelName: 'Level 3 · Dapur',
      colorBg: '#DCFCE7',
      colorRing: '#16A34A',
    },
  },
  4: {
    id: 4,
    chapter: 2,
    roomName: 'Teras & Halaman',
    caseTitle: 'Topi Berkebun Ayah',
    shortDesc: 'Telusuri jejak tanah basah dan intip balik semak bunga untuk menemukan topi jerami Ayah!',
    targetItemName: 'Topi Jerami Ayah',
    introSpeaker: 'ayah',
    introName: 'Ayah Ismail',
    introText: 'Matahari pagi cerah sekali! Ayah mau menyiram tanaman di halaman, tapi topi jerami kesayangan Ayah hilang!',
    totalSteps: 3,
    sticker: {
      id: 4,
      title: 'Detektif Taman Ceria',
      subtitle: 'Penemu Topi Berkebun',
      levelName: 'Level 4 · Teras & Halaman',
      colorBg: '#FEF9C3',
      colorRing: '#CA8A04',
    },
  },
  5: {
    id: 5,
    chapter: 2,
    roomName: 'Garasi Sepeda',
    caseTitle: 'Pompa Ban Sepeda',
    shortDesc: 'Periksa ban sepeda kempes, intip kolong rak, dan geser kardus untuk menemukan pompa ban!',
    targetItemName: 'Pompa Ban Mini Ayah',
    introSpeaker: 'ayah',
    introName: 'Ayah Ismail',
    introText: 'Ayo kita gowes pagi! Eh, ban sepeda Razeline agak kempes nih. Di mana ya Ayah menaruh pompa ban mini?',
    totalSteps: 3,
    sticker: {
      id: 5,
      title: 'Detektif Mekanik Cilik',
      subtitle: 'Penyelamat Sepeda Pagi',
      levelName: 'Level 5 · Garasi Sepeda',
      colorBg: '#FFEDD5',
      colorRing: '#EA580C',
    },
  },
  6: {
    id: 6,
    chapter: 2,
    roomName: 'Ruang Belajar',
    caseTitle: 'Buku Resep Rahasia',
    shortDesc: 'Temukan kode warna buku di belakang beanbag untuk membuka rak buku resep rahasia!',
    targetItemName: 'Buku Resep Keluarga',
    introSpeaker: 'bunda',
    introName: 'Bunda Nia',
    introText: 'Sore ini Ayah dan Bunda mau bikin kue bolu pandan! Tapi Buku Resep Rahasia keluarga terselip di ruang belajar.',
    totalSteps: 3,
    sticker: {
      id: 6,
      title: 'Detektif Kutubuku',
      subtitle: 'Penjaga Resep Keluarga',
      levelName: 'Level 6 · Ruang Belajar',
      colorBg: '#F3E8FF',
      colorRing: '#9333EA',
    },
  },
  7: {
    id: 7,
    chapter: 3,
    roomName: 'Ruang Cuci',
    caseTitle: 'Jam Tangan Ayah',
    shortDesc: 'Ikuti 3 jejak busa sabun dari wastafel hingga ke keranjang handuk untuk mencari jam tangan Ayah!',
    targetItemName: 'Jam Tangan Biru Ayah',
    introSpeaker: 'ayah',
    introName: 'Ayah Ismail',
    introText: 'Tadi Ayah melepas jam tangan biru waktu cuci tangan biar tidak basah, sekarang kok tidak ada di dekat wastafel ya?',
    totalSteps: 3,
    sticker: {
      id: 7,
      title: 'Detektif Kilau Sabun',
      subtitle: 'Penemu Jam Tangan Ayah',
      levelName: 'Level 7 · Ruang Cuci',
      colorBg: '#CFFAFE',
      colorRing: '#0891B2',
    },
  },
  8: {
    id: 8,
    chapter: 3,
    roomName: 'Ruang Bermain',
    caseTitle: 'Remote Mobil Balap',
    shortDesc: 'Periksa mobil balap merah, intip tenda mainan, dan buka peti harta karun bersama!',
    targetItemName: 'Remote Mobil Balap',
    introSpeaker: 'ayah',
    introName: 'Ayah Ismail',
    introText: 'Mobil balap merah sudah siap di garis start! Tapi remote kontrolnya sembunyi di mana ya di ruang bermain?',
    totalSteps: 3,
    sticker: {
      id: 8,
      title: 'Detektif Tenda Ajaib',
      subtitle: 'Juara Balap Keluarga',
      levelName: 'Level 8 · Ruang Bermain',
      colorBg: '#FCE7F3',
      colorRing: '#DB2777',
    },
  },
  9: {
    id: 9,
    chapter: 3,
    roomName: 'Taman Piknik',
    caseTitle: 'Kamera Kenangan Ayah',
    shortDesc: 'Misi Final! Ikuti kelopak bunga dan susun urutan piknik untuk menemukan kamera foto keluarga!',
    targetItemName: 'Kamera Foto Keluarga',
    introSpeaker: 'bunda',
    introName: 'Bunda Nia',
    introText: 'Wah, taman pikniknya indah sekali! Ayo kita berfoto bersama—tapi kamera foto Ayah tertinggal di mana ya?',
    totalSteps: 4,
    sticker: {
      id: 9,
      title: 'Master Detektif Kecil',
      subtitle: 'Penjaga Kenangan Keluarga',
      levelName: 'Level 9 · Taman Piknik',
      colorBg: '#FEF3C7',
      colorRing: '#D97706',
    },
  },
};

export const LEVEL_ORDER: LevelId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function getLevelStepCount(levelId: LevelId, progress: LevelProgress): number {
  switch (levelId) {
    case 1:
      return (
        (progress.l1FoundCrumbs ? 1 : 0) +
        (progress.l1PeekedSofa ? 1 : 0) +
        (progress.l1ReadReceipt ? 1 : 0) +
        (progress.l1BoxLifted ? 1 : 0)
      );
    case 2:
      return (
        (progress.l2CheckedLaptop ? 1 : 0) +
        (progress.l2CheckedStorybook || progress.l2PeekedUnderBed ? 1 : 0) +
        (progress.l2SequenceSolved ? 1 : 0)
      );
    case 3:
      return (
        (progress.l3CheckedTable ? 1 : 0) +
        (progress.l3DropletsFound.length >= 3 ? 1 : 0) +
        (progress.l3FridgeOpened ? 1 : 0)
      );
    case 4:
      return (
        (progress.l4CheckedMudPrints ? 1 : 0) +
        (progress.l4PeekedBush ? 1 : 0) +
        (progress.l4BasketMoved ? 1 : 0)
      );
    case 5:
      return (
        (progress.l5CheckedFlatTire ? 1 : 0) +
        (progress.l5PeekedBikeRack ? 1 : 0) +
        (progress.l5BoxMoved ? 1 : 0)
      );
    case 6:
      return (
        (progress.l6CheckedBookmark ? 1 : 0) +
        (progress.l6PeekedBeanbag ? 1 : 0) +
        (progress.l6SecretOpen ? 1 : 0)
      );
    case 7:
      return (
        (progress.l7CheckedSink ? 1 : 0) +
        (progress.l7BubblesFound.length >= 3 ? 1 : 0) +
        (progress.l7TowelsMoved ? 1 : 0)
      );
    case 8:
      return (
        (progress.l8CheckedRaceCar ? 1 : 0) +
        (progress.l8TentOpened ? 1 : 0) +
        (progress.l8ChestOpened ? 1 : 0)
      );
    case 9:
      return (
        (progress.l9CheckedAlbum ? 1 : 0) +
        (progress.l9PetalsFound.length >= 3 ? 1 : 0) +
        (progress.l9SequenceSolved ? 1 : 0) +
        (progress.l9BasketOpened ? 1 : 0)
      );
  }
}

/**
 * Context-aware friendly hint from Ayah Ismail for all 9 levels!
 */
export function getAyahHint(levelId: LevelId, progress: LevelProgress): string {
  if (levelId === 1) {
    if (!progress.l1FoundCrumbs) {
      return 'Tadi Ayah sempat ngemil biskuit di meja ruang tamu. Coba pakai POV Kak Razetta untuk periksa remah biskuit di meja ya!';
    }
    if (!progress.l1PeekedSofa) {
      return 'Seingat Ayah, ada kertas struk yang jatuh ke kolong sofa. Coba ganti ke POV Razeline untuk mengintip kolong sofa!';
    }
    if (!progress.l1ReadReceipt) {
      return 'Kertas struknya sudah ketemu kan? Yuk ganti ke POV Kak Razetta dan baca tulisan di struk martabak pakai kaca pembesar!';
    }
    if (!progress.l1BoxLifted) {
      return 'Aha! Ayah menaruh kotak martabak manis di dekat meja TV! Coba klik untuk mengangkat kotak martabaknya!';
    }
    return 'Itu dia kunci motor Ayah berkilau di meja TV! Ayo diklik supaya Ayah bisa ambil!';
  }

  if (levelId === 2) {
    if (!progress.l2CheckedLaptop) {
      return 'Tadi malam Ayah masih pakai kacamata waktu mengetik di laptop meja belajar. Coba periksa laptopnya pakai POV Kak Razetta!';
    }
    if (!progress.l2CheckedStorybook && !progress.l2PeekedUnderBed) {
      return 'Setelah tutup laptop, Ayah membacakan buku dongeng di dekat kasur. Coba cek buku cerita di nakas atau ajak Razeline mengintip kolong kasur!';
    }
    if (!progress.l2SequenceSolved) {
      return 'Yuk klik buku dongeng atau tombol "Susun Ingatan Ayah" di atas pakai POV Kak Razetta untuk mengurutkan 3 kartu kegiatan Ayah!';
    }
    return 'Hihi, ternyata kacamata Ayah sedang dipakai boneka beruang Razeline di atas kasur! Ayo ketuk boneka beruangnya!';
  }

  if (levelId === 3) {
    if (!progress.l3CheckedTable) {
      return 'Tadi Ayah sudah menyiapkan kotak bekal biru di meja makan, lalu Ayah haus sekali. Coba periksa meja makan dulu pakai POV Kak Razetta!';
    }
    if (progress.l3DropletsFound.length < 3) {
      return 'Waktu ambil minum di dispenser, gelas Ayah menetes ke lantai sampai ke kulkas! Klik semua 3 tetesan air di lantai ya!';
    }
    if (!progress.l3FridgeOpened) {
      return 'Jejak airnya berhenti tepat di depan kulkas! Coba klik pintu kulkas untuk membukanya!';
    }
    return 'Astaga, hihi! Kotak bekal biru Ayah ikut masuk kulkas! Ayo ketuk kotak bekal birunya untuk diambil!';
  }

  if (levelId === 4) {
    if (!progress.l4CheckedMudPrints) {
      return 'Tadi Ayah menyiram bunga di teras sambil memegang gembor. Coba periksa jejak tanah basah dekat gembor pakai POV Kak Razetta!';
    }
    if (!progress.l4PeekedBush) {
      return 'Sepertinya pita topi Ayah tersangkut di semak bunga! Yuk ganti ke POV Razeline untuk mengintip balik semak bunga!';
    }
    if (!progress.l4BasketMoved) {
      return 'Aha! Ayah baru ingat, tadi Ayah menaruh keranjang pot di bangku teras! Coba geser keranjang pot itu!';
    }
    return 'Hore! Topi jerami Ayah terlihat di bangku teras! Ayo diklik untuk diambil!';
  }

  if (levelId === 5) {
    if (!progress.l5CheckedFlatTire) {
      return 'Coba periksa dulu ban sepeda Razeline yang kempes di garasi pakai POV Kak Razetta ya!';
    }
    if (!progress.l5PeekedBikeRack) {
      return 'Tadi ada sesuatu menggelinding ke bawah rak helm! Yuk ganti ke POV Razeline untuk mengintip kolong rak di garasi!';
    }
    if (!progress.l5BoxMoved) {
      return 'Seingat Ayah, pompa ban mini ada di balik kardus cokelat sebelah kotak perkakas! Coba geser kardusnya!';
    }
    return 'Itu dia pompa ban mini warna biru! Ayo klik pompanya biar kita bisa gowes pagi!';
  }

  if (levelId === 6) {
    if (!progress.l6CheckedBookmark) {
      return 'Tadi Ayah membaca resep sambil duduk di karpet ruang belajar. Coba cek pembatas buku gambar kue di karpet pakai POV Kak Razetta!';
    }
    if (!progress.l6PeekedBeanbag) {
      return 'Ada catatan warna rahasia jatuh di balik beanbag empuk! Ganti ke POV Razeline untuk mengintip balik beanbag ya!';
    }
    if (!progress.l6SecretOpen) {
      return 'Ingat kode warna dari catatan tadi: ketuk buku di rak berurutan MERAH → KUNING → HIJAU pakai POV Kak Razetta!';
    }
    return 'Wah, laci rak bukunya terbuka! Ayo ambil Buku Resep Rahasia Keluarga yang berkilau itu!';
  }

  if (levelId === 7) {
    if (!progress.l7CheckedSink) {
      return 'Tadi Ayah cuci tangan di wastafel ruang cuci. Coba periksa area wastafel pakai POV Kak Razetta dulu ya!';
    }
    if (progress.l7BubblesFound.length < 3) {
      return 'Tangan Ayah masih berbusa waktu berjalan ke keranjang cucian! Yuk ikuti dan klik semua 3 jejak busa sabun di lantai!';
    }
    if (!progress.l7TowelsMoved) {
      return 'Jejak busanya berhenti di keranjang handuk! Coba geser tumpukan handuk di atas keranjang cucian!';
    }
    return 'Kring! Itu jam tangan biru Ayah berkilau aman di dalam keranjang! Ayo diklik untuk diambil!';
  }

  if (levelId === 8) {
    if (!progress.l8CheckedRaceCar) {
      return 'Coba periksa mobil balap merah di tengah karpet ruang bermain dulu pakai POV Kak Razetta!';
    }
    if (!progress.l8TentOpened) {
      return 'Tadi Ayah dan Razeline main petak umpet di dalam tenda mainan! Ganti ke POV Razeline untuk membuka tirai tenda mainan!';
    }
    if (!progress.l8ChestOpened) {
      return 'Di dalam tenda ada peti harta karun mainan! Ganti ke POV Kak Razetta lalu klik peti itu untuk membukanya!';
    }
    return 'Yeay! Remote mobil balapnya ketemu di dalam peti! Ayo diklik supaya mobilnya bisa melaju!';
  }

  // Level 9: Grand Finale
  if (!progress.l9CheckedAlbum) {
    return 'Pertama, coba periksa album foto di atas tikar piknik pakai POV Kak Razetta ya!';
  }
  if (progress.l9PetalsFound.length < 3) {
    return 'Tadi Ayah jalan sambil membawa kamera dan kelopak bunga jatuh di rumput! Ikuti dan klik semua 3 kelopak bunga di taman!';
  }
  if (!progress.l9SequenceSolved) {
    return 'Yuk klik bangku taman atau tombol "Susun Ingatan Piknik" di atas pakai POV Kak Razetta untuk menyusun 3 kartu kegiatan Ayah di taman!';
  }
  if (!progress.l9BasketOpened) {
    return 'Aha! Setelah main gitar di bangku taman, Ayah menyimpan kamera di dalam keranjang piknik! Coba buka tutup keranjang pikniknya!';
  }
  return 'Cekrek! Itu dia Kamera Foto Keluarga Ayah di keranjang piknik! Ayo diklik biar kita bisa foto bersama!';
}
