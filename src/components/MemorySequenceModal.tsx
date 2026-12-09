import React, { useState } from 'react';
import { RazettaAvatar } from './Characters';
import { soundEngine } from '../utils/sound';

export type MemoryPuzzleMode = 'bedroom' | 'picnic';

interface MemorySequenceModalProps {
  mode: MemoryPuzzleMode;
  onSolved: () => void;
  onClose: () => void;
}

interface SequenceCard {
  id: string;
  title: string;
  timeLabel: string;
}

const PUZZLE_CONFIG: Record<
  MemoryPuzzleMode,
  {
    heading: string;
    initialFeedback: string;
    successFeedback: string;
    wrongFeedback: string;
    correctIds: [string, string, string];
    cards: SequenceCard[];
  }
> = {
  bedroom: {
    heading: 'Urutkan Kegiatan Ayah Tadi Malam!',
    initialFeedback: 'Ketuk 3 kartu di bawah sesuai urutan kegiatan Ayah tadi malam dari 1 sampai 3 ya!',
    successFeedback: 'Benar sekali! Ayah kerja dulu, baca dongeng, lalu tidur!',
    wrongFeedback:
      'Hampir tepat! Ingat ya: pertama Ayah kerja di laptop, kedua baca dongeng, ketiga baru tidur! Yuk coba lagi!',
    correctIds: ['work', 'story', 'sleep'],
    cards: [
      { id: 'sleep', title: 'Ayah Tertidur Pulas', timeLabel: 'Malam Larut' },
      { id: 'work', title: 'Ayah Kerja di Laptop', timeLabel: 'Jam 20:00' },
      { id: 'story', title: 'Ayah Baca Dongeng', timeLabel: 'Sebelum Tidur' },
    ],
  },
  picnic: {
    heading: 'Urutkan Kegiatan Ayah di Taman Piknik!',
    initialFeedback: 'Ketuk 3 kartu di bawah sesuai urutan kegiatan Ayah selama piknik dari 1 sampai 3!',
    successFeedback: 'Tepat sekali! Ayah memotret bunga, main gitar di bangku, lalu menyimpan kamera di keranjang!',
    wrongFeedback:
      'Hampir tepat! Ingat petunjuk taman: pertama Ayah memotret bunga, kedua main gitar di bangku, ketiga simpan kamera di keranjang piknik!',
    correctIds: ['photo_flower', 'play_guitar', 'store_camera'],
    cards: [
      { id: 'store_camera', title: 'Simpan di Keranjang', timeLabel: 'Setelah Main Gitar' },
      { id: 'photo_flower', title: 'Ayah Memotret Bunga', timeLabel: 'Saat Baru Tiba' },
      { id: 'play_guitar', title: 'Main Gitar di Bangku', timeLabel: 'Sambil Santai' },
    ],
  },
};

const CardIllustration: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-full h-24',
}) => {
  if (id === 'work') {
    return (
      <svg viewBox="0 0 120 84" className={className} aria-hidden="true">
        <rect width="120" height="84" rx="12" fill="#E0F2FE" />
        <circle cx="44" cy="34" r="14" fill="#F5C8A0" />
        <path d="M30 32 C30 20 58 20 58 32 C54 26 34 26 30 32 Z" fill="#292524" />
        <circle cx="40" cy="34" r="4.5" fill="#FFFFFF" fillOpacity="0.4" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="50" cy="34" r="4.5" fill="#FFFFFF" fillOpacity="0.4" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="64" y="34" width="38" height="26" rx="4" fill="#334155" />
        <rect x="68" y="38" width="30" height="18" rx="2" fill="#BAE6FD" />
        <rect x="58" y="60" width="48" height="6" rx="3" fill="#64748B" />
        <rect x="20" y="66" width="84" height="8" rx="4" fill="#B45309" />
      </svg>
    );
  }
  if (id === 'story') {
    return (
      <svg viewBox="0 0 120 84" className={className} aria-hidden="true">
        <rect width="120" height="84" rx="12" fill="#FEF3C7" />
        <circle cx="38" cy="32" r="13" fill="#F5C8A0" />
        <path d="M25 30 C25 18 51 18 51 30 C47 24 29 24 25 30 Z" fill="#292524" />
        <path d="M46 60 Q60 52 72 60 Q84 52 98 60 L100 36 Q85 28 72 36 Q59 28 44 36 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <line x1="72" y1="36" x2="72" y2="60" stroke="#0284C7" strokeWidth="2" />
        <circle cx="96" cy="24" r="8" fill="#B45309" />
        <circle cx="90" cy="18" r="3.5" fill="#B45309" />
        <circle cx="102" cy="18" r="3.5" fill="#B45309" />
        <text x="64" y="24" fontSize="14">✨</text>
      </svg>
    );
  }
  if (id === 'sleep') {
    return (
      <svg viewBox="0 0 120 84" className={className} aria-hidden="true">
        <rect width="120" height="84" rx="12" fill="#EDE9FE" />
        <rect x="16" y="48" width="88" height="24" rx="10" fill="#93C5FD" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="18" y="38" width="32" height="16" rx="7" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="2" />
        <circle cx="36" cy="40" r="11" fill="#F5C8A0" />
        <path d="M31 40 Q34 43 37 40" fill="none" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M39 40 Q42 43 45 40" fill="none" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
        <text x="64" y="32" fontSize="14" fontWeight="800" fill="#6D28D9">Zzz...</text>
        <text x="86" y="22" fontSize="13">🌙</text>
      </svg>
    );
  }
  if (id === 'photo_flower') {
    return (
      <svg viewBox="0 0 120 84" className={className} aria-hidden="true">
        <rect width="120" height="84" rx="12" fill="#DCFCE7" />
        <rect x="26" y="28" width="40" height="28" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
        <circle cx="46" cy="42" r="9" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="2.5" />
        <circle cx="88" cy="48" r="8" fill="#F472B6" />
        <circle cx="88" cy="34" r="6" fill="#F472B6" />
        <circle cx="78" cy="42" r="6" fill="#F472B6" />
        <circle cx="98" cy="42" r="6" fill="#F472B6" />
        <circle cx="88" cy="42" r="5" fill="#FDE047" />
        <line x1="88" y1="54" x2="88" y2="74" stroke="#15803D" strokeWidth="4" />
      </svg>
    );
  }
  if (id === 'play_guitar') {
    return (
      <svg viewBox="0 0 120 84" className={className} aria-hidden="true">
        <rect width="120" height="84" rx="12" fill="#FEF3C7" />
        <rect x="18" y="48" width="84" height="12" rx="4" fill="#B45309" />
        <circle cx="56" cy="44" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
        <rect x="66" y="34" width="32" height="7" rx="3" fill="#78350F" transform="rotate(-18 66 34)" />
        <circle cx="56" cy="44" r="5" fill="#451A03" />
        <text x="26" y="28" fontSize="16">🎵</text>
        <text x="86" y="24" fontSize="14">🎶</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 84" className={className} aria-hidden="true">
      <rect width="120" height="84" rx="12" fill="#E0F2FE" />
      <path d="M28 40 L92 40 L84 72 L36 72 Z" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
      <path d="M40 40 C40 16 80 16 80 40" fill="none" stroke="#92400E" strokeWidth="4" />
      <rect x="44" y="24" width="32" height="20" rx="5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
      <circle cx="60" cy="34" r="6" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="2" />
    </svg>
  );
};

export const MemorySequenceModal: React.FC<MemorySequenceModalProps> = ({ mode, onSolved, onClose }) => {
  const cfg = PUZZLE_CONFIG[mode];
  const [selectedOrder, setSelectedOrder] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string>(cfg.initialFeedback);
  const [isWrongShake, setIsWrongShake] = useState(false);

  const handleCardClick = (cardId: string) => {
    if (selectedOrder.includes(cardId)) {
      soundEngine.playPop();
      setSelectedOrder((prev) => prev.filter((id) => id !== cardId));
      return;
    }

    const nextOrder = [...selectedOrder, cardId];
    soundEngine.playPop();
    setSelectedOrder(nextOrder);

    if (nextOrder.length === 3) {
      const isCorrect =
        nextOrder[0] === cfg.correctIds[0] &&
        nextOrder[1] === cfg.correctIds[1] &&
        nextOrder[2] === cfg.correctIds[2];

      if (isCorrect) {
        soundEngine.playSparkle();
        setFeedback(cfg.successFeedback);
        window.setTimeout(() => {
          onSolved();
        }, 650);
      } else {
        soundEngine.playGentleBoop();
        setIsWrongShake(true);
        setFeedback(cfg.wrongFeedback);
        window.setTimeout(() => {
          setIsWrongShake(false);
          setSelectedOrder([]);
        }, 1250);
      }
    }
  };

  const handleReset = () => {
    soundEngine.playPop();
    setSelectedOrder([]);
    setFeedback('Yuk pilih mulai dari kegiatan Ayah yang pertama!');
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#3B2A20]/50 p-2.5 compact-landscape:p-2 tall-landscape:p-4 animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="memory-puzzle-title"
    >
      <div
        className={`w-full max-w-2xl max-h-[94dvh] overflow-y-auto rounded-2xl tall-landscape:rounded-3xl bg-[#FFFDF8] border-4 border-[#0284C7] shadow-2xl p-4 compact-landscape:p-3 tall-landscape:p-6 text-[#3B2A20] ${
          isWrongShake ? 'animate-soft-wiggle' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2.5 tall-landscape:gap-4 mb-3 compact-landscape:mb-1.5 tall-landscape:mb-4">
          <div className="flex items-center gap-2.5 tall-landscape:gap-3 min-w-0">
            <RazettaAvatar className="w-11 h-11 compact-landscape:w-9 compact-landscape:h-9 tall-landscape:w-14 tall-landscape:h-14 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-bold text-[#0369A1]">
                Mini-Game Logika Razetta
              </p>
              <h2
                id="memory-puzzle-title"
                className="font-display text-lg compact-landscape:text-base tall-landscape:text-2xl font-extrabold text-[#3B2A20] leading-tight"
              >
                {cfg.heading}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 tall-landscape:px-3.5 tall-landscape:py-2 min-h-[36px] tall-landscape:min-h-[40px] rounded-xl bg-[#F3EDE6] hover:bg-[#E7DDD2] text-xs tall-landscape:text-sm font-bold text-[#5C4636] cursor-pointer whitespace-nowrap shrink-0"
          >
            Tutup
          </button>
        </div>

        <div className="rounded-2xl compact-landscape:rounded-xl bg-[#E0F2FE] border-2 border-[#7DD3FC] px-3 py-2 compact-landscape:py-1.5 tall-landscape:px-4 tall-landscape:py-3 mb-3 compact-landscape:mb-2 tall-landscape:mb-5 text-xs tall-landscape:text-sm font-bold text-[#0C4A6E] leading-snug">
          {feedback}
        </div>

        <div className="grid grid-cols-3 gap-2 tall-landscape:gap-3 mb-3 compact-landscape:mb-2 tall-landscape:mb-5">
          {[0, 1, 2].map((slotIdx) => {
            const placedId = selectedOrder[slotIdx];
            const card = cfg.cards.find((c) => c.id === placedId);
            return (
              <button
                key={slotIdx}
                type="button"
                onClick={() => placedId && handleCardClick(placedId)}
                disabled={!placedId}
                className={`rounded-xl tall-landscape:rounded-2xl border-2 tall-landscape:border-3 p-2 compact-landscape:p-1.5 tall-landscape:p-3 text-center transition-transform min-h-[72px] compact-landscape:min-h-[52px] tall-landscape:min-h-[108px] flex flex-col items-center justify-center ${
                  card
                    ? 'bg-white border-[#0284C7] shadow-md cursor-pointer hover:scale-[1.02]'
                    : 'bg-[#F8F5F0] border-dashed border-[#CBD5E1] cursor-default'
                }`}
              >
                <span className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-extrabold text-[#0369A1] mb-0.5 tall-landscape:mb-1 tabular-nums">
                  Urutan {slotIdx + 1}
                </span>
                {card ? (
                  <>
                    <span className="font-display text-xs compact-landscape:text-[11px] tall-landscape:text-sm font-extrabold text-[#3B2A20] leading-tight">
                      {card.title}
                    </span>
                    <span className="text-[10px] compact-landscape:hidden tall-landscape:inline tall-landscape:text-[11px] font-semibold text-[#64748B] mt-0.5 tall-landscape:mt-1">
                      (Ketuk batal)
                    </span>
                  </>
                ) : (
                  <span className="text-[11px] compact-landscape:text-[10px] tall-landscape:text-xs font-semibold text-[#94A3B8]">
                    Pilih kartu...
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 landscape:grid-cols-3 gap-2.5 compact-landscape:gap-2 tall-landscape:gap-3">
          {cfg.cards.map((card) => {
            const orderIdx = selectedOrder.indexOf(card.id);
            const isPicked = orderIdx !== -1;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleCardClick(card.id)}
                className={`relative rounded-2xl compact-landscape:rounded-xl border-3 compact-landscape:border-2 p-2.5 compact-landscape:p-2 tall-landscape:p-3 text-left transition-all cursor-pointer flex flex-row landscape:flex-col items-center landscape:items-stretch gap-3 landscape:gap-0 ${
                  isPicked
                    ? 'bg-[#E0F2FE] border-[#0284C7] opacity-65 scale-[0.98]'
                    : 'bg-white border-[#FCD34D] hover:border-[#F59E0B] tall-landscape:hover:-translate-y-1 shadow-md active:scale-[0.98]'
                }`}
              >
                {isPicked && (
                  <span className="absolute -top-2 -right-2 tall-landscape:-top-2.5 tall-landscape:-right-2.5 w-6 h-6 tall-landscape:w-8 tall-landscape:h-8 rounded-full bg-[#0284C7] text-white font-display font-extrabold text-xs tall-landscape:text-sm flex items-center justify-center shadow tabular-nums">
                    {orderIdx + 1}
                  </span>
                )}
                <CardIllustration
                  id={card.id}
                  className="w-24 h-16 compact-landscape:w-full compact-landscape:h-14 tall-landscape:w-full tall-landscape:h-24 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm compact-landscape:text-xs tall-landscape:text-base font-extrabold text-[#3B2A20] compact-landscape:mt-1 tall-landscape:mt-2 leading-tight">
                    {card.title}
                  </p>
                  <p className="text-xs compact-landscape:text-[10px] font-semibold text-[#785A46] mt-0.5">
                    {card.timeLabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {selectedOrder.length > 0 && selectedOrder.length < 3 && (
          <div className="mt-3 compact-landscape:mt-2 tall-landscape:mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-1.5 tall-landscape:py-2 min-h-[34px] tall-landscape:min-h-[40px] rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-xs font-extrabold text-[#92400E] cursor-pointer whitespace-nowrap"
            >
              Ulangi Pilihan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
