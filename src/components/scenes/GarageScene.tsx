import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface GarageSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

export const GarageScene: React.FC<GarageSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Garasi Sepeda Keluarga Ayah Ismail"
    >
      <defs>
        <linearGradient id="g5-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
        <linearGradient id="g5-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <filter id="g5-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1E3A8A" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Clean Pastel Blue Garage Wall */}
      <rect x="0" y="0" width="1200" height="430" fill="url(#g5-wall)" />
      {/* Garage Roller Door Background Panel */}
      <rect x="52" y="42" width="420" height="388" rx="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="4" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1="56" y1={95 + i * 48} x2="468" y2={95 + i * 48} stroke="#CBD5E1" strokeWidth="3" />
      ))}

      {/* Clean Garage Floor */}
      <rect x="0" y="430" width="1200" height="245" fill="url(#g5-floor)" />
      {/* Cheerful Striped Garage Mat */}
      <rect x="130" y="485" width="470" height="122" rx="18" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />

      {/* Wall Pegboard & Bike Helmets (Talks in Razeline POV!) */}
      <g transform="translate(530, 74)" filter="url(#g5-shadow)">
        <rect x="0" y="0" width="320" height="165" rx="14" fill="#FDE68A" stroke="#D97706" strokeWidth="4" />
        <rect x="16" y="132" width="288" height="16" rx="6" fill="#B45309" />
        {/* Yellow Bike Helmet */}
        <g
          transform="translate(46, 76)"
          className="interactive-prop"
          onClick={(e) => onAction('helmet', e)}
          role="button"
          aria-label="Helm sepeda kuning"
        >
          <path d="M6 54 C6 12 78 12 78 54 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
          <path d="M22 30 L42 30" stroke="#FEF9C3" strokeWidth="4" strokeLinecap="round" />
          <rect x="0" y="50" width="84" height="10" rx="5" fill="#F97316" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="78" cy="14" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="78" y="18" textAnchor="middle" fontSize="13">💬</text>
            </g>
          )}
        </g>
        {/* Pink Helmet */}
        <g transform="translate(178, 82)">
          <path d="M6 48 C6 10 72 10 72 48 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <rect x="0" y="44" width="78" height="10" rx="5" fill="#F43F5E" />
        </g>
      </g>

      {/* RAZELINE'S PASTEL BICYCLE WITH FLAT FRONT TIRE (Clue 1 for Razetta!) */}
      <g
        transform="translate(160, 318)"
        filter="url(#g5-shadow)"
        className="interactive-prop"
        onClick={(e) => onAction('flat_bike', e)}
        role="button"
        aria-label="Sepeda Razeline dengan ban kempes"
      >
        <rect x="-15" y="-12" width="350" height="230" fill="transparent" />
        {/* Rear Wheel (Round & Good) */}
        <circle cx="72" cy="145" r="54" fill="none" stroke="#334155" strokeWidth="12" />
        <circle cx="72" cy="145" r="42" fill="none" stroke="#94A3B8" strokeWidth="3" />
        <circle cx="72" cy="145" r="10" fill="#F472B6" />

        {/* Front Wheel (Visibly Flat / Squished at Bottom!) */}
        <ellipse cx="256" cy="154" rx="58" ry="44" fill="none" stroke="#334155" strokeWidth="12" />
        <ellipse cx="256" cy="154" rx="44" ry="32" fill="none" stroke="#94A3B8" strokeWidth="3" />
        <circle cx="256" cy="154" r="10" fill="#F472B6" />

        {/* Pastel Pink Bike Frame */}
        <path d="M72 145 L154 145 L224 72 L124 72 Z" fill="none" stroke="#EC4899" strokeWidth="10" strokeLinejoin="round" />
        <line x1="224" y1="72" x2="256" y2="154" stroke="#EC4899" strokeWidth="9" strokeLinecap="round" />
        {/* Seat & Handlebar */}
        <rect x="104" y="54" width="44" height="14" rx="7" fill="#7C2D12" />
        <path d="M214 54 L238 54 L224 72" fill="none" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
        {/* Cute Front Basket */}
        <rect x="234" y="64" width="44" height="34" rx="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />

        {!progress.l5CheckedFlatTire && isRazetta && (
          <g className="animate-clue-pulse">
            <circle cx="256" cy="154" r="56" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
            <text x="256" y="88" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
              🔍 Cek Ban Kempes!
            </text>
          </g>
        )}
        {progress.l5CheckedFlatTire && (
          <g transform="translate(298, 114)">
            <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
          </g>
        )}
      </g>

      {/* GARAGE STORAGE RACK WITH UNDER-RACK PEEK ZONE (Middle-Right) */}
      <g transform="translate(555, 290)" filter="url(#g5-shadow)">
        {/* Shadow under rack */}
        <rect x="18" y="218" width="248" height="36" rx="12" fill="#1E293B" opacity="0.35" />
        {/* Wooden Storage Shelf */}
        <rect x="10" y="16" width="16" height="220" rx="5" fill="#92400E" />
        <rect x="258" y="16" width="16" height="220" rx="5" fill="#92400E" />
        <rect x="0" y="16" width="284" height="16" rx="6" fill="#B45309" />
        <rect x="0" y="106" width="284" height="16" rx="6" fill="#B45309" />
        <rect x="0" y="196" width="284" height="16" rx="6" fill="#B45309" />

        {/* Red Toolbox (Talks in Razeline POV!) */}
        <g
          transform="translate(34, 42)"
          className="interactive-prop"
          onClick={(e) => onAction('toolbox', e)}
          role="button"
          aria-label="Kotak perkakas merah"
        >
          <rect x="0" y="14" width="108" height="50" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <path d="M34 14 L34 4 L74 4 L74 14" fill="none" stroke="#991B1B" strokeWidth="4" />
          <rect x="44" y="28" width="20" height="12" rx="3" fill="#FDE047" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="102" cy="8" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="102" y="12" textAnchor="middle" fontSize="12">💬</text>
            </g>
          )}
        </g>

        {/* Blue Sports Ball */}
        <circle cx="212" cy="76" r="26" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
        {/* Rolled Picnic Mat */}
        <rect x="34" y="150" width="165" height="44" rx="22" fill="#86EFAC" stroke="#15803D" strokeWidth="3" />

        {/* UNDER-RACK PEEK ZONE (Clue 2 — Best in POV Razeline!) */}
        <g
          className="interactive-prop"
          onClick={(e) => onAction('under_rack', e)}
          role="button"
          aria-label="Intip kolong rak garasi"
        >
          <rect x="18" y="206" width="248" height="54" fill="transparent" />
          {/* Little nozzle hose tip / valve cap peeking out */}
          <circle cx="142" cy="232" r="10" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
          {!progress.l5PeekedBikeRack && isRazeline && (
            <g className="animate-clue-pulse">
              <rect x="52" y="214" width="182" height="36" rx="18" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
              <text x="143" y="237" textAnchor="middle" fontSize="14" fontWeight="800" fill="#BE185D">
                👣 Intip Kolong Rak!
              </text>
            </g>
          )}
          {progress.l5PeekedBikeRack && (
            <g transform="translate(226, 230)">
              <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>
      </g>

      {/* CARDBOARD BOX & HIDDEN MINI BICYCLE PUMP (Right Corner) */}
      <g transform="translate(918, 392)" filter="url(#g5-shadow)">
        {/* AYAH'S BLUE MINI PUMP (Revealed when Cardboard Box slides left!) */}
        {progress.l5BoxMoved && (
          <g
            transform="translate(82, 26)"
            className="interactive-prop"
            onClick={(e) => onAction('bike_pump', e)}
            role="button"
            aria-label="Pompa Ban Mini Ayah"
          >
            <rect x="-32" y="-22" width="128" height="162" fill="transparent" />
            <circle cx="32" cy="64" r="54" fill="#FDE047" opacity="0.38" className="animate-clue-pulse" />
            <rect x="20" y="34" width="24" height="82" rx="7" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
            <line x1="32" y1="12" x2="32" y2="34" stroke="#64748B" strokeWidth="6" />
            <rect x="6" y="4" width="52" height="12" rx="6" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
            <rect x="2" y="114" width="60" height="12" rx="5" fill="#334155" />
            <path d="M44 102 Q72 102 72 68" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
            <text x="32" y="-12" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1D4ED8">
              🔧 Ambil Pompa!
            </text>
          </g>
        )}

        {/* CARDBOARD BOX (Slides smoothly left to reveal the pump!) */}
        <g transform="translate(46, 36)">
          <g
            className={progress.l5BoxMoved ? 'prop-slide-left pointer-events-none' : 'interactive-prop'}
            onClick={(e) => !progress.l5BoxMoved && onAction('cardboard_box', e)}
            role="button"
            aria-label="Kardus cokelat di garasi"
          >
            <rect x="0" y="0" width="142" height="122" rx="10" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
            <rect x="0" y="0" width="142" height="28" rx="6" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
            <rect x="52" y="0" width="38" height="58" fill="#FEF3C7" opacity="0.55" />
            <text x="71" y="84" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FEF3C7">
              PERALATAN
            </text>
            {progress.l5PeekedBikeRack && !progress.l5BoxMoved && (
              <g className="animate-clue-pulse">
                <rect x="-10" y="-10" width="162" height="142" rx="16" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
                <text x="71" y="-18" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
                  ✨ Geser Kardus!
                </text>
              </g>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
