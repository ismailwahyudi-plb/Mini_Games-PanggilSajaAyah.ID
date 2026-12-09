import React from 'react';
import { LevelId } from '../types/game';
import { LEVELS } from '../data/levels';
import { AyahIsmailAvatar, BundaNiaAvatar, HighFiveIllustration, StickerBadgeSVG } from './Characters';

interface VictoryModalProps {
  levelId: LevelId;
  unlockedStickers: LevelId[];
  onNextLevel: () => void;
  onReplay: () => void;
  onBackToMenu: () => void;
}

const CELEBRATION_QUOTES: Record<LevelId, string> = {
  1: 'Hore! Kunci motor Ayah ketemu! Terima kasih ya Razetta dan Razeline!',
  2: 'Haha! Ternyata kacamata Ayah dipakai boneka beruang Razeline! Sekarang Ayah bisa melihat jelas lagi!',
  3: 'Yeay! Kotak bekal biru Ayah selamat dari kulkas! Ayo kita berangkat piknik bersama!',
  4: 'Asyik! Topi jerami berkebun Ayah ketemu di bangku teras! Sekarang kepala Ayah tidak kepanasan lagi!',
  5: 'Mantap! Pompa ban mininya ketemu! Yuk kita pompa ban sepeda Razeline lalu gowes pagi bersama!',
  6: 'Alhamdulillah! Buku Resep Rahasia keluarga sudah ketemu! Sore ini kita bikin kue bolu pandan spesial!',
  7: 'Wah, jam tangan biru Ayah ketemu dengan aman di keranjang handuk! Hebat sekali mata detektif kalian!',
  8: 'Vroom-vroom! Remote mobil balap sudah ketemu di dalam tenda mainan! Siap-siap lomba balap keluarga!',
  9: 'Cekrek! Kamera kenangan keluarga ketemu! Kalian berdua resmi menjadi Master Detektif Kecil terhebat!',
};

export const VictoryModal: React.FC<VictoryModalProps> = ({
  levelId,
  unlockedStickers,
  onNextLevel,
  onReplay,
  onBackToMenu,
}) => {
  const meta = LEVELS[levelId];
  const hasNext = levelId < 9;
  const allComplete = unlockedStickers.length >= 9;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#3B2A20]/50 p-3 compact-landscape:p-2 tall-landscape:p-4 animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      <div className="w-full max-w-xl max-h-[94dvh] overflow-y-auto rounded-3xl compact-landscape:rounded-2xl tall-landscape:rounded-[2rem] bg-[#FFFDF8] border-4 border-[#F59E0B] shadow-2xl p-4 compact-landscape:p-3.5 tall-landscape:p-7 text-center text-[#3B2A20] relative">
        <p className="text-xs compact-landscape:text-[11px] tall-landscape:text-sm font-extrabold text-[#EA580C]">
          Level {levelId} Selesai · {meta.roomName}
        </p>
        <h2
          id="victory-title"
          className="font-display text-2xl compact-landscape:text-xl tall-landscape:text-4xl font-extrabold text-[#3B2A20] mt-0.5 tall-landscape:mt-1 leading-tight"
        >
          {allComplete && !hasNext ? 'Tos! Semua 9 Misi Selesai!' : 'Tos! Detektif Hebat!'}
        </h2>

        <div className="flex flex-row items-center justify-center gap-3 tall-landscape:gap-4 my-3 compact-landscape:my-2 tall-landscape:my-4">
          <HighFiveIllustration className="w-36 h-22 compact-landscape:w-40 compact-landscape:h-24 tall-landscape:w-60 tall-landscape:h-36 shrink-0" />
          <div className="flex flex-col items-center bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-2xl compact-landscape:rounded-xl p-2.5 compact-landscape:p-2 tall-landscape:p-3.5 shadow-sm min-w-0">
            <StickerBadgeSVG
              levelId={levelId}
              unlocked
              className="w-16 h-16 compact-landscape:w-14 compact-landscape:h-14 tall-landscape:w-24 tall-landscape:h-24 animate-gentle-float"
            />
            <p className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-extrabold text-[#B45309] mt-0.5 tall-landscape:mt-1">
              Stiker Baru!
            </p>
            <p className="font-display text-sm compact-landscape:text-xs tall-landscape:text-base font-extrabold text-[#3B2A20] leading-tight">
              {meta.sticker.title}
            </p>
            <p className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-semibold text-[#785A46] leading-tight mt-0.5">
              {meta.sticker.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 tall-landscape:gap-3 bg-[#F0FDF4] border-2 border-[#86EFAC] rounded-2xl compact-landscape:rounded-xl px-3 py-2 compact-landscape:py-1.5 tall-landscape:px-4 tall-landscape:py-3 text-left mb-4 compact-landscape:mb-2.5 tall-landscape:mb-5">
          <div className="flex -space-x-2 shrink-0">
            <AyahIsmailAvatar className="w-10 h-10 compact-landscape:w-8 compact-landscape:h-8 tall-landscape:w-12 tall-landscape:h-12" wearingGlasses />
            <BundaNiaAvatar className="w-10 h-10 compact-landscape:w-8 compact-landscape:h-8 tall-landscape:w-12 tall-landscape:h-12" />
          </div>
          <p className="text-xs tall-landscape:text-sm font-bold text-[#14532D] leading-snug">
            &ldquo;{CELEBRATION_QUOTES[levelId]}&rdquo;
          </p>
        </div>

        <div className="flex flex-col landscape:flex-row landscape:flex-wrap items-stretch landscape:items-center justify-center gap-2 tall-landscape:gap-3">
          {hasNext ? (
            <button
              type="button"
              onClick={onNextLevel}
              className="landscape:flex-1 landscape:min-w-[180px] py-3 compact-landscape:py-2 tall-landscape:py-3.5 px-5 tall-landscape:px-6 min-h-[44px] compact-landscape:min-h-[38px] rounded-2xl compact-landscape:rounded-xl bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white font-display text-base compact-landscape:text-sm tall-landscape:text-lg font-extrabold shadow-lg transition-transform cursor-pointer whitespace-nowrap"
            >
              Lanjut ke Level {levelId + 1} →
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackToMenu}
              className="landscape:flex-1 landscape:min-w-[180px] py-3 compact-landscape:py-2 tall-landscape:py-3.5 px-5 tall-landscape:px-6 min-h-[44px] compact-landscape:min-h-[38px] rounded-2xl compact-landscape:rounded-xl bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] text-white font-display text-base compact-landscape:text-sm tall-landscape:text-lg font-extrabold shadow-lg transition-transform cursor-pointer whitespace-nowrap"
            >
              Lihat Album Stiker ({unlockedStickers.length}/9)
            </button>
          )}
          <div className="grid grid-cols-2 landscape:flex items-center gap-2 tall-landscape:gap-3">
            <button
              type="button"
              onClick={onReplay}
              className={`py-2.5 compact-landscape:py-2 tall-landscape:py-3.5 px-4 tall-landscape:px-5 min-h-[42px] compact-landscape:min-h-[38px] rounded-2xl compact-landscape:rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] font-display text-sm compact-landscape:text-xs tall-landscape:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
                !hasNext ? 'col-span-2' : ''
              }`}
            >
              Main Lagi
            </button>
            {hasNext && (
              <button
                type="button"
                onClick={onBackToMenu}
                className="py-2.5 compact-landscape:py-2 tall-landscape:py-3.5 px-4 tall-landscape:px-5 min-h-[42px] compact-landscape:min-h-[38px] rounded-2xl compact-landscape:rounded-xl bg-[#F3EDE6] hover:bg-[#E7DDD2] text-[#5C4636] font-display text-sm compact-landscape:text-xs tall-landscape:text-base font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                Menu Utama
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
