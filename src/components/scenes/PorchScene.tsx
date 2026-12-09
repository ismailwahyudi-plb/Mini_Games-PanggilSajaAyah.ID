import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface PorchSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

export const PorchScene: React.FC<PorchSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Teras dan Halaman Depan Rumah Ayah Ismail"
    >
      <defs>
        <linearGradient id="p4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FEF9C3" />
        </linearGradient>
        <linearGradient id="p4-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
        <filter id="p4-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#78350F" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Sunny Morning Sky */}
      <rect x="0" y="0" width="1200" height="390" fill="url(#p4-sky)" />
      {/* Cheerful Morning Sun */}
      <circle cx="135" cy="96" r="46" fill="#FDE047" />
      <circle cx="135" cy="96" r="58" fill="#FEF08A" opacity="0.45" />
      {/* Fluffy Clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="350" cy="92" r="24" />
        <circle cx="378" cy="86" r="30" />
        <circle cx="408" cy="94" r="22" />
      </g>

      {/* House Porch Wall (Right 72%) */}
      <rect x="330" y="110" width="870" height="320" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="4" />
      {/* Terracotta Roof Overhang */}
      <path d="M290 124 L350 40 L1200 40 L1200 124 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="4" />
      <line x1="330" y1="84" x2="1200" y2="84" stroke="#C2410C" strokeWidth="3" opacity="0.5" />

      {/* Front Door */}
      <g transform="translate(425, 175)">
        <rect x="0" y="0" width="150" height="255" rx="14" fill="#92400E" stroke="#78350F" strokeWidth="4" />
        <rect x="16" y="18" width="118" height="96" rx="8" fill="#B45309" />
        <rect x="16" y="132" width="118" height="104" rx="8" fill="#B45309" />
        <circle cx="122" cy="142" r="7" fill="#FDE047" />
        {/* Welcome sign */}
        <rect x="36" y="50" width="78" height="32" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="75" y="70" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
          ASSALAMUALAIKUM
        </text>
      </g>

      {/* Lawn & Porch Tiles */}
      <rect x="0" y="390" width="380" height="285" fill="url(#p4-grass)" />
      {/* Tiled Porch Floor */}
      <rect x="345" y="424" width="855" height="251" fill="#FDE68A" stroke="#D97706" strokeWidth="4" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={345 + i * 90} y1="424" x2={345 + i * 90} y2="675" stroke="#F59E0B" strokeWidth="1.5" opacity="0.35" />
      ))}
      <line x1="345" y1="505" x2="1200" y2="505" stroke="#F59E0B" strokeWidth="1.5" opacity="0.35" />
      <line x1="345" y1="585" x2="1200" y2="585" stroke="#F59E0B" strokeWidth="1.5" opacity="0.35" />

      {/* Welcome Doormat & Garden Slippers (Talks in Razeline POV!) */}
      <g transform="translate(432, 442)">
        <rect x="0" y="0" width="136" height="44" rx="10" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <text x="68" y="27" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FEF3C7">
          SELAMAT DATANG
        </text>
      </g>

      <g
        transform="translate(455, 520)"
        className="interactive-prop"
        onClick={(e) => onAction('slippers', e)}
        role="button"
        aria-label="Sandal taman"
      >
        <ellipse cx="22" cy="18" rx="22" ry="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
        <ellipse cx="64" cy="24" rx="22" ry="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="84" cy="4" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="84" y="8" textAnchor="middle" fontSize="12">💬</text>
          </g>
        )}
      </g>

      {/* Sunflowers by Fence (Talks in Razeline POV!) */}
      <g
        transform="translate(42, 232)"
        className="interactive-prop"
        onClick={(e) => onAction('sunflower', e)}
        role="button"
        aria-label="Bunga matahari"
      >
        <line x1="48" y1="60" x2="48" y2="175" stroke="#15803D" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="26" cy="126" rx="20" ry="10" fill="#22C55E" transform="rotate(-22 26 126)" />
        <ellipse cx="70" cy="112" rx="20" ry="10" fill="#22C55E" transform="rotate(22 70 112)" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="48"
            cy="32"
            rx="10"
            ry="20"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.5"
            transform={`rotate(${deg} 48 60)`}
          />
        ))}
        <circle cx="48" cy="60" r="18" fill="#78350F" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="86" cy="30" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="86" y="34" textAnchor="middle" fontSize="13">💬</text>
          </g>
        )}
      </g>

      {/* GARDEN BUSH (Razeline Peek Zone — spots yellow hat ribbon!) */}
      <g
        transform="translate(105, 365)"
        filter="url(#p4-shadow)"
        className="interactive-prop"
        onClick={(e) => onAction('garden_bush', e)}
        role="button"
        aria-label="Semak bunga halaman"
      >
        <rect x="-14" y="-12" width="236" height="156" fill="transparent" />
        <circle cx="54" cy="78" r="52" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
        <circle cx="116" cy="56" r="60" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />
        <circle cx="174" cy="82" r="46" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
        {/* Pink bougainvillea blossoms */}
        <circle cx="72" cy="54" r="9" fill="#F472B6" />
        <circle cx="145" cy="48" r="10" fill="#FB7185" />
        <circle cx="164" cy="86" r="8" fill="#F472B6" />
        {/* Tiny orange/yellow hat ribbon peeking out of bush */}
        <path d="M126 98 Q144 108 156 124" fill="none" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />

        {!progress.l4PeekedBush && isRazeline && (
          <g className="animate-clue-pulse">
            <rect x="26" y="94" width="174" height="36" rx="18" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
            <text x="113" y="117" textAnchor="middle" fontSize="14" fontWeight="800" fill="#BE185D">
              👣 Intip Semak Bunga!
            </text>
          </g>
        )}
        {progress.l4PeekedBush && (
          <g transform="translate(192, 34)">
            <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
          </g>
        )}
      </g>

      {/* WATERING CAN & MUD PRINTS CLUE (Clue 1 for Razetta!) */}
      <g transform="translate(225, 512)" filter="url(#p4-shadow)">
        {/* Watering Can (Talks in Razeline POV) */}
        <g
          className="interactive-prop"
          onClick={(e) => onAction('watering_can', e)}
          role="button"
          aria-label="Gembor penyiram tanaman"
        >
          <rect x="24" y="24" width="66" height="58" rx="12" fill="#34D399" stroke="#047857" strokeWidth="3" />
          <path d="M90 66 L124 38 L130 46 L90 76 Z" fill="#10B981" stroke="#047857" strokeWidth="2.5" />
          <ellipse cx="129" cy="40" rx="8" ry="12" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" transform="rotate(-35 129 40)" />
          <path d="M24 34 C4 34 4 70 24 70" fill="none" stroke="#047857" strokeWidth="5" strokeLinecap="round" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="96" cy="12" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="96" y="16" textAnchor="middle" fontSize="12">💬</text>
            </g>
          )}
        </g>

        {/* MUDDY FOOTPRINTS CLUE (Clue 1 — Razetta Magnifying Glass!) */}
        <g
          transform="translate(135, 36)"
          className="interactive-prop"
          onClick={(e) => onAction('mud_prints', e)}
          role="button"
          aria-label="Jejak tanah basah di teras"
        >
          <rect x="-18" y="-18" width="136" height="78" fill="transparent" />
          <ellipse cx="22" cy="24" rx="16" ry="10" fill="#92400E" opacity="0.72" transform="rotate(-10 22 24)" />
          <ellipse cx="64" cy="14" rx="17" ry="10" fill="#92400E" opacity="0.72" transform="rotate(-14 64 14)" />
          <ellipse cx="96" cy="30" rx="15" ry="9" fill="#92400E" opacity="0.65" transform="rotate(-8 96 30)" />
          {!progress.l4CheckedMudPrints && isRazetta && (
            <g className="animate-clue-pulse">
              <circle cx="56" cy="22" r="42" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="8 5" />
              <text x="56" y="-22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">
                🔍 Cek Jejak Tanah!
              </text>
            </g>
          )}
          {progress.l4CheckedMudPrints && (
            <g transform="translate(102, 2)">
              <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>
      </g>

      {/* WOODEN PORCH BENCH WITH GARDEN BASKET & STRAW HAT (Right Side) */}
      <g transform="translate(650, 310)" filter="url(#p4-shadow)">
        {/* Bench Backrest */}
        <rect x="20" y="20" width="440" height="26" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="20" y="58" width="440" height="26" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        {/* Bench Legs */}
        <rect x="34" y="18" width="22" height="196" rx="6" fill="#78350F" />
        <rect x="424" y="18" width="22" height="196" rx="6" fill="#78350F" />
        {/* Bench Seat */}
        <rect x="10" y="114" width="460" height="32" rx="10" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />

        {/* AYAH'S STRAW GARDENING HAT (Revealed when Garden Basket slides right!) */}
        {progress.l4BasketMoved && (
          <g
            transform="translate(88, 66)"
            className="interactive-prop"
            onClick={(e) => onAction('straw_hat', e)}
            role="button"
            aria-label="Topi Jerami Berkebun Ayah"
          >
            <rect x="-20" y="-26" width="150" height="96" fill="transparent" />
            <circle cx="56" cy="24" r="46" fill="#FDE047" opacity="0.38" className="animate-clue-pulse" />
            <ellipse cx="56" cy="40" rx="52" ry="15" fill="#FDE047" stroke="#A16207" strokeWidth="3" />
            <path d="M24 38 C24 4 88 4 88 38 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
            <path d="M25 32 Q56 40 87 32" fill="none" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            <text x="56" y="-12" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
              👒 Ambil Topi Ayah!
            </text>
          </g>
        )}

        {/* GARDEN BASKET (Slides smoothly right onto the open side of the bench!) */}
        <g transform="translate(86, 46)">
          <g
            className={progress.l4BasketMoved ? 'prop-slide-right pointer-events-none' : 'interactive-prop'}
            onClick={(e) => !progress.l4BasketMoved && onAction('garden_basket', e)}
            role="button"
            aria-label="Keranjang alat berkebun"
          >
            <path d="M12 24 L112 24 L100 72 L24 72 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
            <path d="M28 24 C28 -8 96 -8 96 24" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
            <rect x="6" y="16" width="112" height="14" rx="6" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
            {/* Small trowel & seed packet peeking out */}
            <rect x="34" y="2" width="22" height="16" rx="3" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
            <rect x="68" y="0" width="14" height="18" rx="3" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />

            {progress.l4PeekedBush && !progress.l4BasketMoved && (
              <g className="animate-clue-pulse">
                <rect x="-6" y="-14" width="136" height="96" rx="16" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
                <text x="62" y="-22" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
                  ✨ Geser Keranjang!
                </text>
              </g>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
