import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface PicnicParkSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

const PETAL_POSITIONS = [
  { idx: 0, x: 425, y: 552 },
  { idx: 1, x: 590, y: 512 },
  { idx: 2, x: 752, y: 536 },
];

export const PicnicParkScene: React.FC<PicnicParkSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';
  const allPetalsFound = progress.l9PetalsFound.length >= 3;

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Taman Piknik Keluarga Ayah Ismail"
    >
      <defs>
        <linearGradient id="p9-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="p9-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
        <filter id="p9-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#14532D" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Sunny Park Sky */}
      <rect x="0" y="0" width="1200" height="340" fill="url(#p9-sky)" />
      <circle cx="1040" cy="84" r="44" fill="#FDE047" />
      <circle cx="1040" cy="84" r="56" fill="#FEF08A" opacity="0.45" />
      {/* Fluffy Clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="480" cy="88" r="24" />
        <circle cx="512" cy="82" r="30" />
        <circle cx="544" cy="90" r="22" />
      </g>

      {/* Rolling Sunny Park Hills */}
      <path d="M0 320 Q340 250 680 310 Q960 265 1200 315 L1200 675 L0 675 Z" fill="url(#p9-grass)" />
      {/* Distant Pond */}
      <ellipse cx="980" cy="365" rx="145" ry="34" fill="#7DD3FC" stroke="#38BDF8" strokeWidth="4" />

      {/* BIG SHADY PICNIC TREE WITH FESTIVE BUNTING FLAGS (Left-Back) */}
      <g transform="translate(20, 12)">
        <rect x="115" y="185" width="66" height="225" rx="18" fill="#92400E" stroke="#78350F" strokeWidth="4" />
        <circle cx="85" cy="145" r="78" fill="#22C55E" stroke="#15803D" strokeWidth="4" />
        <circle cx="165" cy="112" r="88" fill="#4ADE80" stroke="#15803D" strokeWidth="4" />
        <circle cx="240" cy="152" r="74" fill="#22C55E" stroke="#15803D" strokeWidth="4" />
        {/* Colorful Bunting Flags strung to right */}
        <path d="M265 182 Q480 232 695 162" fill="none" stroke="#92400E" strokeWidth="3.5" />
        <polygon points="325,196 340,224 358,200" fill="#FB7185" />
        <polygon points="395,208 412,236 428,210" fill="#FACC15" />
        <polygon points="468,210 484,238 500,208" fill="#38BDF8" />
        <polygon points="540,202 558,228 572,196" fill="#A855F7" />
        <polygon points="612,186 630,210 644,178" fill="#F97316" />
      </g>

      {/* COLORFUL KITE IN THE SKY (Talks in Razeline POV!) */}
      <g
        transform="translate(755, 76)"
        className="interactive-prop"
        onClick={(e) => onAction('kite', e)}
        role="button"
        aria-label="Layang-layang warna-warni"
      >
        <path d="M44 106 Q26 146 54 176 Q74 198 46 226" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeDasharray="6 5" />
        <polygon points="44,0 84,48 44,106 4,48" fill="#F43F5E" stroke="#9F1239" strokeWidth="3" />
        <polygon points="44,0 84,48 44,48" fill="#FACC15" />
        <polygon points="44,48 4,48 44,106" fill="#38BDF8" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="86" cy="24" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="86" y="28" textAnchor="middle" fontSize="13">💬</text>
          </g>
        )}
      </g>

      {/* PARK BENCH WITH AYAH'S ACOUSTIC GUITAR (Triggers Level 9 Sequence Puzzle!) */}
      <g
        transform="translate(505, 290)"
        filter="url(#p9-shadow)"
        className="interactive-prop"
        onClick={(e) => onAction('park_bench', e)}
        role="button"
        aria-label="Bangku taman dengan gitar Ayah"
      >
        <rect x="-12" y="-18" width="295" height="170" fill="transparent" />
        <rect x="14" y="24" width="242" height="22" rx="7" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="14" y="54" width="242" height="22" rx="7" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="6" y="88" width="258" height="24" rx="8" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
        <rect x="26" y="22" width="16" height="118" rx="5" fill="#475569" />
        <rect x="228" y="22" width="16" height="118" rx="5" fill="#475569" />

        {/* Acoustic Guitar leaning on bench */}
        <g transform="translate(166, 12) rotate(14)">
          <rect x="20" y="-12" width="12" height="58" rx="4" fill="#78350F" />
          <circle cx="26" cy="64" r="22" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
          <circle cx="26" cy="90" r="28" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
          <circle cx="26" cy="70" r="9" fill="#451A03" />
        </g>

        {allPetalsFound && !progress.l9SequenceSolved && isRazetta && (
          <g className="animate-clue-pulse">
            <rect x="44" y="-16" width="186" height="36" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
            <text x="137" y="7" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
              🧩 Susun Ingatan Piknik!
            </text>
          </g>
        )}
        {progress.l9SequenceSolved && (
          <g transform="translate(248, 22)">
            <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
          </g>
        )}
      </g>

      {/* FRIENDLY ORANGE PARK CAT (Talks in Razeline POV!) */}
      <g
        transform="translate(835, 344)"
        className="interactive-prop"
        onClick={(e) => onAction('park_cat', e)}
        role="button"
        aria-label="Kucing taman oranye"
      >
        <ellipse cx="44" cy="64" rx="28" ry="20" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
        <circle cx="44" cy="36" r="19" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
        <polygon points="28,26 24,10 38,20" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
        <polygon points="60,26 64,10 50,20" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
        <circle cx="38" cy="34" r="2.8" fill="#1E293B" />
        <circle cx="50" cy="34" r="2.8" fill="#1E293B" />
        <path d="M40 41 Q44 45 48 41" fill="none" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
        <path d="M70 64 Q90 52 84 36" fill="none" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="78" cy="14" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="78" y="18" textAnchor="middle" fontSize="13">💬</text>
          </g>
        )}
      </g>

      {/* RED-AND-WHITE PICNIC MAT WITH EMPTY PHOTO ALBUM (Left-Front — Clue 1!) */}
      <g transform="translate(76, 462)" filter="url(#p9-shadow)">
        <polygon points="48,0 326,0 364,148 0,148" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="4" />
        <polygon points="96,0 156,0 164,148 92,148" fill="#FECDD3" opacity="0.65" />
        <polygon points="216,0 276,0 296,148 228,148" fill="#FECDD3" opacity="0.65" />

        {/* Empty Photo Album (Clue 1 for Razetta!) */}
        <g
          transform="translate(122, 34)"
          className="interactive-prop"
          onClick={(e) => onAction('photo_album', e)}
          role="button"
          aria-label="Album foto piknik keluarga"
        >
          <rect x="-18" y="-18" width="152" height="106" fill="transparent" />
          <rect x="0" y="8" width="114" height="68" rx="8" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
          <rect x="10" y="16" width="94" height="52" rx="4" fill="#EFF6FF" />
          <rect x="20" y="24" width="32" height="32" rx="3" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="2" strokeDasharray="4 3" />
          <text x="76" y="40" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1E3A8A">ALBUM</text>
          <text x="76" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2563EB">PIKNIK</text>
          {!progress.l9CheckedAlbum && isRazetta && (
            <g className="animate-clue-pulse">
              <circle cx="57" cy="42" r="46" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
              <text x="57" y="-10" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
                🔍 Cek Album Foto!
              </text>
            </g>
          )}
          {progress.l9CheckedAlbum && (
            <g transform="translate(106, 12)">
              <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>
      </g>

      {/* FLOWER PETAL TRAIL DASHED LINE */}
      {(isRazeline || progress.l9PetalsFound.length > 0) && (
        <path
          d="M385 554 Q500 546 590 512 Q688 492 848 530"
          fill="none"
          stroke={isRazeline ? '#EC4899' : '#F59E0B'}
          strokeWidth="4.5"
          strokeDasharray="10 10"
          strokeLinecap="round"
          opacity={isRazeline ? '0.82' : '0.5'}
        />
      )}

      {/* 3 INTERACTIVE FLOWER PETALS ON GRASS */}
      {PETAL_POSITIONS.map(({ idx, x, y }) => {
        const found = progress.l9PetalsFound.includes(idx);
        return (
          <g
            key={idx}
            transform={`translate(${x}, ${y})`}
            className="interactive-prop"
            onClick={(e) => onAction(`petal_${idx}`, e)}
            role="button"
            aria-label={`Kelopak bunga piknik ${idx + 1}`}
          >
            <circle cx="0" cy="0" r="38" fill="transparent" />
            <circle cx="0" cy="-10" r="9" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
            <circle cx="10" cy="0" r="9" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
            <circle cx="0" cy="10" r="9" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
            <circle cx="-10" cy="0" r="9" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
            <circle cx="0" cy="0" r="7" fill="#FDE047" />
            {!found && (isRazetta || isRazeline) && (
              <circle
                cx="0"
                cy="0"
                r="30"
                fill="none"
                stroke={isRazeline ? '#EC4899' : '#F59E0B'}
                strokeWidth="3.2"
                strokeDasharray="6 5"
                className="animate-clue-pulse"
              />
            )}
            {found && (
              <g transform="translate(22, -16)">
                <circle cx="0" cy="0" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="800">✓</text>
              </g>
            )}
          </g>
        );
      })}

      {/* WOVEN PICNIC BASKET WITH AYAH'S FAMILY CAMERA INSIDE (Right-Front!) */}
      <g transform="translate(865, 444)" filter="url(#p9-shadow)">
        {/* Basket Body */}
        <path d="M18 48 L206 48 L188 152 L36 152 Z" fill="#D97706" stroke="#78350F" strokeWidth="4" />
        <line x1="64" y1="54" x2="72" y2="146" stroke="#92400E" strokeWidth="3.5" opacity="0.6" />
        <line x1="112" y1="54" x2="112" y2="146" stroke="#92400E" strokeWidth="3.5" opacity="0.6" />
        <line x1="160" y1="54" x2="152" y2="146" stroke="#92400E" strokeWidth="3.5" opacity="0.6" />
        {/* Basket Handle */}
        <path d="M52 46 C52 -16 172 -16 172 46" fill="none" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />

        {/* AYAH'S FAMILY CAMERA (Revealed when Picnic Basket Lid opens!) */}
        {progress.l9BasketOpened && (
          <g
            transform="translate(62, -4)"
            className="interactive-prop"
            onClick={(e) => onAction('family_camera', e)}
            role="button"
            aria-label="Kamera Foto Keluarga Ayah"
          >
            <rect x="-24" y="-28" width="148" height="106" fill="transparent" />
            <circle cx="50" cy="30" r="46" fill="#FDE047" opacity="0.45" className="animate-clue-pulse" />
            <rect x="6" y="14" width="88" height="54" rx="12" fill="#F59E0B" stroke="#78350F" strokeWidth="3.5" />
            <path d="M28 14 L36 2 L64 2 L72 14 Z" fill="#FBBF24" stroke="#78350F" strokeWidth="3" />
            <circle cx="50" cy="41" r="18" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="4" />
            <circle cx="44" cy="35" r="5" fill="#FFFFFF" />
            <circle cx="78" cy="26" r="4.5" fill="#EF4444" />
            <text x="50" y="-14" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
              📷 Ambil Kamera!
            </text>
          </g>
        )}

        {/* Picnic Basket Lid (Flips smoothly open!) */}
        <g
          className={progress.l9BasketOpened ? 'prop-lid-open pointer-events-none' : 'interactive-prop'}
          onClick={(e) => !progress.l9BasketOpened && onAction('picnic_basket', e)}
          role="button"
          aria-label="Tutup keranjang piknik"
        >
          <rect x="10" y="34" width="204" height="24" rx="10" fill="#FBBF24" stroke="#78350F" strokeWidth="3.5" />
          <rect x="96" y="42" width="32" height="16" rx="5" fill="#FEF08A" stroke="#78350F" strokeWidth="2.5" />
          {progress.l9SequenceSolved && !progress.l9BasketOpened && (
            <g className="animate-clue-pulse">
              <rect x="0" y="22" width="224" height="140" rx="18" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeDasharray="9 6" />
              <text x="112" y="18" textAnchor="middle" fontSize="15" fontWeight="800" fill="#B45309">
                ✨ Buka Keranjang Piknik!
              </text>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};
