import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface BedroomSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

export const BedroomScene: React.FC<BedroomSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Kamar Tidur Keluarga Ayah Ismail"
    >
      <defs>
        <linearGradient id="br-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#EDE9FE" />
        </linearGradient>
        <linearGradient id="br-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3D5B5" />
          <stop offset="100%" stopColor="#E1B58B" />
        </linearGradient>
        <filter id="br-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#4C1D95" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Cozy Pastel Lavender Wall */}
      <rect x="0" y="0" width="1200" height="440" fill="url(#br-wall)" />
      {/* Gentle scattered storybook stars on wallpaper */}
      {[
        [120, 90], [260, 140], [450, 78], [670, 110], [880, 82], [1080, 130], [380, 210], [990, 210],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="5" fill="#DDD6FE" />
      ))}
      <rect x="0" y="424" width="1200" height="20" fill="#DDD6FE" stroke="#C4B5FD" strokeWidth="2" />

      {/* Warm Floor */}
      <rect x="0" y="444" width="1200" height="231" fill="url(#br-floor)" />

      {/* Starry Bedroom Window */}
      <g transform="translate(495, 58)">
        <rect x="0" y="0" width="210" height="175" rx="16" fill="#DBEAFE" stroke="#8B5CF6" strokeWidth="7" />
        <circle cx="150" cy="48" r="22" fill="#FDE047" />
        <circle cx="72" cy="70" r="18" fill="#FFFFFF" opacity="0.88" />
        <circle cx="94" cy="68" r="22" fill="#FFFFFF" opacity="0.88" />
        <line x1="105" y1="0" x2="105" y2="175" stroke="#8B5CF6" strokeWidth="5" />
        <line x1="0" y1="90" x2="210" y2="90" stroke="#8B5CF6" strokeWidth="5" />
        {/* Pastel pink curtains */}
        <path d="M-12 -6 L38 -6 C30 65 25 120 6 184 L-16 184 Z" fill="#F9A8D4" stroke="#EC4899" strokeWidth="2.5" />
        <path d="M222 -6 L172 -6 C180 65 185 120 204 184 L226 184 Z" fill="#F9A8D4" stroke="#EC4899" strokeWidth="2.5" />
      </g>

      {/* Cute Cloud & Moon Wall Decoration */}
      <g transform="translate(880, 92)">
        <line x1="60" y1="-92" x2="60" y2="20" stroke="#A78BFA" strokeWidth="2.5" />
        <path
          d="M28 45 C14 45 14 24 28 24 C32 10 54 6 66 18 C78 12 96 22 92 38 C102 42 98 54 86 54 L28 54 Z"
          fill="#FFFFFF"
          stroke="#C4B5FD"
          strokeWidth="2.5"
        />
        <line x1="40" y1="54" x2="40" y2="80" stroke="#A78BFA" strokeWidth="2" />
        <line x1="72" y1="54" x2="72" y2="92" stroke="#A78BFA" strokeWidth="2" />
        <text x="33" y="94" fontSize="16">⭐</text>
        <text x="65" y="106" fontSize="16">🌙</text>
      </g>

      {/* Soft Round Bedroom Rug */}
      <ellipse cx="580" cy="566" rx="285" ry="68" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="5" />
      <ellipse cx="580" cy="566" rx="235" ry="50" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="3" strokeDasharray="10 8" />

      {/* STUDY DESK & AYAH'S LAPTOP (Left Side) */}
      <g transform="translate(65, 290)" filter="url(#br-shadow)">
        {/* Chair behind desk */}
        <rect x="92" y="120" width="96" height="90" rx="16" fill="#60A5FA" stroke="#2563EB" strokeWidth="3" />
        <rect x="110" y="210" width="12" height="54" rx="4" fill="#1D4ED8" />
        <rect x="158" y="210" width="12" height="54" rx="4" fill="#1D4ED8" />

        {/* Desk Frame */}
        <rect x="0" y="100" width="286" height="24" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="18" y="124" width="22" height="140" rx="6" fill="#92400E" />
        <rect x="246" y="124" width="22" height="140" rx="6" fill="#92400E" />
        {/* Side drawer */}
        <rect x="184" y="124" width="84" height="72" rx="8" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
        <circle cx="226" cy="160" r="5" fill="#FEF3C7" />

        {/* Desk Lamp */}
        <g
          transform="translate(212, 2)"
          className="interactive-prop"
          onClick={(e) => onAction('lamp', e)}
          role="button"
          aria-label="Lampu meja belajar"
        >
          <rect x="14" y="88" width="42" height="12" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          <path d="M35 88 L46 42 L22 24" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 34 L34 10 L44 38 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="52" cy="18" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="52" y="22" textAnchor="middle" fontSize="12">💬</text>
            </g>
          )}
        </g>

        {/* AYAH'S LAPTOP (Clue 1: Ayah bekerja jam 20:00!) */}
        <g
          transform="translate(46, 18)"
          className="interactive-prop"
          onClick={(e) => onAction('laptop', e)}
          role="button"
          aria-label="Laptop kerja Ayah"
        >
          <rect x="-12" y="-12" width="152" height="106" fill="transparent" />
          {/* Screen */}
          <rect x="10" y="0" width="110" height="72" rx="9" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <rect x="18" y="8" width="94" height="56" rx="5" fill="#E0F2FE" />
          {/* Mini document & clock on screen */}
          <rect x="26" y="16" width="48" height="6" rx="3" fill="#0284C7" />
          <rect x="26" y="27" width="68" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="26" y="37" width="54" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="64" y="46" width="40" height="14" rx="4" fill="#FEF08A" />
          <text x="84" y="57" textAnchor="middle" fontSize="10" fontWeight="800" fill="#854D0E">20:00</text>
          {/* Keyboard base */}
          <path d="M0 72 L130 72 L138 84 L-8 84 Z" fill="#94A3B8" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />

          {!progress.l2CheckedLaptop && isRazetta && (
            <g className="animate-clue-pulse">
              <circle cx="65" cy="40" r="46" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="8 5" />
              <text x="65" y="-14" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">
                🔍 Cek Laptop!
              </text>
            </g>
          )}
          {progress.l2CheckedLaptop && (
            <g transform="translate(116, 4)">
              <circle cx="0" cy="0" r="12" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="13" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>
      </g>

      {/* NIGHTSTAND & STORYBOOK (Middle) */}
      <g transform="translate(415, 365)" filter="url(#br-shadow)">
        <rect x="0" y="42" width="128" height="122" rx="14" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
        <rect x="16" y="58" width="96" height="40" rx="8" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
        <rect x="16" y="108" width="96" height="40" rx="8" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
        <circle cx="64" cy="78" r="5" fill="#9A3412" />
        <circle cx="64" cy="128" r="5" fill="#9A3412" />

        {/* STORYBOOK (Clue 2 + Triggers 3-Card Sequence Puzzle!) */}
        <g
          transform="translate(18, -6)"
          className="interactive-prop"
          onClick={(e) => onAction('storybook', e)}
          role="button"
          aria-label="Buku dongeng sebelum tidur"
        >
          <rect x="-12" y="-18" width="118" height="72" fill="transparent" />
          {/* Open illustrated storybook */}
          <path d="M6 40 Q32 28 48 40 Q64 28 90 40 L94 12 Q66 0 48 12 Q30 0 2 12 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
          <line x1="48" y1="12" x2="48" y2="40" stroke="#0284C7" strokeWidth="2.5" />
          {/* Little star & lines in book */}
          <circle cx="24" cy="24" r="6" fill="#FACC15" />
          <line x1="58" y1="20" x2="82" y2="20" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="58" y1="28" x2="78" y2="28" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />

          {!progress.l2SequenceSolved && isRazetta && (
            <g className="animate-clue-pulse">
              <circle cx="48" cy="22" r="36" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="7 5" />
              <text x="48" y="-20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">
                {progress.l2CheckedLaptop ? '🧩 Susun Ingatan!' : '🔍 Buku Dongeng'}
              </text>
            </g>
          )}
          {progress.l2CheckedStorybook && (
            <g transform="translate(88, 6)">
              <circle cx="0" cy="0" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>
      </g>

      {/* COZY FAMILY BED WITH PILLOWS, UNDER-BED PEEK & TEDDY BEAR (Right Side) */}
      <g transform="translate(595, 255)" filter="url(#br-shadow)">
        {/* Shadow under bed */}
        <rect x="28" y="255" width="490" height="44" rx="16" fill="#3B2A20" opacity="0.48" />

        {/* Wooden Headboard */}
        <rect x="358" y="16" width="176" height="248" rx="24" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
        <rect x="376" y="34" width="140" height="120" rx="14" fill="#D97706" opacity="0.5" />

        {/* Mattress & Cozy Patchwork Quilt */}
        <rect x="18" y="142" width="510" height="118" rx="22" fill="#FFFBEB" stroke="#78350F" strokeWidth="3.5" />
        {/* Pastel Patchwork Blanket */}
        <path
          d="M18 175 C120 162 240 162 345 174 L345 258 L36 258 C24 258 18 248 18 236 Z"
          fill="#93C5FD"
          stroke="#2563EB"
          strokeWidth="3"
        />
        {/* Quilt patches */}
        <rect x="44" y="188" width="66" height="50" rx="10" fill="#FDE68A" opacity="0.85" />
        <rect x="128" y="186" width="66" height="50" rx="10" fill="#FDA4AF" opacity="0.85" />
        <rect x="212" y="188" width="66" height="50" rx="10" fill="#A7F3D0" opacity="0.85" />
        <rect x="292" y="188" width="38" height="50" rx="10" fill="#DDD6FE" opacity="0.85" />

        {/* Bed Legs */}
        <rect x="24" y="252" width="22" height="42" rx="6" fill="#78350F" />
        <rect x="500" y="252" width="22" height="42" rx="6" fill="#78350F" />

        {/* Fluffy Bed Pillows (Talks in Razeline POV!) */}
        <g
          transform="translate(362, 96)"
          className="interactive-prop"
          onClick={(e) => onAction('pillow', e)}
          role="button"
          aria-label="Bantal empuk di kasur"
        >
          <rect x="0" y="10" width="132" height="56" rx="22" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
          <rect x="20" y="0" width="118" height="52" rx="20" fill="#FCE7F3" stroke="#F472B6" strokeWidth="3" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="122" cy="-2" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="122" y="2" textAnchor="middle" fontSize="13">💬</text>
            </g>
          )}
        </g>

        {/* RAZELINE'S TEDDY BEAR (Wearing Ayah's Reading Glasses!) */}
        <g
          transform="translate(220, 62)"
          className="interactive-prop"
          onClick={(e) => onAction('teddy_bear', e)}
          role="button"
          aria-label="Boneka Beruang Razeline"
        >
          <rect x="-18" y="-20" width="128" height="145" fill="transparent" />
          {/* Ears */}
          <circle cx="20" cy="24" r="15" fill="#B45309" stroke="#78350F" strokeWidth="2.8" />
          <circle cx="20" cy="24" r="8" fill="#FDE68A" />
          <circle cx="72" cy="24" r="15" fill="#B45309" stroke="#78350F" strokeWidth="2.8" />
          <circle cx="72" cy="24" r="8" fill="#FDE68A" />
          {/* Body */}
          <ellipse cx="46" cy="88" rx="34" ry="32" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="46" cy="90" rx="20" ry="18" fill="#FDE68A" />
          {/* Cute bow tie */}
          <polygon points="34,68 46,74 34,80" fill="#EC4899" />
          <polygon points="58,68 46,74 58,80" fill="#EC4899" />
          <circle cx="46" cy="74" r="4" fill="#F472B6" />
          {/* Paws */}
          <ellipse cx="14" cy="84" rx="12" ry="16" fill="#B45309" stroke="#78350F" strokeWidth="2.5" transform="rotate(20 14 84)" />
          <ellipse cx="78" cy="84" rx="12" ry="16" fill="#B45309" stroke="#78350F" strokeWidth="2.5" transform="rotate(-20 78 84)" />
          {/* Head */}
          <circle cx="46" cy="44" r="30" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          {/* Snout */}
          <ellipse cx="46" cy="52" rx="13" ry="10" fill="#FEF3C7" />
          <ellipse cx="46" cy="48" rx="5" ry="3.5" fill="#451A03" />
          <path d="M41 54 Q46 58 51 54" fill="none" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="35" cy="39" r="3.2" fill="#292524" />
          <circle cx="57" cy="39" r="3.2" fill="#292524" />

          {/* AYAH'S READING GLASSES ON TEDDY BEAR! (Subtle before solving, gleaming after solving!) */}
          <g opacity={progress.l2SequenceSolved ? 1 : 0.72}>
            <circle cx="35" cy="39" r="9.5" fill="#BAE6FD" fillOpacity="0.45" stroke="#0369A1" strokeWidth="3" />
            <circle cx="57" cy="39" r="9.5" fill="#BAE6FD" fillOpacity="0.45" stroke="#0369A1" strokeWidth="3" />
            <line x1="44.5" y1="39" x2="47.5" y2="39" stroke="#0369A1" strokeWidth="3" />
          </g>

          {progress.l2SequenceSolved && (
            <g className="animate-clue-pulse">
              <circle cx="46" cy="42" r="46" fill="none" stroke="#FACC15" strokeWidth="4" strokeDasharray="8 5" />
              <text x="46" y="-14" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
                👓 Ambil Kacamata!
              </text>
            </g>
          )}
          {!progress.l2SequenceSolved && isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="84" cy="14" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="84" y="18" textAnchor="middle" fontSize="13">💬</text>
            </g>
          )}
        </g>

        {/* UNDER-BED PEEK ZONE (Interactive for Razeline!) */}
        <g
          className="interactive-prop"
          onClick={(e) => onAction('under_bed', e)}
          role="button"
          aria-label="Intip kolong kasur"
        >
          <rect x="85" y="250" width="350" height="58" fill="transparent" />
          {/* Cute stray pink slipper peeking from under bed */}
          <ellipse cx="265" cy="278" rx="26" ry="12" fill="#FB7185" stroke="#BE123C" strokeWidth="2.5" />
          <ellipse cx="256" cy="276" rx="11" ry="6" fill="#FFE4E6" />
          {isRazeline && !progress.l2PeekedUnderBed && (
            <g className="animate-clue-pulse">
              <rect x="175" y="258" width="176" height="36" rx="18" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
              <text x="263" y="281" textAnchor="middle" fontSize="14" fontWeight="800" fill="#BE185D">
                👣 Intip Kolong Kasur!
              </text>
            </g>
          )}
        </g>
      </g>

      {/* Toy Basket on Floor (Bottom-Left — fun interactive prop) */}
      <g
        transform="translate(115, 520)"
        className="interactive-prop"
        onClick={(e) => onAction('toy_basket', e)}
        role="button"
        aria-label="Keranjang mainan"
      >
        <path d="M12 22 L106 22 L94 84 L24 84 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
        <rect x="6" y="14" width="106" height="14" rx="6" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
        {/* Colorful blocks & ball peeking out */}
        <circle cx="38" cy="10" r="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
        <rect x="62" y="-4" width="24" height="22" rx="4" fill="#FB7185" stroke="#BE123C" strokeWidth="2.5" transform="rotate(12 74 7)" />
      </g>
    </svg>
  );
};
