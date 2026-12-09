import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface KitchenSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

const DROPLET_POSITIONS = [
  { idx: 0, x: 432, y: 558 },
  { idx: 1, x: 615, y: 545 },
  { idx: 2, x: 785, y: 525 },
];

export const KitchenScene: React.FC<KitchenSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';
  const allDropletsFound = progress.l3DropletsFound.length >= 3;

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Dapur dan Ruang Makan Keluarga Ayah Ismail"
    >
      <defs>
        <linearGradient id="kt-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
        <linearGradient id="kt-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <filter id="kt-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#065F46" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Cheerful Mint Pastel Kitchen Wall */}
      <rect x="0" y="0" width="1200" height="430" fill="url(#kt-wall)" />
      {/* Subtle kitchen backsplash tiles */}
      <rect x="0" y="255" width="1200" height="175" fill="#F0FDF4" opacity="0.7" />
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={i} x1={i * 64} y1="255" x2={i * 64} y2="430" stroke="#A7F3D0" strokeWidth="1.5" />
      ))}
      <line x1="0" y1="312" x2="1200" y2="312" stroke="#A7F3D0" strokeWidth="1.5" />
      <line x1="0" y1="370" x2="1200" y2="370" stroke="#A7F3D0" strokeWidth="1.5" />

      {/* Warm Sunny Checkered-Hint Floor */}
      <rect x="0" y="430" width="1200" height="245" fill="url(#kt-floor)" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={i * 110 + (i % 2 === 0 ? 0 : 55)} y="450" width="55" height="55" fill="#FCD34D" opacity="0.22" rx="4" />
      ))}

      {/* Kitchen Window Looking Out to Sunny Garden */}
      <g transform="translate(80, 58)">
        <rect x="0" y="0" width="215" height="165" rx="14" fill="#BAE6FD" stroke="#059669" strokeWidth="7" />
        <circle cx="164" cy="44" r="20" fill="#FDE047" />
        <path d="M0 165 Q65 118 135 142 Q178 124 215 148 L215 165 Z" fill="#4ADE80" />
        <line x1="107" y1="0" x2="107" y2="165" stroke="#059669" strokeWidth="5" />
        <line x1="0" y1="84" x2="215" y2="84" stroke="#059669" strokeWidth="5" />
      </g>

      {/* Wall Shelf with Cute Spice Jars */}
      <g transform="translate(360, 128)">
        <rect x="0" y="34" width="215" height="14" rx="6" fill="#B45309" />
        <rect x="22" y="2" width="32" height="32" rx="8" fill="#FDA4AF" stroke="#BE123C" strokeWidth="2.2" />
        <rect x="72" y="6" width="32" height="28" rx="8" fill="#FDE047" stroke="#B45309" strokeWidth="2.2" />
        <rect x="122" y="0" width="32" height="34" rx="8" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2.2" />
        <rect x="168" y="8" width="28" height="26" rx="8" fill="#86EFAC" stroke="#15803D" strokeWidth="2.2" />
      </g>

      {/* Kitchen Counter Behind Table */}
      <g transform="translate(0, 326)">
        <rect x="0" y="0" width="560" height="118" fill="#FEFCE8" stroke="#D97706" strokeWidth="3" />
        <rect x="0" y="0" width="560" height="18" fill="#F59E0B" />
        {/* Fruit bowl */}
        <g
          transform="translate(115, -46)"
          className="interactive-prop"
          onClick={(e) => onAction('fruit_bowl', e)}
          role="button"
          aria-label="Mangkuk buah segar"
        >
          <circle cx="28" cy="24" r="14" fill="#EF4444" />
          <circle cx="52" cy="22" r="14" fill="#F97316" />
          <circle cx="72" cy="26" r="13" fill="#84CC16" />
          <path d="M8 28 Q50 66 92 28 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
        </g>
      </g>

      {/* WATER DISPENSER (Middle-Back — talks in Razeline POV!) */}
      <g
        transform="translate(572, 180)"
        filter="url(#kt-shadow)"
        className="interactive-prop"
        onClick={(e) => onAction('dispenser', e)}
        role="button"
        aria-label="Dispenser air minum"
      >
        {/* Blue Water Gallon on top */}
        <rect x="24" y="0" width="84" height="96" rx="22" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3.5" />
        <rect x="34" y="26" width="64" height="58" rx="14" fill="#38BDF8" opacity="0.6" />
        {/* Bubbles inside gallon */}
        <circle cx="52" cy="48" r="6" fill="#E0F2FE" />
        <circle cx="74" cy="64" r="4.5" fill="#E0F2FE" />
        {/* Dispenser Body */}
        <rect x="14" y="92" width="104" height="188" rx="16" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.5" />
        <rect x="28" y="114" width="76" height="56" rx="10" fill="#E2E8F0" />
        {/* Red & Blue taps */}
        <rect x="40" y="122" width="16" height="16" rx="4" fill="#EF4444" />
        <rect x="76" y="122" width="16" height="16" rx="4" fill="#3B82F6" />
        {/* Blue cup waiting under tap */}
        <path d="M72 146 L94 146 L91 166 L75 166 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2" />
        {/* Lower cabinet door */}
        <rect x="26" y="186" width="80" height="78" rx="8" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="114" cy="18" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="114" y="22" textAnchor="middle" fontSize="13">💬</text>
          </g>
        )}
      </g>

      {/* DINING TABLE WITH PICNIC LUNCHBOXES (Left-Front) */}
      <g transform="translate(62, 415)" filter="url(#kt-shadow)">
        {/* Wooden Table Legs */}
        <rect x="32" y="96" width="20" height="118" rx="6" fill="#92400E" />
        <rect x="342" y="96" width="20" height="118" rx="6" fill="#92400E" />
        {/* Tablecloth */}
        <rect x="0" y="42" width="394" height="66" rx="16" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="3.5" />
        {/* Cheerful checkered stripes */}
        {[24, 84, 144, 204, 264, 324].map((x) => (
          <rect key={x} x={x} y="44" width="26" height="62" fill="#FECDD3" opacity="0.6" />
        ))}
        <rect x="4" y="46" width="386" height="18" fill="#FB7185" opacity="0.35" rx="8" />

        {/* Interactive Lunchboxes Zone (Clue 1: Ayah's Blue Lunchbox is Missing!) */}
        <g
          className="interactive-prop"
          onClick={(e) => onAction('dining_table', e)}
          role="button"
          aria-label="Meja makan dan kotak bekal piknik"
        >
          <rect x="18" y="-22" width="356" height="92" fill="transparent" />

          {/* Razeline's Pink Lunchbox */}
          <g transform="translate(36, 4)">
            <rect x="0" y="10" width="76" height="44" rx="10" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
            <rect x="-4" y="4" width="84" height="14" rx="6" fill="#F9A8D4" stroke="#BE185D" strokeWidth="2.5" />
            <circle cx="38" cy="34" r="7" fill="#FFF1F2" />
            <text x="38" y="38" textAnchor="middle" fontSize="10">🌸</text>
          </g>

          {/* Razetta's Yellow Lunchbox */}
          <g transform="translate(140, 2)">
            <rect x="0" y="10" width="76" height="46" rx="10" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
            <rect x="-4" y="4" width="84" height="14" rx="6" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
            <circle cx="38" cy="34" r="7" fill="#FFFBEB" />
            <text x="38" y="38" textAnchor="middle" fontSize="10">⭐</text>
          </g>

          {/* Empty Blue Placemat with Damp Ring (Missing Blue Lunchbox!) */}
          <g transform="translate(248, 12)">
            <rect x="0" y="10" width="104" height="42" rx="10" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="52" y="35" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1D4ED8">
              Bekal Ayah?
            </text>
            {/* Tiny water ring */}
            <circle cx="90" cy="40" r="9" fill="#7DD3FC" opacity="0.65" />
          </g>

          {!progress.l3CheckedTable && isRazetta && (
            <g className="animate-clue-pulse">
              <rect x="236" y="4" width="128" height="68" rx="16" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
              <text x="300" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">
                🔍 Periksa Meja!
              </text>
            </g>
          )}
          {progress.l3CheckedTable && (
            <g transform="translate(352, 16)">
              <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>
      </g>

      {/* FOOTPRINT & IMAGINATION DASHED TRAIL (Visible in Razeline POV or once droplets start!) */}
      {(isRazeline || progress.l3DropletsFound.length > 0) && (
        <path
          d="M410 562 Q520 578 615 545 Q710 518 820 515"
          fill="none"
          stroke={isRazeline ? '#EC4899' : '#0284C7'}
          strokeWidth="4.5"
          strokeDasharray="10 10"
          strokeLinecap="round"
          opacity={isRazeline ? '0.78' : '0.45'}
        />
      )}

      {/* 3 INTERACTIVE WATER DROPLETS TRAIL ON THE FLOOR */}
      {DROPLET_POSITIONS.map(({ idx, x, y }) => {
        const found = progress.l3DropletsFound.includes(idx);
        return (
          <g
            key={idx}
            transform={`translate(${x}, ${y})`}
            className="interactive-prop"
            onClick={(e) => onAction(`droplet_${idx}`, e)}
            role="button"
            aria-label={`Tetesan air ${idx + 1}`}
          >
            {/* Large kid-friendly tap area */}
            <circle cx="0" cy="0" r="40" fill="transparent" />
            {/* Puddle reflection */}
            <ellipse
              cx="0"
              cy="12"
              rx="28"
              ry="13"
              fill={found ? '#38BDF8' : '#7DD3FC'}
              stroke={found ? '#0284C7' : '#0EA5E9'}
              strokeWidth="2.8"
            />
            <ellipse cx="-6" cy="9" rx="10" ry="4" fill="#E0F2FE" />
            {/* Sparkling droplet above puddle */}
            <path
              d="M0 -18 C0 -18 12 -4 12 3 A12 12 0 0 1 -12 3 C-12 -4 0 -18 0 -18 Z"
              fill="#38BDF8"
              stroke="#0369A1"
              strokeWidth="2.5"
            />
            <circle cx="-3" cy="0" r="2.8" fill="#FFFFFF" />

            {!found && (isRazetta || isRazeline) && (
              <circle
                cx="0"
                cy="2"
                r="32"
                fill="none"
                stroke={isRazeline ? '#EC4899' : '#0284C7'}
                strokeWidth="3.2"
                strokeDasharray="6 5"
                className="animate-clue-pulse"
              />
            )}
            {found && (
              <g transform="translate(22, -14)">
                <circle cx="0" cy="0" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="800">✓</text>
              </g>
            )}
          </g>
        );
      })}

      {/* REFRIGERATOR WITH SWINGING DOOR & BLUE LUNCHBOX INSIDE (Right Side) */}
      <g transform="translate(835, 118)" filter="url(#kt-shadow)">
        {/* Fridge Exterior Frame */}
        <rect x="0" y="0" width="265" height="445" rx="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />

        {/* OPEN FRIDGE INTERIOR (Shown when progress.l3FridgeOpened is true!) */}
        {progress.l3FridgeOpened ? (
          <g>
            {/* Cool frost interior */}
            <rect x="14" y="16" width="237" height="412" rx="18" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="3" />

            {/* Top Shelf: Milk & Pudding */}
            <line x1="18" y1="130" x2="246" y2="130" stroke="#93C5FD" strokeWidth="6" />
            {/* Milk Carton */}
            <g transform="translate(38, 48)">
              <rect x="0" y="18" width="42" height="62" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
              <polygon points="0,18 21,0 42,18" fill="#60A5FA" stroke="#0284C7" strokeWidth="2.5" />
              <rect x="8" y="38" width="26" height="14" rx="3" fill="#BAE6FD" />
            </g>
            {/* Green Pudding */}
            <g transform="translate(152, 76)">
              <path d="M6 52 L16 14 L58 14 L68 52 Z" fill="#86EFAC" stroke="#15803D" strokeWidth="2.5" />
              <ellipse cx="37" cy="14" rx="21" ry="6" fill="#FDE047" />
              <circle cx="37" cy="8" r="5" fill="#EF4444" />
            </g>

            {/* Middle Shelf: AYAH'S BLUE LUNCHBOX! */}
            <line x1="18" y1="268" x2="246" y2="268" stroke="#93C5FD" strokeWidth="6" />
            <g
              transform="translate(64, 168)"
              className="interactive-prop"
              onClick={(e) => onAction('blue_lunchbox', e)}
              role="button"
              aria-label="Kotak Bekal Biru Ayah di dalam kulkas"
            >
              <rect x="-24" y="-22" width="186" height="132" fill="transparent" />
              {/* Sparkling golden highlight */}
              <rect
                x="-12"
                y="-8"
                width="160"
                height="108"
                rx="22"
                fill="#FEF08A"
                opacity="0.45"
                className="animate-clue-pulse"
              />
              {/* Blue Picnic Lunchbox */}
              <rect x="8" y="22" width="120" height="72" rx="14" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3.5" />
              <rect x="2" y="12" width="132" height="22" rx="9" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="3" />
              <path d="M44 12 C44 -4 92 -4 92 12" fill="none" stroke="#1E3A8A" strokeWidth="4.5" strokeLinecap="round" />
              {/* Yellow latch & Ayah label */}
              <rect x="56" y="26" width="24" height="14" rx="4" fill="#FACC15" stroke="#1E3A8A" strokeWidth="2.2" />
              <rect x="28" y="54" width="80" height="24" rx="6" fill="#DBEAFE" />
              <text x="68" y="70" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1E3A8A">
                BEKAL AYAH
              </text>
              <text x="68" y="-12" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1D4ED8">
                🍱 Ambil Bekal!
              </text>
            </g>

            {/* Bottom Shelf: Apples & Juice */}
            <line x1="18" y1="392" x2="246" y2="392" stroke="#93C5FD" strokeWidth="6" />
            <circle cx="62" cy="368" r="18" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
            <circle cx="102" cy="370" r="17" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" />
            <rect x="166" y="316" width="44" height="72" rx="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />

            {/* Swung-open Fridge Door Edge on Right */}
            <path
              d="M262 12 L314 -10 L314 452 L262 434 Z"
              fill="#BAE6FD"
              stroke="#0284C7"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          /* CLOSED FRIDGE DOOR (Interactive to Open!) */
          <g
            className="interactive-prop"
            onClick={(e) => onAction('fridge_door', e)}
            role="button"
            aria-label="Pintu Kulkas"
          >
            {/* Freezer top section */}
            <rect x="10" y="10" width="245" height="128" rx="20" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="3" />
            <rect x="28" y="56" width="12" height="46" rx="6" fill="#0284C7" />

            {/* Main fridge door */}
            <rect x="10" y="148" width="245" height="286" rx="20" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="3" />
            {/* Door Handle */}
            <rect x="28" y="182" width="12" height="72" rx="6" fill="#0284C7" />

            {/* Cute Family Fridge Magnets (Talks in Razeline POV!) */}
            <g transform="translate(105, 58)">
              <circle cx="0" cy="0" r="14" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" fontSize="14">☀️</text>
              <rect x="44" y="-12" width="64" height="44" rx="4" fill="#FEF9C3" stroke="#EAB308" strokeWidth="2" transform="rotate(5 76 10)" />
              <text x="76" y="12" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E" transform="rotate(5 76 10)">
                PIKNIK!
              </text>
            </g>
            <g transform="translate(115, 224)">
              <circle cx="0" cy="0" r="16" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="0" y="6" textAnchor="middle" fontSize="15">❤️</text>
              <circle cx="54" cy="18" r="16" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
              <text x="54" y="24" textAnchor="middle" fontSize="15">🍉</text>
            </g>

            {allDropletsFound && (
              <g className="animate-clue-pulse">
                <rect x="0" y="142" width="265" height="302" rx="24" fill="none" stroke="#F59E0B" strokeWidth="5" strokeDasharray="10 6" />
                <rect x="44" y="284" width="182" height="44" rx="22" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
                <text x="135" y="312" textAnchor="middle" fontSize="16" fontWeight="800" fill="#B45309">
                  ✨ Buka Kulkas!
                </text>
              </g>
            )}
            {isRazeline && !allDropletsFound && (
              <g className="animate-clue-pulse">
                <circle cx="222" cy="176" r="13" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
                <text x="222" y="180" textAnchor="middle" fontSize="13">💬</text>
              </g>
            )}
          </g>
        )}
      </g>
    </svg>
  );
};
