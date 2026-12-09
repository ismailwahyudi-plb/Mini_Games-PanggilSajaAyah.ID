import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface PlayroomSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

export const PlayroomScene: React.FC<PlayroomSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Ruang Bermain dan Balkon Ceria"
    >
      <defs>
        <linearGradient id="p8-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF1F2" />
          <stop offset="100%" stopColor="#FFE4E6" />
        </linearGradient>
        <linearGradient id="p8-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FCD34D" />
        </linearGradient>
        <filter id="p8-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#881337" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Cheerful Pastel Playroom Wall */}
      <rect x="0" y="0" width="1200" height="430" fill="url(#p8-wall)" />
      {/* Playful Rainbow Arch Mural */}
      <g opacity="0.55" fill="none" strokeWidth="18">
        <path d="M120 270 A170 170 0 0 1 460 270" stroke="#FDA4AF" />
        <path d="M142 270 A148 148 0 0 1 438 270" stroke="#FDE047" />
        <path d="M164 270 A126 126 0 0 1 416 270" stroke="#86EFAC" />
        <path d="M186 270 A104 104 0 0 1 394 270" stroke="#93C5FD" />
      </g>

      {/* Sunny Balcony Glass Door (Center-Back) */}
      <g transform="translate(500, 62)">
        <rect x="0" y="0" width="220" height="368" rx="14" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="10" />
        <circle cx="164" cy="64" r="24" fill="#FDE047" />
        <path d="M0 368 L0 296 L220 296 L220 368 Z" fill="#86EFAC" />
        <line x1="110" y1="0" x2="110" y2="368" stroke="#FFFFFF" strokeWidth="8" />
        {/* Balcony Railing outside */}
        <line x1="0" y1="306" x2="220" y2="306" stroke="#64748B" strokeWidth="6" />
      </g>

      {/* Playroom Floor & Race Track Rug */}
      <rect x="0" y="430" width="1200" height="245" fill="url(#p8-floor)" />
      <g transform="translate(210, 476)">
        <rect x="0" y="0" width="540" height="150" rx="75" fill="#64748B" stroke="#334155" strokeWidth="5" />
        <rect x="18" y="18" width="504" height="114" rx="57" fill="none" stroke="#FEF08A" strokeWidth="4" strokeDasharray="16 14" />
        <rect x="74" y="42" width="392" height="66" rx="33" fill="#86EFAC" />
      </g>

      {/* WOODEN BLOCK CASTLE & TALKING GREEN DINOSAUR (Left Side) */}
      <g transform="translate(56, 336)" filter="url(#p8-shadow)">
        {/* Block Castle */}
        <rect x="0" y="92" width="150" height="58" rx="6" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
        <rect x="16" y="46" width="44" height="46" rx="6" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
        <rect x="90" y="46" width="44" height="46" rx="6" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
        <polygon points="10,46 38,14 66,46" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
        <polygon points="84,46 112,14 140,46" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />

        {/* Friendly Plush Green Dinosaur (Talks in Razeline POV!) */}
        <g
          transform="translate(154, 46)"
          className="interactive-prop"
          onClick={(e) => onAction('dinosaur', e)}
          role="button"
          aria-label="Boneka Dinosaurus Hijau"
        >
          <path d="M22 96 C2 96 4 64 26 56 L36 30 C44 10 74 10 80 30 L74 56 C94 64 92 96 72 96 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
          <ellipse cx="52" cy="76" rx="16" ry="14" fill="#FEF08A" />
          <circle cx="62" cy="28" r="3.5" fill="#1E293B" />
          <path d="M58 38 Q66 44 74 38" fill="none" stroke="#14532D" strokeWidth="2.5" strokeLinecap="round" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="88" cy="14" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="88" y="18" textAnchor="middle" fontSize="13">💬</text>
            </g>
          )}
        </g>
      </g>

      {/* RED TOY RACE CAR ON TRACK (Clue 1 for Razetta!) */}
      <g
        transform="translate(390, 504)"
        filter="url(#p8-shadow)"
        className="interactive-prop"
        onClick={(e) => onAction('race_car', e)}
        role="button"
        aria-label="Mobil balap merah"
      >
        <rect x="-18" y="-18" width="180" height="106" fill="transparent" />
        {/* Car Body */}
        <path d="M12 46 L26 22 C36 12 88 12 104 24 L132 36 C142 40 144 58 134 62 L14 62 C4 62 4 50 12 46 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" />
        <path d="M40 24 L86 24 L98 38 L32 38 Z" fill="#BAE6FD" stroke="#1E3A8A" strokeWidth="2.5" />
        {/* Racing Stripe & Number */}
        <circle cx="68" cy="50" r="10" fill="#FFFFFF" />
        <text x="68" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991B1B">8</text>
        {/* Wheels */}
        <circle cx="38" cy="64" r="16" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <circle cx="38" cy="64" r="7" fill="#FDE047" />
        <circle cx="110" cy="64" r="16" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <circle cx="110" cy="64" r="7" fill="#FDE047" />

        {!progress.l8CheckedRaceCar && isRazetta && (
          <g className="animate-clue-pulse">
            <circle cx="72" cy="42" r="56" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
            <text x="72" y="-14" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
              🔍 Cek Mobil Balap!
            </text>
          </g>
        )}
        {progress.l8CheckedRaceCar && (
          <g transform="translate(132, 16)">
            <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
          </g>
        )}
      </g>

      {/* COZY TEEPEE PLAY TENT WITH TREASURE CHEST & RACE CAR REMOTE INSIDE (Right Side) */}
      <g transform="translate(775, 162)" filter="url(#p8-shadow)">
        {/* Wooden Tent Poles sticking out top */}
        <line x1="158" y1="68" x2="212" y2="12" stroke="#B45309" strokeWidth="10" strokeLinecap="round" />
        <line x1="202" y1="68" x2="148" y2="12" stroke="#B45309" strokeWidth="10" strokeLinecap="round" />

        {/* Tent Back Canvas */}
        <polygon points="180,46 18,392 342,392" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" strokeLinejoin="round" />
        {/* Decorative Pastel Flags along Tent */}
        <path d="M126 164 L234 164" stroke="#EC4899" strokeWidth="4" />
        <polygon points="140,164 152,184 164,164" fill="#38BDF8" />
        <polygon points="168,164 180,184 192,164" fill="#FACC15" />
        <polygon points="196,164 208,184 220,164" fill="#F472B6" />

        {!progress.l8TentOpened ? (
          /* CLOSED TENT CURTAINS (Razeline opens!) */
          <g
            className="interactive-prop"
            onClick={(e) => onAction('play_tent', e)}
            role="button"
            aria-label="Tenda mainan tertutup"
          >
            <polygon points="180,192 86,392 180,392" fill="#F9A8D4" stroke="#DB2777" strokeWidth="3.5" />
            <polygon points="180,192 274,392 180,392" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3.5" />
            {isRazeline && (
              <g className="animate-clue-pulse">
                <rect x="86" y="302" width="188" height="40" rx="20" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
                <text x="180" y="327" textAnchor="middle" fontSize="15" fontWeight="800" fill="#BE185D">
                  👣 Intip Dalam Tenda!
                </text>
              </g>
            )}
          </g>
        ) : (
          /* OPEN TENT INTERIOR WITH TOY TREASURE CHEST & REMOTE! */
          <g>
            {/* Dark cozy interior */}
            <polygon points="180,192 82,392 278,392" fill="#4C1D95" opacity="0.88" />
            {/* Parted curtains */}
            <path d="M180 192 Q128 292 78 392 L58 392 Q102 288 180 192 Z" fill="#F9A8D4" stroke="#DB2777" strokeWidth="3" />
            <path d="M180 192 Q232 292 282 392 L302 392 Q258 288 180 192 Z" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3" />

            {/* TOY TREASURE CHEST INSIDE TENT */}
            <g transform="translate(122, 294)">
              {/* Chest Body */}
              <rect x="0" y="34" width="116" height="62" rx="10" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
              <rect x="48" y="48" width="20" height="18" rx="4" fill="#FDE047" stroke="#78350F" strokeWidth="2.5" />

              {/* RACE CAR REMOTE (Revealed when Chest opens!) */}
              {progress.l8ChestOpened && (
                <g
                  transform="translate(22, -16)"
                  className="interactive-prop"
                  onClick={(e) => onAction('rc_remote', e)}
                  role="button"
                  aria-label="Remote Mobil Balap"
                >
                  <rect x="-24" y="-26" width="122" height="106" fill="transparent" />
                  <circle cx="36" cy="24" r="42" fill="#FDE047" opacity="0.45" className="animate-clue-pulse" />
                  <line x1="36" y1="-16" x2="36" y2="8" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="36" cy="-16" r="5" fill="#F43F5E" />
                  <rect x="4" y="6" width="64" height="44" rx="12" fill="#EC4899" stroke="#831843" strokeWidth="3" />
                  <circle cx="22" cy="28" r="9" fill="#FDE047" stroke="#831843" strokeWidth="2" />
                  <circle cx="48" cy="22" r="5" fill="#38BDF8" />
                  <circle cx="48" cy="34" r="5" fill="#4ADE80" />
                  <text x="36" y="-24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FEF08A">
                    🎮 Ambil Remote!
                  </text>
                </g>
              )}

              {/* Chest Lid (Flips neatly open when Razetta clicks!) */}
              <g
                className={progress.l8ChestOpened ? 'prop-lid-open pointer-events-none' : 'interactive-prop'}
                onClick={(e) => !progress.l8ChestOpened && onAction('toy_chest', e)}
                role="button"
                aria-label="Peti harta karun mainan"
              >
                <path d="M-4 34 C-4 8 120 8 120 34 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="3.5" />
                {!progress.l8ChestOpened && isRazetta && (
                  <g className="animate-clue-pulse">
                    <rect x="-12" y="-12" width="140" height="114" rx="16" fill="none" stroke="#FDE047" strokeWidth="4" strokeDasharray="8 5" />
                    <text x="58" y="-18" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FEF08A">
                      🔍 Buka Peti!
                    </text>
                  </g>
                )}
              </g>
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
