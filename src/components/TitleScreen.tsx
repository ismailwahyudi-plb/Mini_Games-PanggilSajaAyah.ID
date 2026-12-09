import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Award, Search, Footprints, RotateCw, X, Maximize2, Minimize2 } from 'lucide-react';
import { CharacterPOV, LevelId } from '../types/game';
import { CHAPTERS, LEVELS, LEVEL_ORDER } from '../data/levels';
import {
  AyahIsmailAvatar,
  BundaNiaAvatar,
  RazelineAvatar,
  RazettaAvatar,
  StickerBadgeSVG,
} from './Characters';

interface TitleScreenProps {
  pov: CharacterPOV;
  onChangePov: (pov: CharacterPOV) => void;
  unlockedStickers: LevelId[];
  muted: boolean;
  onToggleMute: () => void;
  canFullscreen: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartLevel: (levelId: LevelId) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  pov,
  onChangePov,
  unlockedStickers,
  muted,
  onToggleMute,
  canFullscreen,
  isFullscreen,
  onToggleFullscreen,
  onStartLevel,
}) => {
  const nextRecommendedLevel: LevelId =
    LEVEL_ORDER.find((id) => !unlockedStickers.includes(id)) ?? 1;

  const [activeChapter, setActiveChapter] = useState<1 | 2 | 3>(LEVELS[nextRecommendedLevel].chapter);
  const [showStickers, setShowStickers] = useState(false);
  const [dismissRotateHint, setDismissRotateHint] = useState(false);

  const chapterLevels = CHAPTERS.find((c) => c.id === activeChapter)?.levels ?? [1, 2, 3];

  const getCardAccent = (id: LevelId) => {
    const styles: Record<LevelId, string> = {
      1: 'border-[#F59E0B] hover:bg-[#FFFBEB]',
      2: 'border-[#38BDF8] hover:bg-[#F0F9FF]',
      3: 'border-[#22C55E] hover:bg-[#F0FDF4]',
      4: 'border-[#EAB308] hover:bg-[#FEFCE8]',
      5: 'border-[#F97316] hover:bg-[#FFF7ED]',
      6: 'border-[#A855F7] hover:bg-[#FAF5FF]',
      7: 'border-[#06B6D4] hover:bg-[#ECFEFF]',
      8: 'border-[#EC4899] hover:bg-[#FDF2F8]',
      9: 'border-[#D97706] hover:bg-[#FFFBEB]',
    };
    return styles[id];
  };

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden portrait:overflow-y-auto bg-gradient-to-b from-[#FFF8EB] via-[#FEF1D6] to-[#FDE4B8] flex flex-col items-center">
      {/* Atmospheric Storybook Backdrop SVG */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="fixed inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="sun-glow" cx="50%" cy="22%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#sun-glow)" />
        <rect x="70" y="90" width="220" height="290" rx="110" fill="#E0F2FE" opacity="0.7" />
        <rect x="1150" y="90" width="220" height="290" rx="110" fill="#E0F2FE" opacity="0.7" />
        <path d="M0 680 Q720 635 1440 680 L1440 900 L0 900 Z" fill="#E7C299" opacity="0.65" />
        <ellipse cx="720" cy="790" rx="540" ry="110" fill="#FCE7F3" opacity="0.7" />
        <circle cx="240" cy="180" r="8" fill="#FACC15" opacity="0.6" />
        <circle cx="1190" cy="210" r="10" fill="#FB7185" opacity="0.5" />
        <circle cx="1050" cy="130" r="6" fill="#38BDF8" opacity="0.6" />
        <circle cx="380" cy="120" r="6" fill="#4ADE80" opacity="0.6" />
      </svg>

      {/* 16:9 Landscape-Default Inner Container */}
      <div className="relative z-10 w-full h-full landscape:max-w-[max(100%,calc(100dvh*16/9))] flex flex-col justify-between">
        {/* Top Perimeter Utility Row */}
        <div className="flex items-center justify-between gap-2 pl-[max(0.875rem,env(safe-area-inset-left))] pr-[max(0.875rem,env(safe-area-inset-right))] tall-landscape:px-8 pt-[max(0.5rem,env(safe-area-inset-top))] compact-landscape:pt-1.5 tall-landscape:pt-4 shrink-0">
          <div className="text-xs tall-landscape:text-sm font-extrabold text-[#9A3412] tracking-tight truncate">
            PanggilSajaAyah.ID
            <span className="hidden landscape:inline"> · 9 Level Petualangan</span>
          </div>

          <div className="flex items-center gap-1.5 tall-landscape:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowStickers((v) => !v)}
              className="flex items-center gap-1.5 tall-landscape:gap-2 px-3 compact-landscape:px-2.5 compact-landscape:py-1 tall-landscape:px-4 py-1.5 tall-landscape:py-2 min-h-[34px] tall-landscape:min-h-[40px] rounded-xl tall-landscape:rounded-2xl bg-white/90 hover:bg-white border-2 border-[#FCD34D] text-[#92400E] font-bold text-xs tall-landscape:text-sm shadow-sm transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <Award className="w-3.5 h-3.5 tall-landscape:w-4 tall-landscape:h-4 text-[#D97706] shrink-0" />
              <span className="portrait:hidden">Album Stiker</span>
              <span className="landscape:hidden">Stiker</span>
              <span className="tabular-nums font-extrabold text-[#EA580C]">
                {unlockedStickers.length}/9
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
              className="flex items-center justify-center gap-1.5 px-2.5 tall-landscape:px-3.5 py-1.5 compact-landscape:py-1 tall-landscape:py-2 min-h-[34px] min-w-[34px] tall-landscape:min-h-[40px] rounded-xl tall-landscape:rounded-2xl bg-white/90 hover:bg-white border-2 border-[#E5D5C3] text-[#5C4636] font-bold text-xs tall-landscape:text-sm shadow-sm transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-[#DC2626]" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#16A34A]" />
              )}
              <span className="hidden landscape:inline">{muted ? 'Bisu' : 'Suara'}</span>
            </button>

            {canFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Keluar Layar Penuh' : 'Masuk Layar Penuh'}
                title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
                className={`flex items-center justify-center gap-1.5 px-2.5 tall-landscape:px-3.5 py-1.5 compact-landscape:py-1 tall-landscape:py-2 min-h-[34px] min-w-[34px] tall-landscape:min-h-[40px] rounded-xl tall-landscape:rounded-2xl border-2 font-bold text-xs tall-landscape:text-sm shadow-sm transition-transform active:scale-95 cursor-pointer whitespace-nowrap ${
                  isFullscreen
                    ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309]'
                    : 'bg-white/90 hover:bg-white border-[#E5D5C3] text-[#5C4636]'
                }`}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 shrink-0" />
                ) : (
                  <Maximize2 className="w-4 h-4 shrink-0" />
                )}
                <span className="hidden landscape:inline">
                  {isFullscreen ? 'Keluar' : 'Layar Penuh'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Dismissible Landscape 16:9 Recommendation Strip (Portrait Only) */}
        {!dismissRotateHint && (
          <div className="hidden portrait:flex items-center justify-between gap-2 mx-3.5 mt-2 px-3 py-1.5 rounded-xl bg-[#FEF3C7]/95 border border-[#F59E0B] text-[#92400E] text-[11px] font-bold shadow-sm shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <RotateCw className="w-3.5 h-3.5 shrink-0 text-[#D97706]" />
              <span className="truncate">Putar layar mendatar (16:9) untuk tampilan terbaik</span>
            </div>
            <button
              type="button"
              onClick={() => setDismissRotateHint(true)}
              aria-label="Tutup saran putar layar"
              className="p-1 rounded-lg hover:bg-[#FDE68A] shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Center Storybook Stage */}
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center px-3.5 compact-landscape:px-4 tall-landscape:px-8 py-1.5 compact-landscape:py-0.5 max-w-5xl w-full mx-auto">
          {/* Hero Lockup: Side-by-side with characters on compact 16:9 mobile landscape, stacked on desktop & portrait */}
          <div className="flex flex-col compact-landscape:flex-row items-center justify-center compact-landscape:gap-3 w-full mb-2 compact-landscape:mb-1.5 tall-landscape:mb-2.5">
            {/* Left Characters (always paired in compact-landscape; all 4 shown together in portrait & tall-landscape) */}
            <div className="flex items-center justify-center gap-2 compact-landscape:gap-1.5 tall-landscape:gap-5 mb-1 compact-landscape:mb-0 tall-landscape:mb-1.5">
              <div className="animate-gentle-float" style={{ animationDelay: '0s' }}>
                <AyahIsmailAvatar className="w-11 h-11 compact-landscape:w-10 compact-landscape:h-10 tall-landscape:w-18 tall-landscape:h-18 drop-shadow-md" />
              </div>
              <div className="animate-gentle-float" style={{ animationDelay: '0.35s' }}>
                <RazettaAvatar className="w-14 h-14 compact-landscape:w-12 compact-landscape:h-12 tall-landscape:w-22 tall-landscape:h-22 drop-shadow-lg" />
              </div>
              <div className="compact-landscape:hidden animate-gentle-float" style={{ animationDelay: '0.65s' }}>
                <RazelineAvatar className="w-14 h-14 tall-landscape:w-22 tall-landscape:h-22 drop-shadow-lg" />
              </div>
              <div className="compact-landscape:hidden animate-gentle-float" style={{ animationDelay: '0.95s' }}>
                <BundaNiaAvatar className="w-11 h-11 tall-landscape:w-18 tall-landscape:h-18 drop-shadow-md" />
              </div>
            </div>

            {/* Bespoke Storybook Inline SVG Title Lockup */}
            <div className="w-full max-w-[330px] compact-landscape:max-w-[270px] tall-landscape:max-w-[540px] text-center">
              <svg
                viewBox="0 0 720 128"
                className="w-full mx-auto h-auto drop-shadow-sm"
                role="img"
                aria-label="Detektif Kecil: Jejak Barang Hilang"
              >
                <defs>
                  <linearGradient id="title-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#C2410C" />
                  </linearGradient>
                </defs>
                <path
                  d="M135 84 L585 84 L568 118 L152 118 Z"
                  fill="#FDE047"
                  stroke="#D97706"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <text
                  x="360"
                  y="62"
                  textAnchor="middle"
                  fontFamily="Bricolage Grotesque, sans-serif"
                  fontSize="60"
                  fontWeight="800"
                  fill="#FFFFFF"
                  stroke="#7C2D12"
                  strokeWidth="12"
                  strokeLinejoin="round"
                >
                  Detektif Kecil
                </text>
                <text
                  x="360"
                  y="62"
                  textAnchor="middle"
                  fontFamily="Bricolage Grotesque, sans-serif"
                  fontSize="60"
                  fontWeight="800"
                  fill="url(#title-grad)"
                >
                  Detektif Kecil
                </text>
                <text
                  x="360"
                  y="108"
                  textAnchor="middle"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="21"
                  fontWeight="800"
                  fill="#7C2D12"
                >
                  Jejak Barang Hilang · PanggilSajaAyah.ID
                </text>
              </svg>
            </div>

            {/* Right Characters (shown beside title in compact-landscape only) */}
            <div className="hidden compact-landscape:flex items-center justify-center gap-1.5">
              <div className="animate-gentle-float" style={{ animationDelay: '0.65s' }}>
                <RazelineAvatar className="w-12 h-12 drop-shadow-lg" />
              </div>
              <div className="animate-gentle-float" style={{ animationDelay: '0.95s' }}>
                <BundaNiaAvatar className="w-10 h-10 drop-shadow-md" />
              </div>
            </div>
          </div>

          {/* Primary Play CTA + Character POV Toggle Row */}
          <div className="flex flex-col landscape:flex-row items-stretch landscape:items-center justify-center gap-2 tall-landscape:gap-3 mb-2.5 compact-landscape:mb-1.5 tall-landscape:mb-4 w-full max-w-md landscape:max-w-none">
            <button
              type="button"
              onClick={() => onStartLevel(nextRecommendedLevel)}
              className="flex items-center justify-center gap-2 px-6 compact-landscape:px-4 tall-landscape:px-7 py-2.5 compact-landscape:py-1.5 tall-landscape:py-3.5 min-h-[44px] compact-landscape:min-h-[36px] rounded-2xl compact-landscape:rounded-xl bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.97] text-white font-display text-base compact-landscape:text-sm tall-landscape:text-lg font-extrabold shadow-lg border-b-4 compact-landscape:border-b-3 border-[#C2410C] transition-transform cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 tall-landscape:w-5 tall-landscape:h-5 fill-current shrink-0" />
              <span>
                {unlockedStickers.length === 0
                  ? 'Mulai Bermain'
                  : unlockedStickers.length < 9
                  ? `Lanjut Level ${nextRecommendedLevel}`
                  : 'Main Lagi dari Level 1'}
              </span>
            </button>

            {/* Dual POV Switcher */}
            <div
              className="grid grid-cols-2 landscape:flex items-center gap-1.5 compact-landscape:gap-1 p-1.5 compact-landscape:p-1 rounded-2xl compact-landscape:rounded-xl bg-white/95 border-2 border-[#E5D5C3] shadow-sm"
              role="group"
              aria-label="Pilih Sudut Pandang Karakter"
            >
              <button
                type="button"
                onClick={() => onChangePov('razetta')}
                className={`flex items-center justify-center gap-1.5 px-3 compact-landscape:px-2.5 tall-landscape:px-3.5 py-1.5 compact-landscape:py-1 tall-landscape:py-2 min-h-[38px] compact-landscape:min-h-[32px] rounded-xl compact-landscape:rounded-lg text-xs tall-landscape:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  pov === 'razetta'
                    ? 'bg-[#FEF3C7] text-[#B45309] ring-2 ring-[#F59E0B] shadow-sm'
                    : 'text-[#6B5444] hover:bg-[#FAF5EF]'
                }`}
              >
                <Search className="w-3.5 h-3.5 tall-landscape:w-4 tall-landscape:h-4 shrink-0" />
                <span>POV Razetta</span>
              </button>
              <button
                type="button"
                onClick={() => onChangePov('razeline')}
                className={`flex items-center justify-center gap-1.5 px-3 compact-landscape:px-2.5 tall-landscape:px-3.5 py-1.5 compact-landscape:py-1 tall-landscape:py-2 min-h-[38px] compact-landscape:min-h-[32px] rounded-xl compact-landscape:rounded-lg text-xs tall-landscape:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  pov === 'razeline'
                    ? 'bg-[#FCE7F3] text-[#BE185D] ring-2 ring-[#EC4899] shadow-sm'
                    : 'text-[#6B5444] hover:bg-[#FAF5EF]'
                }`}
              >
                <Footprints className="w-3.5 h-3.5 tall-landscape:w-4 tall-landscape:h-4 shrink-0" />
                <span>POV Razeline</span>
              </button>
            </div>
          </div>

          {/* 3-Chapter Segmented Selector (Levels 1-3, 4-6, 7-9) */}
          <div
            className="grid grid-cols-3 gap-1 tall-landscape:gap-1.5 p-1 tall-landscape:p-1.5 rounded-2xl compact-landscape:rounded-xl bg-white/90 border-2 border-[#E7D8C5] shadow-sm mb-2.5 compact-landscape:mb-1.5 tall-landscape:mb-3 w-full max-w-2xl"
            role="tablist"
            aria-label="Pilih Bab Petualangan"
          >
            {CHAPTERS.map((chap) => {
              const doneCount = chap.levels.filter((lvl) => unlockedStickers.includes(lvl)).length;
              const isSelected = activeChapter === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveChapter(chap.id)}
                  className={`w-full px-1.5 landscape:px-2.5 tall-landscape:px-3 py-1.5 compact-landscape:py-1 tall-landscape:py-2 min-h-[40px] compact-landscape:min-h-[30px] rounded-xl compact-landscape:rounded-lg transition-all cursor-pointer flex flex-col landscape:flex-row items-center justify-center landscape:gap-1 text-center ${
                    isSelected
                      ? 'bg-[#F97316] text-white shadow-sm'
                      : 'text-[#6B5444] hover:bg-[#FEF3C7]/60'
                  }`}
                >
                  <span className="text-xs compact-landscape:text-[11px] tall-landscape:text-sm font-extrabold leading-tight whitespace-nowrap truncate max-w-full">
                    {chap.title}
                    <span className="hidden landscape:inline">: {chap.subtitle}</span>
                    <span
                      className={`landscape:hidden ml-1 tabular-nums ${
                        isSelected ? 'text-[#FEF3C7]' : 'text-[#B45309]'
                      }`}
                    >
                      ({doneCount}/3)
                    </span>
                  </span>
                  <span
                    className={`landscape:hidden text-[10px] font-bold leading-tight truncate max-w-full mt-0.5 ${
                      isSelected ? 'text-[#FFEDD5]' : 'text-[#785A46]'
                    }`}
                  >
                    {chap.subtitle}
                  </span>
                  <span
                    className={`hidden landscape:inline text-[11px] tall-landscape:text-sm font-extrabold tabular-nums shrink-0 ${
                      isSelected ? 'text-[#FEF3C7]' : 'text-[#B45309]'
                    }`}
                  >
                    ({doneCount}/3)
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3 Playable Level Cards for Selected Chapter (Strictly Uniform Size Across All Chapters) */}
          <div className="grid grid-cols-1 landscape:grid-cols-3 gap-2.5 compact-landscape:gap-2 tall-landscape:gap-3.5 w-full max-w-4xl">
            {chapterLevels.map((id) => {
              const level = LEVELS[id];
              const completed = unlockedStickers.includes(id);

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onStartLevel(id)}
                  className={`group w-full h-[88px] compact-landscape:h-[82px] tall-landscape:h-[112px] flex items-center gap-3 compact-landscape:gap-2 tall-landscape:gap-3.5 text-left px-3.5 compact-landscape:px-2.5 tall-landscape:px-4 py-2.5 compact-landscape:py-2 tall-landscape:py-3 rounded-2xl compact-landscape:rounded-xl bg-white/95 border-3 compact-landscape:border-2 ${getCardAccent(
                    id
                  )} shadow-md transition-transform tall-landscape:hover:-translate-y-1 active:scale-[0.98] cursor-pointer`}
                >
                  <StickerBadgeSVG
                    levelId={id}
                    unlocked={completed}
                    className="w-13 h-13 compact-landscape:w-11 compact-landscape:h-11 tall-landscape:w-16 tall-landscape:h-16 shrink-0"
                  />
                  <div className="min-w-0 flex-1 flex flex-col justify-center">
                    <p className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-bold text-[#785A46] truncate">
                      Level {id} · {level.roomName}
                    </p>
                    <h3 className="font-display text-sm compact-landscape:text-xs tall-landscape:text-[15px] font-extrabold text-[#3B2A20] leading-snug mt-0.5 line-clamp-2">
                      {level.caseTitle}
                    </h3>
                    <p className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-semibold text-[#6B5444] mt-0.5 tall-landscape:mt-1 truncate">
                      {completed
                        ? 'Selesai · Stiker Terkumpul'
                        : id === 9
                        ? 'Misi Final · Mainkan →'
                        : 'Siap Dimainkan →'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Flat Control-Hint Line at Bottom */}
        <div className="text-center pb-[max(0.5rem,env(safe-area-inset-bottom))] compact-landscape:pb-1 tall-landscape:pb-3.5 pt-1 px-4 shrink-0">
          <p className="tall-landscape:hidden text-[10px] portrait:text-[11px] font-bold text-[#6B5444]">
            Sentuh benda untuk memeriksa · Ganti POV Razetta &amp; Razeline kapan saja
          </p>
          <p className="hidden tall-landscape:block text-xs sm:text-sm font-bold text-[#6B5444]">
            Klik atau sentuh benda untuk memeriksa · Tab ganti POV Razetta / Razeline · H Panggil Ayah · M Suara
          </p>
        </div>
      </div>

      {/* Collectible 9-Sticker Album Modal */}
      {showStickers && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#3B2A20]/45 p-3 compact-landscape:p-2 tall-landscape:p-4 animate-pop-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sticker-album-title"
        >
          <div className="w-full max-w-2xl rounded-3xl compact-landscape:rounded-2xl bg-[#FFFDF8] border-4 border-[#F59E0B] shadow-2xl p-4 compact-landscape:p-3 tall-landscape:p-6 text-center max-h-[92dvh] overflow-y-auto">
            <h2
              id="sticker-album-title"
              className="font-display text-xl compact-landscape:text-base tall-landscape:text-2xl font-extrabold text-[#3B2A20]"
            >
              Album Stiker Detektif Kecil ({unlockedStickers.length}/9)
            </h2>
            <p className="text-xs tall-landscape:text-sm font-semibold text-[#785A46] mt-0.5 mb-3 compact-landscape:mb-2 tall-landscape:mb-5">
              Kumpulkan semua 9 stiker dengan membantu Ayah Ismail di setiap ruangan!
            </p>
            <div className="grid grid-cols-3 compact-landscape:grid-cols-5 gap-2 compact-landscape:gap-1.5 tall-landscape:gap-4 mb-4 compact-landscape:mb-2.5 tall-landscape:mb-6">
              {LEVEL_ORDER.map((id) => {
                const unlocked = unlockedStickers.includes(id);
                const sticker = LEVELS[id].sticker;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setShowStickers(false);
                      onStartLevel(id);
                    }}
                    className="flex flex-col items-center p-2 compact-landscape:p-1.5 tall-landscape:p-2.5 rounded-2xl compact-landscape:rounded-xl hover:bg-[#FEF3C7]/60 active:scale-95 transition-all cursor-pointer"
                  >
                    <StickerBadgeSVG
                      levelId={id}
                      unlocked={unlocked}
                      className="w-14 h-14 compact-landscape:w-11 compact-landscape:h-11 tall-landscape:w-20 tall-landscape:h-20"
                    />
                    <p className="font-display text-[11px] compact-landscape:text-[10px] tall-landscape:text-sm font-extrabold text-[#3B2A20] mt-1 leading-tight">
                      {unlocked ? sticker.title : `Level ${id}`}
                    </p>
                    <p className="text-[10px] compact-landscape:hidden tall-landscape:block tall-landscape:text-[11px] font-semibold text-[#785A46] mt-0.5 leading-tight">
                      {unlocked ? sticker.subtitle : LEVELS[id].roomName}
                    </p>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setShowStickers(false)}
              className="w-full landscape:w-auto px-7 py-2.5 compact-landscape:py-1.5 tall-landscape:py-3 rounded-2xl compact-landscape:rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-display font-extrabold text-sm tall-landscape:text-base cursor-pointer whitespace-nowrap"
            >
              Tutup Album
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
