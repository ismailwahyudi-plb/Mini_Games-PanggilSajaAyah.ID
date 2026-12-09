import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Home, Volume2, VolumeX, Search, Footprints, Puzzle, RotateCcw, ZoomIn, ZoomOut, RotateCw, X, Maximize2, Minimize2 } from 'lucide-react';
import {
  CharacterPOV,
  GameScreen,
  LevelId,
  LevelProgress,
  ParticleBurstEvent,
  SpeechMessage,
} from './types/game';
import {
  INITIAL_PROGRESS,
  LEVELS,
  LEVEL_ORDER,
  getAyahHint,
  getLevelStepCount,
} from './data/levels';
import { soundEngine } from './utils/sound';
import {
  AyahIsmailAvatar,
  RazelineAvatar,
  RazettaAvatar,
  SpeakerAvatar,
} from './components/Characters';
import { ParticleCanvas } from './components/ParticleCanvas';
import { TitleScreen } from './components/TitleScreen';
import { LivingRoomScene } from './components/scenes/LivingRoomScene';
import { BedroomScene } from './components/scenes/BedroomScene';
import { KitchenScene } from './components/scenes/KitchenScene';
import { PorchScene } from './components/scenes/PorchScene';
import { GarageScene } from './components/scenes/GarageScene';
import { StudyRoomScene } from './components/scenes/StudyRoomScene';
import { LaundryRoomScene } from './components/scenes/LaundryRoomScene';
import { PlayroomScene } from './components/scenes/PlayroomScene';
import { PicnicParkScene } from './components/scenes/PicnicParkScene';
import { ReceiptModal } from './components/ReceiptModal';
import { MemoryPuzzleMode, MemorySequenceModal } from './components/MemorySequenceModal';
import { VictoryModal } from './components/VictoryModal';
import { useFullscreen } from './hooks/useFullscreen';

const STORAGE_KEY = 'detektif_kecil_stickers_v1';

function isValidLevelId(n: unknown): n is LevelId {
  return typeof n === 'number' && n >= 1 && n <= 9 && Number.isInteger(n);
}

function loadSavedStickers(): LevelId[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(isValidLevelId);
    }
  } catch {
    // Ignore storage issues
  }
  return [];
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [levelId, setLevelId] = useState<LevelId>(1);
  const [pov, setPov] = useState<CharacterPOV>('razetta');
  const [progress, setProgress] = useState<LevelProgress>(INITIAL_PROGRESS);
  const [unlockedStickers, setUnlockedStickers] = useState<LevelId[]>(() => loadSavedStickers());
  const [muted, setMuted] = useState<boolean>(false);

  const [speech, setSpeech] = useState<SpeechMessage | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [memoryModalMode, setMemoryModalMode] = useState<MemoryPuzzleMode | null>(null);
  const [particleBurst, setParticleBurst] = useState<ParticleBurstEvent | null>(null);

  const [pointerPos, setPointerPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });
  const [mobileZoom, setMobileZoom] = useState(false);
  const [dismissRotateHint, setDismissRotateHint] = useState(false);
  const { canFullscreen, isFullscreen, toggleFullscreen } = useFullscreen();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mobileStageScrollRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(1);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > window.innerHeight) {
        setMobileZoom(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (mobileZoom && mobileStageScrollRef.current) {
      const el = mobileStageScrollRef.current;
      requestAnimationFrame(() => {
        el.scrollTo({
          left: Math.max(0, (el.scrollWidth - el.clientWidth) / 2),
          top: Math.max(0, (el.scrollHeight - el.clientHeight) / 2),
          behavior: 'smooth',
        });
      });
    }
  }, [mobileZoom, levelId]);

  const showDialogue = useCallback(
    (
      speaker: SpeechMessage['speaker'],
      speakerName: string,
      text: string,
      accent: SpeechMessage['accent'] = 'warm',
      objectEmoji?: string
    ) => {
      msgCounterRef.current += 1;
      setSpeech({
        id: msgCounterRef.current,
        speaker,
        speakerName,
        text,
        accent,
        objectEmoji,
      });
    },
    []
  );

  const triggerBurst = useCallback(
    (e: React.MouseEvent<Element> | null, type: ParticleBurstEvent['type']) => {
      if (e) {
        setParticleBurst({ x: e.clientX, y: e.clientY, type });
      } else {
        setParticleBurst({ x: 0.5, y: 0.45, type });
      }
    },
    []
  );

  const handleToggleMute = useCallback(() => {
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  }, []);

  const handleChangePov = useCallback(
    (nextPov: CharacterPOV) => {
      if (nextPov === pov) return;
      soundEngine.playSwitchPOV(nextPov);
      setPov(nextPov);
      if (screen === 'PLAYING') {
        if (nextPov === 'razetta') {
          showDialogue(
            'razetta',
            'Razetta · Mode Kaca Pembesar',
            'Siap! Kaca pembesar aktif. Yuk cari petunjuk kecil, baca catatan, dan pecahkan teka-teki!',
            'clue'
          );
        } else {
          showDialogue(
            'razeline',
            'Razeline · Mode Jejak & Imajinasi',
            'Hore! Ayo kita intip tempat tersembunyi dan ajak benda-benda di sekitar mengobrol!',
            'imagination'
          );
        }
      }
    },
    [pov, screen, showDialogue]
  );

  const startLevel = useCallback(
    (id: LevelId) => {
      soundEngine.playPop();
      setLevelId(id);
      setProgress(INITIAL_PROGRESS);
      setShowReceiptModal(false);
      setMemoryModalMode(null);
      setMobileZoom(false);
      setScreen('PLAYING');
      const meta = LEVELS[id];
      showDialogue(meta.introSpeaker, meta.introName, meta.introText, 'warm');
    },
    [showDialogue]
  );

  const completeLevel = useCallback(
    (completedId: LevelId, e?: React.MouseEvent<Element>) => {
      soundEngine.playFanfare();
      triggerBurst(e ?? null, 'confetti');
      setUnlockedStickers((prev) => {
        const next = prev.includes(completedId) ? prev : [...prev, completedId];
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage issues
        }
        return next;
      });
      setScreen('LEVEL_VICTORY');
    },
    [triggerBurst]
  );

  const handleCallAyah = useCallback(() => {
    soundEngine.playAyahHint();
    setParticleBurst({ x: 0.85, y: 0.85, type: 'sparkle' });
    const hintText = getAyahHint(levelId, progress);
    showDialogue('ayah', 'Ayah Ismail · Panggil Saja Ayah!', hintText, 'ayah');
  }, [levelId, progress, showDialogue]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        handleToggleMute();
        return;
      }
      if ((e.key === 'f' || e.key === 'F') && canFullscreen) {
        e.preventDefault();
        toggleFullscreen();
        return;
      }
      if (screen === 'TITLE_MENU') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const nextId: LevelId =
            LEVEL_ORDER.find((id) => !unlockedStickers.includes(id)) ?? 1;
          startLevel(nextId);
        }
        return;
      }
      if (screen === 'PLAYING') {
        if (e.key === 'Tab') {
          e.preventDefault();
          handleChangePov(pov === 'razetta' ? 'razeline' : 'razetta');
        } else if (e.key === 'h' || e.key === 'H') {
          e.preventDefault();
          handleCallAyah();
        } else if (e.key === 'Escape') {
          if (showReceiptModal) setShowReceiptModal(false);
          else if (memoryModalMode) setMemoryModalMode(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screen,
    pov,
    unlockedStickers,
    showReceiptModal,
    memoryModalMode,
    handleChangePov,
    handleCallAyah,
    handleToggleMute,
    canFullscreen,
    toggleFullscreen,
    startLevel,
  ]);

  // Unified interactive room action handler for Levels 1 through 9
  const handleSceneAction = useCallback(
    (action: string, e: React.MouseEvent<SVGElement>) => {
      const isRazetta = pov === 'razetta';
      const isRazeline = pov === 'razeline';

      // ================= LEVEL 1: RUANG TAMU =================
      if (levelId === 1) {
        if (action === 'crumbs') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l1FoundCrumbs: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Aha! Ada remah biskuit di meja tamu yang mengarah ke sofa! Mungkin ada petunjuk jatuh di kolong sofa. Yuk ganti ke POV Razeline untuk mengintip!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Remah Biskuit',
              'Kriuk-kriuk! Aku jatuh waktu Ayah jalan dari meja ke sofa! Coba lihat pakai kaca pembesar Kak Razetta biar makin jelas!',
              'imagination',
              '🍪'
            );
          }
          return;
        }
        if (action === 'under_sofa') {
          if (isRazeline) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l1PeekedSofa: true }));
            showDialogue(
              'razeline',
              'Razeline',
              'Hore! Aku mengintip ke kolong sofa dan menemukan kertas struk! Tulisannya kecil sekali, yuk ganti ke POV Kak Razetta untuk membacanya!',
              'clue'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue(
              'razetta',
              'Razetta',
              'Hmm, kolong sofanya gelap dan sempit! Coba ganti ke POV Razeline supaya adik bisa mengintip ke bawah sofa!',
              'warm'
            );
          }
          return;
        }
        if (action === 'receipt') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l1ReadReceipt: true }));
            setShowReceiptModal(true);
          } else {
            soundEngine.playPop();
            showDialogue(
              'razeline',
              'Razeline',
              'Hihi, tulisan di struk ini kecil banget seperti semut! Yuk ganti ke POV Kak Razetta pakai kaca pembesarnya!',
              'imagination'
            );
          }
          return;
        }
        if (action === 'martabak_box') {
          if (!progress.l1ReadReceipt) {
            soundEngine.playPop();
            showDialogue(
              isRazetta ? 'razetta' : 'razeline',
              isRazetta ? 'Razetta' : 'Razeline',
              'Mmm, bau martabak manis cokelat keju! Yuk cek dulu petunjuk di meja tamu dan kolong sofa supaya yakin!',
              'warm'
            );
            return;
          }
          if (!progress.l1BoxLifted) {
            soundEngine.playOpen();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l1BoxLifted: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Wah, kotak martabaknya bergeser! Lihat, ada sesuatu yang berkilau di sampingnya! Itu Kunci Motor Ayah!',
              'clue'
            );
          }
          return;
        }
        if (action === 'motorbike_key') {
          completeLevel(1, e);
          return;
        }
        if (action === 'cushion' || action === 'cushion2') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Bantal Sofa Empuk',
              'Hihi, geli! Tadi Ayah duduk di sini sambil bawa kantong martabak, terus ada kertas putih melayang masuk ke kolong sofa!',
              'imagination',
              '🛋️'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue(
              'razetta',
              'Razetta',
              'Bantal sofanya rapi, tidak ada kunci di balik bantal. Coba periksa remah biskuit di meja atau ajak Razeline mengintip kolong sofa!',
              'warm'
            );
          }
          return;
        }
        if (action === 'snack_box') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Toples Biskuit',
              'Nyam-nyam! Tadi Ayah mengambil 2 biskuit dariku, lalu remahannya berjatuhan di atas meja!',
              'imagination',
              '🍪'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Toples biskuit kesukaan Ayah! Coba periksa remah biskuit di sebelahnya.', 'warm');
          }
          return;
        }
        if (action === 'clock') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Jam Dinding',
              'Tik-tok! Aku melihat Ayah berjalan ke arah meja TV sambil membawa kotak oranye yang harum sekali!',
              'imagination',
              '🕰️'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Jam dinding menunjukkan pukul 09.15 pagi. Ayah harus segera belanja!', 'warm');
          }
          return;
        }
        if (action === 'plant') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Tanaman Monstera',
              'Seger banget kena sinar matahari! Aku tidak pegang kunci motor kok, coba tanya Bantal Sofa ya!',
              'imagination',
              '🌿'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Di pot tanaman hanya ada daun hijau segar, tidak ada kunci motor.', 'warm');
          }
          return;
        }
        if (action === 'photo') {
          soundEngine.playPop();
          showDialogue('bunda', 'Bunda Nia', 'Itu foto liburan keluarga kita! Semangat ya mencari kunci motor Ayah!', 'warm');
          return;
        }
      }

      // ================= LEVEL 2: KAMAR TIDUR =================
      if (levelId === 2) {
        if (action === 'laptop') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l2CheckedLaptop: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Petunjuk pertama! Di layar laptop tertulis jam 20:00. Jadi pertama, Ayah bekerja di laptop dulu. Sekarang coba periksa buku dongeng di nakas!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Laptop Ayah',
              'Tik-tik-tik! Tadi malam aku dipakai Ayah kerja sampai jam 8 malam! Coba cek pakai kaca pembesar Kak Razetta ya!',
              'imagination',
              '💻'
            );
          }
          return;
        }
        if (action === 'storybook') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l2CheckedStorybook: true }));
            if (!progress.l2SequenceSolved) {
              setMemoryModalMode('bedroom');
            } else {
              showDialogue('razetta', 'Razetta', 'Urutan kegiatan Ayah sudah ketemu! Sekarang klik boneka beruang Razeline di atas kasur!', 'clue');
            }
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Buku Dongeng',
              'Wah, aku buku dongeng Kancil & Bintang! Ganti ke POV Kak Razetta untuk menyusun urutan ingatan Ayah tadi malam ya!',
              'imagination',
              '📖'
            );
          }
          return;
        }
        if (action === 'under_bed') {
          if (isRazeline) {
            soundEngine.playSparkle();
            triggerBurst(e, 'bubbles');
            setProgress((p) => ({ ...p, l2PeekedUnderBed: true }));
            showDialogue(
              'razeline',
              'Razeline',
              'Hihi, di kolong kasur cuma ada sandal pinkku! Tapi aku dengar suara cekikikan dari atas kasur dekat boneka beruang!',
              'imagination'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Kolong kasurnya terlalu rendah. Yuk ganti ke POV Razeline untuk mengintip ke bawah kasur!', 'warm');
          }
          return;
        }
        if (action === 'pillow') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Bantal Awan',
              'Hoaaam... setelah selesai baca dongeng, Ayah langsung tidur pulas! Sebelum tidur Ayah meletakkan kacamatanya dekat teman berbulu!',
              'imagination',
              '☁️'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Bantalnya empuk sekali! Coba periksa laptop dan buku cerita untuk menyusun urutan kegiatan Ayah.', 'warm');
          }
          return;
        }
        if (action === 'lamp') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Lampu Belajar',
              'Cring! Aku menyala waktu Ayah kerja di laptop, lalu dimatikan waktu Ayah pindah ke kasur untuk mendongeng!',
              'imagination',
              '💡'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Lampu meja belajar sudah mati. Berarti Ayah selesai bekerja sebelum tidur.', 'warm');
          }
          return;
        }
        if (action === 'toy_basket') {
          soundEngine.playGentleBoop();
          showDialogue(
            isRazeline ? 'object' : 'razetta',
            isRazeline ? 'Bola Biru' : 'Razetta',
            isRazeline
              ? 'Boing-boing! Tidak ada kacamata di keranjang mainan, coba lihat teman bonekamu di atas kasur!'
              : 'Di keranjang hanya ada balok dan bola. Kacamata Ayah tidak jatuh di sini.',
            isRazeline ? 'imagination' : 'warm',
            '⚽'
          );
          return;
        }
        if (action === 'teddy_bear') {
          if (progress.l2SequenceSolved) {
            completeLevel(2, e);
          } else if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Beruang Cokelat',
              'Hihi! Aku jadi Profesor Beruang yang pintar! Sebelum ambil kacamataku, bantu Kak Razetta susun urutan 3 kartu di buku dongeng dulu ya!',
              'imagination',
              '🧸'
            );
          } else {
            soundEngine.playPop();
            showDialogue(
              'razetta',
              'Razetta',
              'Eh, ada sesuatu berkilau di wajah boneka beruang Razeline! Yuk periksa dulu buku dongeng di nakas untuk menyusun urutan kegiatan Ayah!',
              'clue'
            );
          }
          return;
        }
      }

      // ================= LEVEL 3: DAPUR =================
      if (levelId === 3) {
        if (action === 'dining_table') {
          soundEngine.playSparkle();
          triggerBurst(e, 'sparkle');
          setProgress((p) => ({ ...p, l3CheckedTable: true }));
          showDialogue(
            isRazetta ? 'razetta' : 'razeline',
            isRazetta ? 'Razetta' : 'Razeline',
            'Kotak bekal pink dan kuning ada di sini, tapi kotak bekal biru Ayah hilang! Lihat, ada tetesan air di dekat meja menuju lantai!',
            'clue'
          );
          return;
        }
        if (action.startsWith('droplet_')) {
          const idx = Number(action.split('_')[1]);
          if (!progress.l3DropletsFound.includes(idx)) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            const nextDroplets = [...progress.l3DropletsFound, idx];
            setProgress((p) => ({ ...p, l3DropletsFound: nextDroplets }));
            if (nextDroplets.length >= 3) {
              showDialogue(
                pov === 'razeline' ? 'razeline' : 'razetta',
                pov === 'razeline' ? 'Razeline' : 'Razetta',
                'Aha! Semua 3 jejak tetesan air berakhir tepat di depan KULKAS! Yuk buka pintu kulkasnya!',
                'clue'
              );
            } else {
              showDialogue(
                pov === 'razeline' ? 'razeline' : 'razetta',
                pov === 'razeline' ? 'Razeline' : 'Razetta',
                `Ketemu tetesan air ke-${nextDroplets.length} dari 3! Ayo ikuti tetesan air lainnya menuju arah kulkas!`,
                'clue'
              );
            }
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Tetesan air ini sudah diperiksa! Ayo ikuti tetesan air berikutnya.', 'warm');
          }
          return;
        }
        if (action === 'dispenser') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Dispenser Air',
              'Blub-blub! Tadi Ayah ambil air minum dingin di sini sambil memegang kotak bekal biru, terus airnya menetes sampai ke kulkas!',
              'imagination',
              '💧'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Di bawah keran dispenser agak basah. Sepertinya Ayah berjalan ke arah kulkas!', 'clue');
          }
          return;
        }
        if (action === 'fruit_bowl') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Apel Merah',
              'Segar! Kami juga mau ikut piknik! Ikuti saja jejak tetesan air di lantai menuju kulkas yang dingin itu ya!',
              'imagination',
              '🍎'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Ini buah segar untuk piknik. Kotak bekal biru Ayah tidak ada di sini.', 'warm');
          }
          return;
        }
        if (action === 'fridge_door') {
          if (progress.l3DropletsFound.length < 3) {
            if (isRazeline) {
              soundEngine.playImagination();
              triggerBurst(e, 'bubbles');
              showDialogue(
                'object',
                'Magnet Kulkas',
                'Brrr! Dingin sekali di dalam! Ikuti dulu 3 tetesan air di lantai supaya tahu kenapa Ayah ke sini ya!',
                'imagination',
                '❄️'
              );
            } else {
              soundEngine.playPop();
              showDialogue('razetta', 'Razetta', 'Yuk ikuti dulu semua 3 tetesan air di lantai dari meja makan ke kulkas!', 'warm');
            }
            return;
          }
          soundEngine.playOpen();
          triggerBurst(e, 'sparkle');
          setProgress((p) => ({ ...p, l3FridgeOpened: true }));
          showDialogue(
            'razeline',
            'Razeline',
            'Waaah! Brrr dingin! Lihat di rak tengah kulkas, ada Kotak Bekal Biru Ayah ikut menginap bersama susu! Ayo diambil!',
            'clue'
          );
          return;
        }
        if (action === 'blue_lunchbox') {
          completeLevel(3, e);
          return;
        }
      }

      // ================= LEVEL 4: TERAS & HALAMAN DEPAN =================
      if (levelId === 4) {
        if (action === 'mud_prints') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l4CheckedMudPrints: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Jejak tanah basah ini mengarah dari semak bunga ke bangku teras! Yuk ganti ke POV Razeline untuk mengintip semak bunga!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Jejak Tanah Basah',
              'Pluk-pluk! Tadi sandal Ayah menginjakku! Coba lihat arah jejaknya pakai kaca pembesar Kak Razetta ya!',
              'imagination',
              '🌱'
            );
          }
          return;
        }
        if (action === 'garden_bush') {
          if (isRazeline) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l4PeekedBush: true }));
            showDialogue(
              'razeline',
              'Razeline',
              'Aha! Di balik semak bunga ada pita oranye topi Ayah tersangkut sebentar, lalu Ayah duduk di bangku teras dekat keranjang pot!',
              'clue'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue(
              'razetta',
              'Razetta',
              'Semak bunganya rimbun sekali! Coba ganti ke POV Razeline untuk mengintip ke balik semak bunga!',
              'warm'
            );
          }
          return;
        }
        if (action === 'garden_basket') {
          if (!progress.l4PeekedBush) {
            soundEngine.playPop();
            showDialogue(
              isRazetta ? 'razetta' : 'razeline',
              isRazetta ? 'Razetta' : 'Razeline',
              'Ini keranjang alat berkebun Ayah. Yuk cek dulu jejak tanah basah dan intip semak bunga supaya kita yakin!',
              'warm'
            );
            return;
          }
          soundEngine.playOpen();
          triggerBurst(e, 'sparkle');
          setProgress((p) => ({ ...p, l4BasketMoved: true }));
          showDialogue(
            'razetta',
            'Razetta',
            'Wah! Saat keranjang pot digeser ke samping, Topi Jerami Berkebun Ayah langsung terlihat! Ayo diklik!',
            'clue'
          );
          return;
        }
        if (action === 'straw_hat') {
          completeLevel(4, e);
          return;
        }
        if (action === 'watering_can') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Gembor Hijau',
              'Srrr! Tadi Ayah menyiram bunga bersamaku, lalu menaruh topinya di bangku teras biar tidak kena air!',
              'imagination',
              '🚿'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Gembornya masih basah! Coba periksa jejak tanah basah di sebelah gembor ini.', 'warm');
          }
          return;
        }
        if (action === 'sunflower') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Bunga Matahari',
              'Halo detektif kecil! Aku melihat pita oranye melambai di semak bunga bawahku lho!',
              'imagination',
              '🌻'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Bunga mataharinya tinggi dan cerah sekali! Topi Ayah tidak ada di atas bunga.', 'warm');
          }
          return;
        }
        if (action === 'slippers') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Sandal Taman Biru',
              'Tap-tap! Tadi Ayah memakaiku jalan ke bangku teras lalu menggeser keranjang alat berkebun!',
              'imagination',
              '🩴'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Sandal taman Ayah rapi di depan keset.', 'warm');
          }
          return;
        }
      }

      // ================= LEVEL 5: GARASI SEPEDA =================
      if (levelId === 5) {
        if (action === 'flat_bike') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l5CheckedFlatTire: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Benar! Ban depan sepeda Razeline kempes dan butuh pompa mini. Yuk ganti ke POV Razeline untuk mengintip kolong rak garasi!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Sepeda Pink',
              'Pssst... banku lemas banget butuh angin! Coba cek pakai kaca pembesar Kak Razetta dulu ya!',
              'imagination',
              '🚲'
            );
          }
          return;
        }
        if (action === 'under_rack') {
          if (isRazeline) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l5PeekedBikeRack: true }));
            showDialogue(
              'razeline',
              'Razeline',
              'Hore! Aku menemukan tutup pentil biru di kolong rak! Berarti pompa ban mini Ayah pasti ada di balik kardus cokelat sebelah kanan!',
              'clue'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Kolong rak garasinya sempit! Yuk ganti ke POV Razeline untuk mengintip ke bawah rak!', 'warm');
          }
          return;
        }
        if (action === 'cardboard_box') {
          if (!progress.l5PeekedBikeRack) {
            soundEngine.playPop();
            showDialogue(
              isRazetta ? 'razetta' : 'razeline',
              isRazetta ? 'Razetta' : 'Razeline',
              'Kardus peralatan ini agak berat. Yuk periksa dulu ban sepeda kempes dan intip kolong rak supaya ketemu petunjuknya!',
              'warm'
            );
            return;
          }
          soundEngine.playOpen();
          triggerBurst(e, 'sparkle');
          setProgress((p) => ({ ...p, l5BoxMoved: true }));
          showDialogue(
            'razetta',
            'Razetta',
            'Aha! Kardusnya sudah digeser ke samping! Itu dia Pompa Ban Mini Biru Ayah! Ayo diklik!',
            'clue'
          );
          return;
        }
        if (action === 'bike_pump') {
          completeLevel(5, e);
          return;
        }
        if (action === 'helmet') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Helm Kuning',
              'Dari atas rak sini aku bisa melihat semuanya! Tadi Ayah menyelipkan pompa biru di belakang kardus peralatan!',
              'imagination',
              '⛑️'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Helm sepeda sudah siap dipakai setelah ban sepeda dipompa!', 'warm');
          }
          return;
        }
        if (action === 'toolbox') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Kotak Perkakas Merah',
              'Kling-klang! Di dalamku hanya ada obeng dan kunci pas. Pompa ban tidak muat di sini, coba intip kolong rak bawahku!',
              'imagination',
              '🧰'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Di kotak perkakas hanya ada obeng kecil, tidak ada pompa ban.', 'warm');
          }
          return;
        }
      }

      // ================= LEVEL 6: RUANG BELAJAR =================
      if (levelId === 6) {
        if (action === 'bookmark') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l6CheckedBookmark: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Aha! Ini pembatas buku gambar kue milik Buku Resep Keluarga! Yuk ganti ke POV Razeline untuk mengintip di balik beanbag ungu!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Pembatas Buku Kue',
              'Yummy! Aku terjatuh dari Buku Resep! Coba periksa pakai kaca pembesar Kak Razetta ya!',
              'imagination',
              '🍰'
            );
          }
          return;
        }
        if (action === 'beanbag') {
          if (isRazeline) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l6PeekedBeanbag: true }));
            showDialogue(
              'razeline',
              'Razeline',
              'Hihi, ketemu catatan kode warna di balik beanbag! Kodenya: MERAH → KUNING → HIJAU! Yuk ganti ke POV Kak Razetta untuk tekan 3 buku di rak!',
              'clue'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Beanbag ini besar sekali! Minta bantuan POV Razeline untuk mengintip di balik beanbag!', 'warm');
          }
          return;
        }
        if (action === 'book_red' || action === 'book_yellow' || action === 'book_green') {
          if (!progress.l6PeekedBeanbag) {
            soundEngine.playPop();
            showDialogue(
              isRazetta ? 'razetta' : 'razeline',
              isRazetta ? 'Razetta' : 'Razeline',
              'Buku-buku warna ini sepertinya tombol rahasia! Yuk intip balik beanbag ungu pakai POV Razeline untuk cari kode urutannya dulu!',
              'warm'
            );
            return;
          }
          if (!isRazetta) {
            soundEngine.playPop();
            showDialogue('razeline', 'Razeline', 'Yuk ganti ke POV Kak Razetta biar bisa menekan urutan buku MERAH → KUNING → HIJAU dengan teliti!', 'imagination');
            return;
          }
          if (progress.l6SecretOpen) return;

          const color = action.replace('book_', '');
          const expectedOrder = ['red', 'yellow', 'green'];
          const nextIdx = progress.l6BookColorsTapped.length;

          if (color === expectedOrder[nextIdx]) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            const updated = [...progress.l6BookColorsTapped, color];
            if (updated.length === 3) {
              soundEngine.playOpen();
              setProgress((p) => ({ ...p, l6BookColorsTapped: updated, l6SecretOpen: true }));
              showDialogue(
                'razetta',
                'Razetta',
                'Klik! Kodenya benar! Laci rak buku rahasia terbuka dan Buku Resep Keluarga terlihat berkilau! Ayo diambil!',
                'clue'
              );
            } else {
              setProgress((p) => ({ ...p, l6BookColorsTapped: updated }));
              const nextColorName = expectedOrder[updated.length] === 'yellow' ? 'KUNING' : 'HIJAU';
              showDialogue('razetta', 'Razetta', `Benar! Sekarang tekan buku warna ${nextColorName}!`, 'clue');
            }
          } else {
            soundEngine.playGentleBoop();
            setProgress((p) => ({ ...p, l6BookColorsTapped: [] }));
            showDialogue(
              'razetta',
              'Razetta',
              'Ups, urutannya terbalik! Yuk mulai lagi sesuai catatan: MERAH dulu, lalu KUNING, terakhir HIJAU!',
              'warm'
            );
          }
          return;
        }
        if (action === 'secret_door') {
          soundEngine.playPop();
          showDialogue(
            'razetta',
            'Razetta',
            'Laci resepnya terkunci kode warna! Cek catatan di balik beanbag, lalu tekan buku MERAH → KUNING → HIJAU!',
            'warm'
          );
          return;
        }
        if (action === 'recipe_book') {
          completeLevel(6, e);
          return;
        }
        if (action === 'globe') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Bola Dunia',
              'Wiuuu! Aku berputar keliling dunia, tapi resep kue paling enak tetap ada di laci rahasia rak buku ini!',
              'imagination',
              '🌍'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Ini bola dunia untuk belajar geografi!', 'warm');
          }
          return;
        }
        if (action === 'easel') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Papan Lukis',
              'Lihat, aku menggambar kue ulang tahun! Coba intip di balik beanbag ungu, ada kertas kuning terjatuh di sana!',
              'imagination',
              '🎨'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Wah, gambar kue di papan lukis ini buatan Razeline!', 'warm');
          }
          return;
        }
      }

      // ================= LEVEL 7: KAMAR MANDI & RUANG CUCI =================
      if (levelId === 7) {
        if (action === 'sink') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l7CheckedSink: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Di pinggir wastafel ada busa sabun, berarti Ayah baru cuci tangan! Lihat, ada 3 jejak busa sabun menetes di lantai menuju keranjang cucian!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Wastafel Bersih',
              'Ciprat-ciprat! Tadi Ayah melepas jam tangan biru di sini. Coba cek pakai kaca pembesar Kak Razetta ya!',
              'imagination',
              '🫧'
            );
          }
          return;
        }
        if (action.startsWith('bubble_')) {
          const idx = Number(action.split('_')[1]);
          if (!progress.l7BubblesFound.includes(idx)) {
            soundEngine.playSparkle();
            triggerBurst(e, 'bubbles');
            const nextBubbles = [...progress.l7BubblesFound, idx];
            setProgress((p) => ({ ...p, l7BubblesFound: nextBubbles }));
            if (nextBubbles.length >= 3) {
              showDialogue(
                pov === 'razeline' ? 'razeline' : 'razetta',
                pov === 'razeline' ? 'Razeline' : 'Razetta',
                'Aha! Semua 3 jejak busa sabun berhenti tepat di keranjang cucian! Yuk geser tumpukan handuk di atasnya!',
                'clue'
              );
            } else {
              showDialogue(
                pov === 'razeline' ? 'razeline' : 'razetta',
                pov === 'razeline' ? 'Razeline' : 'Razetta',
                `Ketemu jejak busa ke-${nextBubbles.length} dari 3! Ayo klik jejak busa sabun berikutnya ke arah keranjang!`,
                'clue'
              );
            }
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Busa sabun ini sudah dicek! Ayo ikuti jejak busa selanjutnya.', 'warm');
          }
          return;
        }
        if (action === 'towel_stack') {
          if (progress.l7BubblesFound.length < 3) {
            soundEngine.playPop();
            showDialogue(
              isRazetta ? 'razetta' : 'razeline',
              isRazetta ? 'Razetta' : 'Razeline',
              'Handuknya wangi sekali! Yuk ikuti dulu semua 3 jejak busa sabun di lantai supaya jejak Ayah lengkap!',
              'warm'
            );
            return;
          }
          soundEngine.playOpen();
          triggerBurst(e, 'sparkle');
          setProgress((p) => ({ ...p, l7TowelsMoved: true }));
          showDialogue(
            'razetta',
            'Razetta',
            'Wah! Saat tumpukan handuk digeser, Jam Tangan Biru Ayah langsung terlihat aman di atas keranjang! Ayo diklik!',
            'clue'
          );
          return;
        }
        if (action === 'blue_watch') {
          completeLevel(7, e);
          return;
        }
        if (action === 'rubber_duck') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Bebek Karet Kuning',
              'Kwek-kwek! Tadi tangan Ayah masih berbusa waktu mengambil handuk, lalu jam tangannya terselip di bawah handuk pink!',
              'imagination',
              '🦆'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Bebek karet lucu milik Razeline! Coba cek busa sabun di wastafel.', 'warm');
          }
          return;
        }
        if (action === 'washing_machine') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Mesin Cuci',
              'Wush-wush! Tenang saja, jam tangan Ayah tidak ikut masuk ke dalamku kok! Coba ikuti busa sabun ke keranjang sebelah kanan!',
              'imagination',
              '🧺'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue('razetta', 'Razetta', 'Di dalam mesin cuci hanya ada baju bersih, tidak ada jam tangan.', 'warm');
          }
          return;
        }
      }

      // ================= LEVEL 8: RUANG BERMAIN =================
      if (levelId === 8) {
        if (action === 'race_car') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l8CheckedRaceCar: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Mobil balap merahnya sudah siap menyala, tapi butuh remote kontrolnya! Yuk ganti ke POV Razeline untuk mengintip dalam tenda mainan!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Mobil Balap Merah',
              'Brem-brem! Aku ingin melaju cepat! Coba periksa aku dulu pakai kaca pembesar Kak Razetta ya!',
              'imagination',
              '🏎️'
            );
          }
          return;
        }
        if (action === 'play_tent') {
          if (isRazeline) {
            soundEngine.playOpen();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l8TentOpened: true }));
            showDialogue(
              'razeline',
              'Razeline',
              'Cilukba! Aku buka tirai tendanya dan ada Peti Harta Karun Mainan di dalam! Ganti ke POV Kak Razetta untuk membuka petinya!',
              'clue'
            );
          } else {
            soundEngine.playGentleBoop();
            showDialogue(
              'razetta',
              'Razetta',
              'Tirai tenda mainannya tertutup rapat! Yuk ganti ke POV Razeline karena adik ahli main petak umpet di dalam tenda!',
              'warm'
            );
          }
          return;
        }
        if (action === 'toy_chest') {
          if (!isRazetta) {
            soundEngine.playPop();
            showDialogue(
              'razeline',
              'Razeline',
              'Kunci peti harta karun ini butuh ketelitian Kak Razetta! Yuk ganti ke POV Razetta untuk membukanya!',
              'imagination'
            );
            return;
          }
          soundEngine.playOpen();
          triggerBurst(e, 'sparkle');
          setProgress((p) => ({ ...p, l8ChestOpened: true }));
          showDialogue(
            'razetta',
            'Razetta',
            'Aha! Tutup petinya terbuka! Lihat, Remote Mobil Balap ada di dalam peti harta karun! Ayo diambil!',
            'clue'
          );
          return;
        }
        if (action === 'rc_remote') {
          completeLevel(8, e);
          return;
        }
        if (action === 'dinosaur') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Dinosaurus Hijau',
              'Roaaar! Jangan takut, aku dino ramah! Tadi Ayah menyembunyikan remote mobil di dalam tenda mainan buat kejutan!',
              'imagination',
              '🦕'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Boneka dinosaurus hijau! Coba cek mobil balap di lintasan dulu.', 'warm');
          }
          return;
        }
      }

      // ================= LEVEL 9: TAMAN PIKNIK KELUARGA (GRAND FINALE) =================
      if (levelId === 9) {
        if (action === 'photo_album') {
          if (isRazetta) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            setProgress((p) => ({ ...p, l9CheckedAlbum: true }));
            showDialogue(
              'razetta',
              'Razetta',
              'Halaman album pikniknya masih kosong menunggu foto keluarga! Yuk ikuti 3 jejak kelopak bunga di rumput taman!',
              'clue'
            );
          } else {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Album Foto Piknik',
              'Aku tidak sabar diisi foto keluarga yang ceria! Coba cek pakai kaca pembesar Kak Razetta dulu ya!',
              'imagination',
              '📒'
            );
          }
          return;
        }
        if (action.startsWith('petal_')) {
          const idx = Number(action.split('_')[1]);
          if (!progress.l9PetalsFound.includes(idx)) {
            soundEngine.playSparkle();
            triggerBurst(e, 'sparkle');
            const nextPetals = [...progress.l9PetalsFound, idx];
            setProgress((p) => ({ ...p, l9PetalsFound: nextPetals }));
            if (nextPetals.length >= 3) {
              showDialogue(
                pov === 'razeline' ? 'razeline' : 'razetta',
                pov === 'razeline' ? 'Razeline' : 'Razetta',
                'Semua 3 kelopak bunga sudah diikuti sampai bangku taman! Yuk ganti ke POV Kak Razetta dan klik bangku taman untuk menyusun urutan piknik Ayah!',
                'clue'
              );
            } else {
              showDialogue(
                pov === 'razeline' ? 'razeline' : 'razetta',
                pov === 'razeline' ? 'Razeline' : 'Razetta',
                `Ketemu kelopak bunga ke-${nextPetals.length} dari 3! Ayo ikuti kelopak bunga lainnya di rumput taman!`,
                'clue'
              );
            }
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Kelopak bunga ini sudah diperiksa! Lanjutkan ke kelopak berikutnya.', 'warm');
          }
          return;
        }
        if (action === 'park_bench') {
          if (progress.l9PetalsFound.length < 3) {
            soundEngine.playPop();
            showDialogue(
              isRazetta ? 'razetta' : 'razeline',
              isRazetta ? 'Razetta' : 'Razeline',
              'Wah, gitar Ayah ada di bangku taman! Yuk kumpulkan dulu 3 jejak kelopak bunga di rumput sebelum menyusun ingatan piknik!',
              'warm'
            );
            return;
          }
          if (!isRazetta) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Gitar Akustik Ayah',
              'Jreng-jreng! Tadi Ayah menyanyi di sini setelah memotret bunga! Ganti ke POV Kak Razetta untuk menyusun 3 kartu urutan piknik ya!',
              'imagination',
              '🎸'
            );
            return;
          }
          if (!progress.l9SequenceSolved) {
            soundEngine.playSparkle();
            setMemoryModalMode('picnic');
          } else {
            showDialogue('razetta', 'Razetta', 'Urutan piknik sudah ketemu! Sekarang ayo buka tutup keranjang piknik di sebelah kanan!', 'clue');
          }
          return;
        }
        if (action === 'picnic_basket') {
          if (!progress.l9SequenceSolved) {
            soundEngine.playPop();
            showDialogue(
              isRazetta ? 'razetta' : 'razeline',
              isRazetta ? 'Razetta' : 'Razeline',
              'Keranjang pikniknya penuh cemilan! Yuk ikuti dulu 3 kelopak bunga dan susun ingatan piknik di bangku taman!',
              'warm'
            );
            return;
          }
          soundEngine.playOpen();
          triggerBurst(e, 'sparkle');
          setProgress((p) => ({ ...p, l9BasketOpened: true }));
          showDialogue(
            'razeline',
            'Razeline',
            'Yeay! Tutup keranjang pikniknya terbuka! Itu dia Kamera Foto Keluarga Ayah berkilau di dalam! Ayo diambil!',
            'clue'
          );
          return;
        }
        if (action === 'family_camera') {
          completeLevel(9, e);
          return;
        }
        if (action === 'kite') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Layang-Layang Ceria',
              'Wiuuu! Dari langit aku melihat Ayah memotret bunga, lalu main gitar di bangku, lalu menyimpan sesuatu ke keranjang piknik!',
              'imagination',
              '🪁'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Layang-layangnya terbang tinggi sekali di langit biru!', 'warm');
          }
          return;
        }
        if (action === 'park_cat') {
          if (isRazeline) {
            soundEngine.playImagination();
            triggerBurst(e, 'bubbles');
            showDialogue(
              'object',
              'Kucing Taman Oranye',
              'Meooong! Aku tadi difoto Ayah lho! Habis itu Ayah menaruh kameranya di tempat yang aman dekat tikar dan keranjang!',
              'imagination',
              '🐱'
            );
          } else {
            soundEngine.playPop();
            showDialogue('razetta', 'Razetta', 'Halo kucing oranye yang manis! Coba kita ikuti jejak kelopak bunga di rumput.', 'warm');
          }
          return;
        }
      }
    },
    [levelId, pov, progress, completeLevel, showDialogue, triggerBurst]
  );

  const currentMeta = LEVELS[levelId];
  const stepCount = getLevelStepCount(levelId, progress);
  const ayahWearingGlasses = levelId !== 2 || screen === 'LEVEL_VICTORY';

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setPointerPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const showLevel2PuzzleBtn =
    levelId === 2 &&
    !progress.l2SequenceSolved &&
    (progress.l2CheckedLaptop || progress.l2CheckedStorybook || progress.l2PeekedUnderBed);

  const showLevel9PuzzleBtn =
    levelId === 9 && !progress.l9SequenceSolved && progress.l9PetalsFound.length >= 3;

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#FDF8F1] select-none">
      <ParticleCanvas burst={particleBurst} celebrating={screen === 'LEVEL_VICTORY'} />

      {screen === 'TITLE_MENU' ? (
        <TitleScreen
          pov={pov}
          onChangePov={handleChangePov}
          unlockedStickers={unlockedStickers}
          muted={muted}
          onToggleMute={handleToggleMute}
          canFullscreen={canFullscreen}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStartLevel={startLevel}
        />
      ) : (
        <div className="relative h-[100dvh] w-screen overflow-hidden flex flex-col bg-[#F7EEDD]">
          {/* PORTRAIT FALLBACK TOP DOCK (Portrait Only): Keeps Portrait Playable While Recommending Landscape 16:9 */}
          <div className="hidden portrait:block shrink-0 z-30 bg-[#FFFDF8]/95 border-b-2 border-[#E7D8C5] shadow-sm px-2.5 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2">
            {!dismissRotateHint && (
              <div className="flex items-center justify-between gap-2 mb-1.5 px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E] text-[11px] font-bold">
                <div className="flex items-center gap-1.5 min-w-0">
                  <RotateCw className="w-3.5 h-3.5 shrink-0 text-[#D97706]" />
                  <span className="truncate">Putar layar mendatar (16:9) agar ruangan lebih luas</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDismissRotateHint(true)}
                  aria-label="Tutup saran putar layar"
                  className="p-0.5 rounded-lg hover:bg-[#FDE68A] shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              {/* Row 1: Home + Level Progress + Zoom/Reset/Mute */}
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setScreen('TITLE_MENU');
                    }}
                    aria-label="Kembali ke Menu Utama"
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] active:scale-95 text-[#92400E] transition-transform cursor-pointer shrink-0"
                  >
                    <Home className="w-5 h-5" />
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-[#785A46] truncate">
                      <span>Lv {levelId}/9</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{currentMeta.roomName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-[#C2410C] font-extrabold shrink-0">
                        Jejak {stepCount}/{currentMeta.totalSteps}
                      </span>
                    </div>
                    <h1 className="font-display text-xs sm:text-sm font-extrabold text-[#3B2A20] leading-tight truncate">
                      {currentMeta.caseTitle}
                    </h1>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setMobileZoom((z) => !z);
                    }}
                    aria-label={mobileZoom ? 'Tampilkan seluruh ruangan' : 'Perbesar ruangan'}
                    aria-pressed={mobileZoom}
                    className={`flex items-center gap-1 h-10 px-2.5 rounded-xl border-2 text-xs font-extrabold transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                      mobileZoom
                        ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309]'
                        : 'bg-white border-[#E7D8C5] text-[#5C4636]'
                    }`}
                  >
                    {mobileZoom ? <ZoomOut className="w-4 h-4 shrink-0" /> : <ZoomIn className="w-4 h-4 shrink-0" />}
                    <span className="hidden min-[420px]:inline">{mobileZoom ? 'Pas' : 'Perbesar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => startLevel(levelId)}
                    aria-label="Ulangi Level"
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border-2 border-[#E7D8C5] text-[#5C4636] active:scale-95 transition-transform cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border-2 border-[#E7D8C5] text-[#5C4636] active:scale-95 transition-transform cursor-pointer"
                  >
                    {muted ? (
                      <VolumeX className="w-4 h-4 text-[#DC2626]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#16A34A]" />
                    )}
                  </button>

                  {canFullscreen && (
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label={isFullscreen ? 'Keluar Layar Penuh' : 'Masuk Layar Penuh'}
                      title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl border-2 active:scale-95 transition-transform cursor-pointer ${
                        isFullscreen
                          ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309]'
                          : 'bg-white border-[#E7D8C5] text-[#5C4636]'
                      }`}
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Row 2: Dual-POV Switcher + Puzzle Trigger */}
              <div className="flex items-center gap-1.5">
                <div
                  className="grid grid-cols-2 items-center gap-1 p-1 rounded-xl bg-[#F7EFE4] border border-[#E7D8C5] flex-1"
                  role="group"
                  aria-label="Ganti Sudut Pandang Detektif"
                >
                  <button
                    type="button"
                    onClick={() => handleChangePov('razetta')}
                    className={`flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                      pov === 'razetta'
                        ? 'bg-[#FEF3C7] text-[#B45309] ring-2 ring-[#F59E0B] shadow-sm'
                        : 'text-[#6B5444]'
                    }`}
                  >
                    <RazettaAvatar className="w-6 h-6 shrink-0" />
                    <span>POV Razetta</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChangePov('razeline')}
                    className={`flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                      pov === 'razeline'
                        ? 'bg-[#FCE7F3] text-[#BE185D] ring-2 ring-[#EC4899] shadow-sm'
                        : 'text-[#6B5444]'
                    }`}
                  >
                    <RazelineAvatar className="w-6 h-6 shrink-0" />
                    <span>POV Razeline</span>
                  </button>
                </div>

                {showLevel2PuzzleBtn && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setPov('razetta');
                      setMemoryModalMode('bedroom');
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-display font-extrabold text-xs shadow-md active:scale-95 transition-transform cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Puzzle className="w-4 h-4 shrink-0" />
                    <span>Susun Ingatan</span>
                  </button>
                )}

                {showLevel9PuzzleBtn && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setPov('razetta');
                      setMemoryModalMode('picnic');
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-display font-extrabold text-xs shadow-md active:scale-95 transition-transform cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Puzzle className="w-4 h-4 shrink-0" />
                    <span>Susun Ingatan</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Interactive 16:9 Storybook Room Stage (Default Full-Bleed 16:9 in Landscape) */}
          <div
            ref={stageRef}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={() => setPointerPos((p) => ({ ...p, visible: false }))}
            className="relative flex-1 min-h-0 w-full [container-type:size] overflow-hidden"
          >
            <div
              ref={mobileStageScrollRef}
              className={`w-full h-full flex items-center ${
                mobileZoom
                  ? 'portrait:overflow-auto portrait:justify-start portrait:p-2 landscape:overflow-hidden landscape:justify-center compact-landscape:p-1 tall-landscape:p-3 no-scrollbar'
                  : 'overflow-hidden justify-center p-1.5 compact-landscape:p-1 tall-landscape:p-3'
              }`}
            >
              <div
                className={`relative shrink-0 aspect-video rounded-2xl compact-landscape:rounded-xl tall-landscape:rounded-3xl overflow-hidden shadow-lg tall-landscape:shadow-xl transition-colors duration-200 border-3 compact-landscape:border-2 tall-landscape:border-4 ${
                  mobileZoom
                    ? 'portrait:w-[175vw] compact-landscape:w-[min(1440px,calc(100cqw-0.5rem),calc((100cqh-0.5rem)*16/9))] compact-landscape:h-[min(810px,calc(100cqh-0.5rem),calc((100cqw-0.5rem)*9/16))] tall-landscape:w-[min(1440px,calc(100cqw-1.5rem),calc((100cqh-1.5rem)*16/9))] tall-landscape:h-[min(810px,calc(100cqh-1.5rem),calc((100cqw-1.5rem)*9/16))]'
                    : 'w-[min(1440px,calc(100cqw-0.75rem),calc((100cqh-0.75rem)*16/9))] h-[min(810px,calc(100cqh-0.75rem),calc((100cqw-0.75rem)*9/16))] compact-landscape:w-[min(1440px,calc(100cqw-0.5rem),calc((100cqh-0.5rem)*16/9))] compact-landscape:h-[min(810px,calc(100cqh-0.5rem),calc((100cqw-0.5rem)*9/16))] tall-landscape:w-[min(1440px,calc(100cqw-1.5rem),calc((100cqh-1.5rem)*16/9))] tall-landscape:h-[min(810px,calc(100cqh-1.5rem),calc((100cqw-1.5rem)*9/16))]'
                } ${
                  pov === 'razetta'
                    ? 'border-[#F59E0B] bg-[#FFF7E6]'
                    : 'border-[#EC4899] bg-[#FDF2F8]'
                }`}
              >
                {levelId === 1 && (
                  <LivingRoomScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 2 && (
                  <BedroomScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 3 && (
                  <KitchenScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 4 && (
                  <PorchScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 5 && (
                  <GarageScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 6 && (
                  <StudyRoomScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 7 && (
                  <LaundryRoomScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 8 && (
                  <PlayroomScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
                {levelId === 9 && (
                  <PicnicParkScene pov={pov} progress={progress} onAction={handleSceneAction} />
                )}
              </div>
            </div>

            {/* Subtle Pan Hint when Zoomed in Portrait Mode */}
            {mobileZoom && (
              <div className="hidden portrait:block pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-xl bg-[#3B2A20]/75 text-[#FFFDF8] text-[11px] font-bold whitespace-nowrap shadow">
                ← Geser layar untuk melihat seluruh ruangan →
              </div>
            )}

            {/* Dual-POV Floating Cursor Indicator (Desktop Pointer Only) */}
            {pointerPos.visible && !showReceiptModal && !memoryModalMode && screen === 'PLAYING' && (
              <div
                className="hidden tall-landscape:flex pointer-events-none fixed z-20 items-center justify-center transition-opacity duration-150"
                style={{
                  left: (stageRef.current?.getBoundingClientRect().left ?? 0) + pointerPos.x + 18,
                  top: (stageRef.current?.getBoundingClientRect().top ?? 0) + pointerPos.y + 18,
                }}
                aria-hidden="true"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 ${
                    pov === 'razetta'
                      ? 'bg-[#FEF3C7]/90 border-[#F59E0B] text-[#B45309]'
                      : 'bg-[#FCE7F3]/90 border-[#EC4899] text-[#BE185D]'
                  }`}
                >
                  {pov === 'razetta' ? (
                    <Search className="w-4 h-4" />
                  ) : (
                    <Footprints className="w-4 h-4" />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* PORTRAIT FALLBACK BOTTOM DOCK (Portrait Only) */}
          <div className="hidden portrait:block shrink-0 z-30 bg-[#FFFDF8]/95 border-t-2 border-[#E7D8C5] shadow-[0_-4px_14px_rgba(92,62,42,0.08)] px-2.5 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
            <div className="flex flex-col gap-2">
              <div className="min-w-0">
                {speech && (
                  <div
                    key={speech.id}
                    className={`animate-pop-in flex items-center gap-2.5 rounded-2xl px-3 py-2 border-2 max-h-[20dvh] overflow-y-auto ${
                      speech.accent === 'imagination'
                        ? 'bg-[#FDF2F8] border-[#F472B6]'
                        : speech.accent === 'ayah'
                        ? 'bg-[#FFFBEB] border-[#F59E0B]'
                        : speech.accent === 'clue'
                        ? 'bg-[#F0F9FF] border-[#38BDF8]'
                        : 'bg-white border-[#E5D5C3]'
                    }`}
                  >
                    <SpeakerAvatar
                      speaker={speech.speaker}
                      className="w-10 h-10 shrink-0"
                      ayahGlasses={ayahWearingGlasses}
                      objectEmoji={speech.objectEmoji}
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-[11px] font-extrabold leading-tight ${
                          speech.accent === 'imagination'
                            ? 'text-[#BE185D]'
                            : speech.accent === 'ayah'
                            ? 'text-[#B45309]'
                            : speech.accent === 'clue'
                            ? 'text-[#0369A1]'
                            : 'text-[#9A3412]'
                        }`}
                      >
                        {speech.speakerName}
                      </p>
                      <p className="text-xs font-bold text-[#3B2A20] leading-snug mt-0.5">
                        {speech.text}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleCallAyah}
                className="animate-ayah-glow flex items-center justify-center gap-2 pl-2 pr-4 py-1.5 min-h-[48px] rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#F97316] hover:from-[#D97706] hover:to-[#EA580C] active:scale-[0.98] text-white border-2 border-[#FEF3C7] transition-transform cursor-pointer w-full"
              >
                <AyahIsmailAvatar
                  className="w-9 h-9 shrink-0"
                  wearingGlasses={ayahWearingGlasses}
                />
                <div className="text-left">
                  <p className="font-display text-sm font-extrabold leading-tight whitespace-nowrap">
                    Panggil Saja Ayah!
                  </p>
                  <p className="text-[11px] font-bold text-[#FEF3C7] leading-tight whitespace-nowrap">
                    Minta Petunjuk
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* DEFAULT 16:9 LANDSCAPE PERIMETER HUD OVERLAY (Mobile Landscape, Tablet Landscape, & Desktop) */}
          <div className="hidden landscape:flex pointer-events-none fixed inset-0 z-30 flex-col justify-between pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] pt-[max(0.4rem,env(safe-area-inset-top))] pb-[max(0.4rem,env(safe-area-inset-bottom))] tall-landscape:p-5">
            {/* TOP HUD ROW */}
            <div className="flex items-center justify-between gap-2 tall-landscape:gap-2.5">
              <div className="pointer-events-auto flex items-center gap-1.5 tall-landscape:gap-2.5 bg-[#FFFDF8]/92 border-2 border-[#E7D8C5] rounded-xl tall-landscape:rounded-2xl px-2 py-1 tall-landscape:px-3 tall-landscape:py-2 shadow-md min-w-0 max-w-[36vw] tall-landscape:max-w-none">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playPop();
                    setScreen('TITLE_MENU');
                  }}
                  aria-label="Kembali ke Menu Utama"
                  className="p-1.5 tall-landscape:p-2 rounded-lg tall-landscape:rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] transition-colors cursor-pointer shrink-0"
                >
                  <Home className="w-4 h-4 tall-landscape:w-5 tall-landscape:h-5" />
                </button>
                <div className="min-w-0 pr-0.5 tall-landscape:pr-1">
                  <div className="flex items-center gap-1 tall-landscape:gap-1.5 text-[10px] tall-landscape:text-xs font-bold text-[#785A46] truncate">
                    <span>Lv {levelId}/9</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{currentMeta.roomName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[#C2410C] font-extrabold shrink-0">
                      Jejak {stepCount}/{currentMeta.totalSteps}
                    </span>
                  </div>
                  <h1 className="font-display text-xs tall-landscape:text-base font-extrabold text-[#3B2A20] leading-tight truncate">
                    {currentMeta.caseTitle}
                  </h1>
                </div>
              </div>

              {/* Dual-POV Switcher */}
              <div
                className="pointer-events-auto flex items-center gap-1 tall-landscape:gap-1.5 p-1 tall-landscape:p-1.5 rounded-xl tall-landscape:rounded-2xl bg-[#FFFDF8]/92 border-2 border-[#E7D8C5] shadow-md shrink-0"
                role="group"
                aria-label="Ganti Sudut Pandang Detektif"
              >
                <button
                  type="button"
                  onClick={() => handleChangePov('razetta')}
                  className={`flex items-center gap-1.5 tall-landscape:gap-2 px-2 py-1 tall-landscape:px-3 tall-landscape:py-1.5 rounded-lg tall-landscape:rounded-xl text-[11px] tall-landscape:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                    pov === 'razetta'
                      ? 'bg-[#FEF3C7] text-[#B45309] ring-2 ring-[#F59E0B] shadow-sm'
                      : 'text-[#6B5444] hover:bg-[#FAF4EC]'
                  }`}
                >
                  <RazettaAvatar className="w-6 h-6 tall-landscape:w-8 tall-landscape:h-8 shrink-0" />
                  <span className="hidden min-[740px]:inline">POV Razetta</span>
                  <span className="min-[740px]:hidden">Razetta</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleChangePov('razeline')}
                  className={`flex items-center gap-1.5 tall-landscape:gap-2 px-2 py-1 tall-landscape:px-3 tall-landscape:py-1.5 rounded-lg tall-landscape:rounded-xl text-[11px] tall-landscape:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                    pov === 'razeline'
                      ? 'bg-[#FCE7F3] text-[#BE185D] ring-2 ring-[#EC4899] shadow-sm'
                      : 'text-[#6B5444] hover:bg-[#FAF4EC]'
                  }`}
                >
                  <RazelineAvatar className="w-6 h-6 tall-landscape:w-8 tall-landscape:h-8 shrink-0" />
                  <span className="hidden min-[740px]:inline">POV Razeline</span>
                  <span className="min-[740px]:hidden">Razeline</span>
                </button>
              </div>

              {/* Right Utility Buttons */}
              <div className="pointer-events-auto flex items-center gap-1.5 tall-landscape:gap-2 shrink-0">
                {showLevel2PuzzleBtn && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setPov('razetta');
                      setMemoryModalMode('bedroom');
                    }}
                    className="flex items-center gap-1 tall-landscape:gap-1.5 px-2.5 py-1.5 tall-landscape:px-3.5 tall-landscape:py-2.5 rounded-xl tall-landscape:rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-display font-extrabold text-[11px] tall-landscape:text-sm shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
                  >
                    <Puzzle className="w-3.5 h-3.5 tall-landscape:w-4 tall-landscape:h-4 shrink-0" />
                    <span className="hidden tall-landscape:inline">Susun Ingatan Ayah</span>
                    <span className="tall-landscape:hidden">Ingatan</span>
                  </button>
                )}

                {showLevel9PuzzleBtn && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setPov('razetta');
                      setMemoryModalMode('picnic');
                    }}
                    className="flex items-center gap-1 tall-landscape:gap-1.5 px-2.5 py-1.5 tall-landscape:px-3.5 tall-landscape:py-2.5 rounded-xl tall-landscape:rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-display font-extrabold text-[11px] tall-landscape:text-sm shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
                  >
                    <Puzzle className="w-3.5 h-3.5 tall-landscape:w-4 tall-landscape:h-4 shrink-0" />
                    <span className="hidden tall-landscape:inline">Susun Ingatan Piknik</span>
                    <span className="tall-landscape:hidden">Ingatan</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => startLevel(levelId)}
                  aria-label="Ulangi Level"
                  title="Ulangi Level"
                  className="p-2 tall-landscape:p-2.5 rounded-xl tall-landscape:rounded-2xl bg-[#FFFDF8]/92 hover:bg-white border-2 border-[#E7D8C5] text-[#5C4636] shadow-md transition-transform active:scale-95 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 tall-landscape:w-5 tall-landscape:h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
                  className="p-2 tall-landscape:p-2.5 rounded-xl tall-landscape:rounded-2xl bg-[#FFFDF8]/92 hover:bg-white border-2 border-[#E7D8C5] text-[#5C4636] shadow-md transition-transform active:scale-95 cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="w-4 h-4 tall-landscape:w-5 tall-landscape:h-5 text-[#DC2626]" />
                  ) : (
                    <Volume2 className="w-4 h-4 tall-landscape:w-5 tall-landscape:h-5 text-[#16A34A]" />
                  )}
                </button>

                {canFullscreen && (
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Keluar Layar Penuh' : 'Masuk Layar Penuh'}
                    title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
                    className={`p-2 tall-landscape:p-2.5 rounded-xl tall-landscape:rounded-2xl border-2 shadow-md transition-transform active:scale-95 cursor-pointer ${
                      isFullscreen
                        ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309]'
                        : 'bg-[#FFFDF8]/92 hover:bg-white border-[#E7D8C5] text-[#5C4636]'
                    }`}
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4 tall-landscape:w-5 tall-landscape:h-5" />
                    ) : (
                      <Maximize2 className="w-4 h-4 tall-landscape:w-5 tall-landscape:h-5" />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* BOTTOM HUD ROW */}
            <div className="flex items-end justify-between gap-2 tall-landscape:gap-3">
              <div className="pointer-events-auto flex-1 max-w-[66vw] tall-landscape:max-w-2xl min-w-0">
                {speech && (
                  <div
                    key={speech.id}
                    className={`animate-pop-in flex items-center gap-2 tall-landscape:gap-3.5 rounded-2xl tall-landscape:rounded-3xl px-2.5 py-1.5 tall-landscape:px-4 tall-landscape:py-3 shadow-lg border-2 tall-landscape:border-3 ${
                      speech.accent === 'imagination'
                        ? 'bg-[#FDF2F8]/95 border-[#F472B6]'
                        : speech.accent === 'ayah'
                        ? 'bg-[#FFFBEB]/95 border-[#F59E0B]'
                        : speech.accent === 'clue'
                        ? 'bg-[#F0F9FF]/95 border-[#38BDF8]'
                        : 'bg-[#FFFDF8]/95 border-[#E5D5C3]'
                    }`}
                  >
                    <SpeakerAvatar
                      speaker={speech.speaker}
                      className="w-9 h-9 tall-landscape:w-14 tall-landscape:h-14 shrink-0"
                      ayahGlasses={ayahWearingGlasses}
                      objectEmoji={speech.objectEmoji}
                    />
                    <div className="min-w-0 flex-1 max-h-[48px] tall-landscape:max-h-none overflow-y-auto no-scrollbar">
                      <p
                        className={`text-[10px] tall-landscape:text-xs font-extrabold leading-tight ${
                          speech.accent === 'imagination'
                            ? 'text-[#BE185D]'
                            : speech.accent === 'ayah'
                            ? 'text-[#B45309]'
                            : speech.accent === 'clue'
                            ? 'text-[#0369A1]'
                            : 'text-[#9A3412]'
                        }`}
                      >
                        {speech.speakerName}
                      </p>
                      <p className="text-[11px] tall-landscape:text-[15px] font-bold text-[#3B2A20] leading-tight tall-landscape:leading-snug mt-0.5">
                        {speech.text}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleCallAyah}
                className="pointer-events-auto animate-ayah-glow flex items-center gap-1.5 tall-landscape:gap-2.5 pl-1.5 pr-3 py-1 tall-landscape:pl-2 tall-landscape:pr-5 tall-landscape:py-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#F97316] hover:from-[#D97706] hover:to-[#EA580C] active:scale-95 text-white border-2 tall-landscape:border-3 border-[#FEF3C7] transition-transform cursor-pointer shrink-0"
              >
                <AyahIsmailAvatar
                  className="w-8 h-8 tall-landscape:w-12 tall-landscape:h-12 shrink-0"
                  wearingGlasses={ayahWearingGlasses}
                />
                <div className="text-left">
                  <p className="font-display text-xs tall-landscape:text-base font-extrabold leading-tight whitespace-nowrap">
                    Panggil Saja Ayah!
                  </p>
                  <p className="text-[10px] tall-landscape:text-[11px] font-bold text-[#FEF3C7] leading-tight whitespace-nowrap">
                    Minta Petunjuk
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* MODALS */}
          {showReceiptModal && (
            <ReceiptModal
              onClose={() => {
                soundEngine.playPop();
                setShowReceiptModal(false);
                showDialogue(
                  'razetta',
                  'Razetta',
                  'Aha! Catatan di struk bilang kotak martabaknya ditaruh di dekat TV! Ayo kita klik dan angkat kotak martabaknya!',
                  'clue'
                );
              }}
            />
          )}

          {memoryModalMode && (
            <MemorySequenceModal
              mode={memoryModalMode}
              onClose={() => {
                soundEngine.playPop();
                setMemoryModalMode(null);
              }}
              onSolved={() => {
                const solvedMode = memoryModalMode;
                setMemoryModalMode(null);
                if (solvedMode === 'bedroom') {
                  setProgress((p) => ({ ...p, l2SequenceSolved: true }));
                  setParticleBurst({ x: 0.68, y: 0.48, type: 'sparkle' });
                  showDialogue(
                    'razetta',
                    'Razetta',
                    'Pintar sekali! Setelah membacakan dongeng, Ayah meletakkan kacamatanya dekat kasur... Lihat! Boneka beruang Razeline sedang memakainya! Ayo klik boneka beruangnya!',
                    'clue'
                  );
                } else {
                  setProgress((p) => ({ ...p, l9SequenceSolved: true }));
                  setParticleBurst({ x: 0.78, y: 0.7, type: 'sparkle' });
                  showDialogue(
                    'razetta',
                    'Razetta',
                    'Hebat sekali! Setelah main gitar di bangku taman, Ayah menyimpan kameranya di dalam keranjang piknik! Ayo buka tutup keranjang pikniknya!',
                    'clue'
                  );
                }
              }}
            />
          )}

          {screen === 'LEVEL_VICTORY' && (
            <VictoryModal
              levelId={levelId}
              unlockedStickers={unlockedStickers}
              onNextLevel={() => {
                if (levelId < 9) {
                  startLevel((levelId + 1) as LevelId);
                }
              }}
              onReplay={() => startLevel(levelId)}
              onBackToMenu={() => {
                soundEngine.playPop();
                setScreen('TITLE_MENU');
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
