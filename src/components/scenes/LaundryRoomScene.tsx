import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface LaundryRoomSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

const BUBBLE_POSITIONS = [
  { idx: 0, x: 382, y: 556 },
  { idx: 1, x: 585, y: 540 },
  { idx: 2, x: 775, y: 552 },
];

export const LaundryRoomScene: React.FC<LaundryRoomSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';
  const allBubblesFound = progress.l7BubblesFound.length >= 3;

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Kamar Mandi dan Ruang Cuci Keluarga"
    >
      <defs>
        <linearGradient id="l7-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECFEFF" />
          <stop offset="100%" stopColor="#CFFAFE" />
        </linearGradient>
        <linearGradient id="l7-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <filter id="l7-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#155E75" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Bright Clean Aqua Tile Wall */}
      <rect x="0" y="0" width="1200" height="430" fill="url(#l7-wall)" />
      {Array.from({ length: 18 }).map((_, i) => (
        <line key={i} x1={i * 70} y1="0" x2={i * 70} y2="430" stroke="#A5F3FC" strokeWidth="1.5" opacity="0.6" />
      ))}
      {[110, 215, 320].map((y) => (
        <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#A5F3FC" strokeWidth="1.5" opacity="0.6" />
      ))}

      {/* Clean Pastel Bathroom Floor */}
      <rect x="0" y="430" width="1200" height="245" fill="url(#l7-floor)" />
      {/* Cozy Pink Bath Mat */}
      <rect x="115" y="485" width="245" height="96" rx="22" fill="#FCE7F3" stroke="#F472B6" strokeWidth="4" />

      {/* Oval Mirror & Sink (Left Side — Clue 1 for Razetta!) */}
      <g transform="translate(105, 86)" filter="url(#l7-shadow)">
        {/* Mirror */}
        <ellipse cx="132" cy="88" rx="76" ry="92" fill="#E0F2FE" stroke="#0891B2" strokeWidth="8" />
        <path d="M96 48 L128 24 M92 78 L152 34" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.7" />

        {/* Sink Basin & Cabinet */}
        <g
          transform="translate(12, 206)"
          className="interactive-prop"
          onClick={(e) => onAction('sink', e)}
          role="button"
          aria-label="Wastafel dengan busa sabun"
        >
          <rect x="18" y="64" width="204" height="148" rx="14" fill="#FFFFFF" stroke="#0891B2" strokeWidth="3.5" />
          <line x1="120" y1="68" x2="120" y2="208" stroke="#CFFAFE" strokeWidth="3" />
          <circle cx="102" cy="136" r="6" fill="#0891B2" />
          <circle cx="138" cy="136" r="6" fill="#0891B2" />
          {/* Sink Countertop & Basin */}
          <rect x="0" y="34" width="240" height="36" rx="14" fill="#F0FDFA" stroke="#0E7490" strokeWidth="3.5" />
          {/* Chrome Faucet */}
          <path d="M120 34 L120 8 C120 -6 146 -6 146 12" fill="none" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
          {/* Soap Bottle */}
          <rect x="28" y="0" width="30" height="36" rx="8" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
          {/* Soap Foam on Sink Rim */}
          <circle cx="152" cy="34" r="10" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="168" cy="30" r="12" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="184" cy="36" r="9" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />

          {!progress.l7CheckedSink && isRazetta && (
            <g className="animate-clue-pulse">
              <circle cx="164" cy="32" r="38" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="7 5" />
              <text x="164" y="-14" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">
                🔍 Cek Wastafel!
              </text>
            </g>
          )}
          {progress.l7CheckedSink && (
            <g transform="translate(216, 16)">
              <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>

        {/* Cute Yellow Rubber Duck (Talks in Razeline POV!) */}
        <g
          transform="translate(185, 200)"
          className="interactive-prop"
          onClick={(e) => onAction('rubber_duck', e)}
          role="button"
          aria-label="Bebek karet kuning"
        >
          <ellipse cx="26" cy="32" rx="20" ry="13" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
          <circle cx="36" cy="18" r="11" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
          <polygon points="45,16 55,20 45,23" fill="#F97316" />
          <circle cx="39" cy="15" r="2.2" fill="#1E293B" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="52" cy="2" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="52" y="6" textAnchor="middle" fontSize="12">💬</text>
            </g>
          )}
        </g>
      </g>

      {/* FRONT-LOAD WASHING MACHINE (Center-Back — talks in Razeline POV!) */}
      <g
        transform="translate(495, 224)"
        filter="url(#l7-shadow)"
        className="interactive-prop"
        onClick={(e) => onAction('washing_machine', e)}
        role="button"
        aria-label="Mesin cuci keluarga"
      >
        <rect x="0" y="0" width="218" height="252" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
        <rect x="14" y="16" width="190" height="44" rx="10" fill="#E0F2FE" />
        <circle cx="176" cy="38" r="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
        <rect x="28" y="28" width="62" height="20" rx="5" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
        {/* Round Laundry Drum Window */}
        <circle cx="109" cy="152" r="64" fill="#BAE6FD" stroke="#0284C7" strokeWidth="8" />
        <path d="M52 162 Q82 142 109 162 Q136 182 166 158 A60 60 0 0 1 52 162 Z" fill="#38BDF8" opacity="0.65" />
        <circle cx="92" cy="136" r="10" fill="#FFFFFF" opacity="0.7" />
        <circle cx="128" cy="148" r="8" fill="#FFFFFF" opacity="0.7" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="204" cy="16" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="204" y="20" textAnchor="middle" fontSize="13">💬</text>
          </g>
        )}
      </g>

      {/* Wall Towel Rack */}
      <g transform="translate(835, 136)">
        <rect x="0" y="0" width="230" height="14" rx="7" fill="#0891B2" />
        <rect x="28" y="10" width="68" height="106" rx="10" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
        <rect x="128" y="10" width="68" height="114" rx="10" fill="#A7F3D0" stroke="#047857" strokeWidth="3" />
      </g>

      {/* SOAP BUBBLE TRAIL PATH (Visible in Razeline POV or once started) */}
      {(isRazeline || progress.l7BubblesFound.length > 0) && (
        <path
          d="M340 530 Q470 578 585 540 Q700 510 855 545"
          fill="none"
          stroke={isRazeline ? '#EC4899' : '#0284C7'}
          strokeWidth="4.5"
          strokeDasharray="10 10"
          strokeLinecap="round"
          opacity={isRazeline ? '0.78' : '0.45'}
        />
      )}

      {/* 3 INTERACTIVE SOAP FOAM CLUES ON FLOOR */}
      {BUBBLE_POSITIONS.map(({ idx, x, y }) => {
        const found = progress.l7BubblesFound.includes(idx);
        return (
          <g
            key={idx}
            transform={`translate(${x}, ${y})`}
            className="interactive-prop"
            onClick={(e) => onAction(`bubble_${idx}`, e)}
            role="button"
            aria-label={`Jejak busa sabun ${idx + 1}`}
          >
            <circle cx="0" cy="0" r="40" fill="transparent" />
            <circle cx="-12" cy="8" r="15" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.8" />
            <circle cx="10" cy="4" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.8" />
            <circle cx="0" cy="-10" r="12" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="6" cy="-2" r="4" fill="#BAE6FD" />

            {!found && (isRazetta || isRazeline) && (
              <circle
                cx="0"
                cy="2"
                r="34"
                fill="none"
                stroke={isRazeline ? '#EC4899' : '#0891B2'}
                strokeWidth="3.2"
                strokeDasharray="6 5"
                className="animate-clue-pulse"
              />
            )}
            {found && (
              <g transform="translate(24, -16)">
                <circle cx="0" cy="0" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="800">✓</text>
              </g>
            )}
          </g>
        );
      })}

      {/* LAUNDRY BASKET WITH FOLDED TOWELS & AYAH'S BLUE WRISTWATCH (Right Side) */}
      <g transform="translate(865, 365)" filter="url(#l7-shadow)">
        {/* Woven Laundry Basket Base */}
        <path d="M18 82 L222 82 L198 206 L42 206 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="4" />
        <rect x="8" y="68" width="224" height="22" rx="10" fill="#FBBF24" stroke="#92400E" strokeWidth="3.5" />
        <line x1="66" y1="90" x2="76" y2="200" stroke="#B45309" strokeWidth="3" opacity="0.55" />
        <line x1="120" y1="90" x2="120" y2="200" stroke="#B45309" strokeWidth="3" opacity="0.55" />
        <line x1="174" y1="90" x2="164" y2="200" stroke="#B45309" strokeWidth="3" opacity="0.55" />

        {/* AYAH'S BLUE WRISTWATCH (Revealed when towel pile slides left!) */}
        {progress.l7TowelsMoved && (
          <g
            transform="translate(76, 4)"
            className="interactive-prop"
            onClick={(e) => onAction('blue_watch', e)}
            role="button"
            aria-label="Jam Tangan Biru Ayah"
          >
            <rect x="-24" y="-20" width="136" height="106" fill="transparent" />
            <circle cx="44" cy="36" r="42" fill="#FDE047" opacity="0.4" className="animate-clue-pulse" />
            <rect x="14" y="24" width="60" height="22" rx="8" fill="#0284C7" stroke="#0C4A6E" strokeWidth="3" />
            <circle cx="44" cy="35" r="20" fill="#FFFFFF" stroke="#0369A1" strokeWidth="4" />
            <line x1="44" y1="35" x2="44" y2="23" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
            <line x1="44" y1="35" x2="54" y2="39" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
            <text x="44" y="-12" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
              ⌚ Ambil Jam Ayah!
            </text>
          </g>
        )}

        {/* STACK OF FOLDED TOWELS (Slides smoothly left to reveal watch!) */}
        <g transform="translate(36, 16)">
          <g
            className={progress.l7TowelsMoved ? 'prop-slide-left pointer-events-none' : 'interactive-prop'}
            onClick={(e) => !progress.l7TowelsMoved && onAction('towel_stack', e)}
            role="button"
            aria-label="Tumpukan handuk di keranjang"
          >
            <rect x="0" y="26" width="166" height="32" rx="14" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" />
            <rect x="10" y="0" width="146" height="32" rx="14" fill="#F9A8D4" stroke="#BE185D" strokeWidth="3" />
            {allBubblesFound && !progress.l7TowelsMoved && (
              <g className="animate-clue-pulse">
                <rect x="-10" y="-10" width="186" height="76" rx="18" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
                <text x="83" y="-18" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
                  ✨ Geser Handuk!
                </text>
              </g>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
