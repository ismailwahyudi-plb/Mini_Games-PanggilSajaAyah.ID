import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface StudyRoomSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

export const StudyRoomScene: React.FC<StudyRoomSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';

  const redTapped = progress.l6BookColorsTapped.includes('red');
  const yellowTapped = progress.l6BookColorsTapped.includes('yellow');
  const greenTapped = progress.l6BookColorsTapped.includes('green');

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Ruang Belajar dan Perpustakaan Mini Keluarga"
    >
      <defs>
        <linearGradient id="s6-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF5FF" />
          <stop offset="100%" stopColor="#F3E8FF" />
        </linearGradient>
        <linearGradient id="s6-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5D0A9" />
          <stop offset="100%" stopColor="#E4B382" />
        </linearGradient>
        <filter id="s6-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#581C87" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Cozy Lilac Reading Wall */}
      <rect x="0" y="0" width="1200" height="430" fill="url(#s6-wall)" />
      <rect x="0" y="416" width="1200" height="18" fill="#E9D5FF" stroke="#D8B4FE" strokeWidth="2" />
      <rect x="0" y="434" width="1200" height="241" fill="url(#s6-floor)" />

      {/* Warm Reading Rug */}
      <ellipse cx="600" cy="560" rx="400" ry="76" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="5" />
      <ellipse cx="600" cy="560" rx="350" ry="58" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="3" strokeDasharray="10 8" />

      {/* BOOKMARK CLUE ON RUG (Clue 1 for Razetta!) */}
      <g
        transform="translate(515, 534)"
        className="interactive-prop"
        onClick={(e) => onAction('bookmark', e)}
        role="button"
        aria-label="Pembatas buku bergambar kue"
      >
        <rect x="-18" y="-18" width="122" height="72" fill="transparent" />
        <g transform="rotate(-12 42 18)" filter="url(#s6-shadow)">
          <path d="M4 6 L84 6 L72 20 L84 34 L4 34 Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
          <text x="38" y="25" textAnchor="middle" fontSize="14">🍰</text>
        </g>
        {!progress.l6CheckedBookmark && isRazetta && (
          <g className="animate-clue-pulse">
            <circle cx="44" cy="20" r="38" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="7 5" />
            <text x="44" y="-22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">
              🔍 Pembatas Buku!
            </text>
          </g>
        )}
        {progress.l6CheckedBookmark && (
          <g transform="translate(82, 4)">
            <circle cx="0" cy="0" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="800">✓</text>
          </g>
        )}
      </g>

      {/* SOFT BEANBAG CHAIR & COLOR CODE NOTE BEHIND IT (Left Side) */}
      <g transform="translate(95, 318)" filter="url(#s6-shadow)">
        {/* Beanbag Cushion (Talks in Razeline POV!) */}
        <g
          className="interactive-prop"
          onClick={(e) => onAction('beanbag', e)}
          role="button"
          aria-label="Beanbag empuk ungu"
        >
          <path
            d="M36 168 C8 168 4 110 26 68 C46 28 96 18 148 34 C194 48 214 96 206 146 C200 174 166 184 114 184 C74 184 52 178 36 168 Z"
            fill="#C084FC"
            stroke="#7E22CE"
            strokeWidth="4"
          />
          <path d="M58 62 Q108 82 158 64" fill="none" stroke="#A855F7" strokeWidth="4" strokeLinecap="round" />
          {isRazeline && !progress.l6PeekedBeanbag && (
            <g className="animate-clue-pulse">
              <rect x="18" y="112" width="176" height="36" rx="18" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
              <text x="106" y="135" textAnchor="middle" fontSize="13" fontWeight="800" fill="#BE185D">
                👣 Intip Balik Beanbag!
              </text>
            </g>
          )}
        </g>

        {/* Secret Color Code Sticky Note (Appears once Razeline peeks behind beanbag!) */}
        {progress.l6PeekedBeanbag && (
          <g transform="translate(178, 126)" filter="url(#s6-shadow)">
            <rect x="0" y="0" width="118" height="62" rx="10" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3" />
            <text x="59" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#854D0E">
              KODE RAK BUKU:
            </text>
            <circle cx="28" cy="42" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <text x="44" y="46" fontSize="12" fontWeight="800" fill="#78350F">→</text>
            <circle cx="60" cy="42" r="10" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <text x="76" y="46" fontSize="12" fontWeight="800" fill="#78350F">→</text>
            <circle cx="92" cy="42" r="10" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          </g>
        )}
      </g>

      {/* TALL WOODEN BOOKSHELF WITH 3 COLOR-CODE BOOKS & SECRET RECIPE COMPARTMENT (Center) */}
      <g transform="translate(415, 76)" filter="url(#s6-shadow)">
        <rect x="0" y="0" width="370" height="388" rx="18" fill="#B45309" stroke="#78350F" strokeWidth="4" />
        {/* Top Shelf */}
        <rect x="18" y="20" width="334" height="106" rx="8" fill="#FEF3C7" />
        {/* Middle Shelf (Color-Code Books!) */}
        <rect x="18" y="142" width="334" height="106" rx="8" fill="#FEF3C7" />
        {/* Bottom Shelf (Secret Recipe Book Nook!) */}
        <rect x="18" y="264" width="334" height="104" rx="8" fill="#FEF3C7" />

        {/* Decorative Top Shelf Books & Globe */}
        <rect x="34" y="46" width="26" height="80" rx="4" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2.5" />
        <rect x="64" y="54" width="24" height="72" rx="4" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
        <rect x="92" y="42" width="28" height="84" rx="4" fill="#34D399" stroke="#047857" strokeWidth="2.5" />
        {/* Globe (Talks in Razeline POV!) */}
        <g
          transform="translate(238, 30)"
          className="interactive-prop"
          onClick={(e) => onAction('globe', e)}
          role="button"
          aria-label="Bola dunia di rak"
        >
          <circle cx="38" cy="42" r="32" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
          <path d="M22 32 Q36 22 48 34 Q42 50 28 48 Z" fill="#4ADE80" />
          <path d="M48 48 Q58 44 62 56 Q52 62 46 56 Z" fill="#4ADE80" />
          <path d="M20 78 L56 78 M38 74 L38 92 M22 92 L54 92" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="72" cy="14" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="72" y="18" textAnchor="middle" fontSize="12">💬</text>
            </g>
          )}
        </g>

        {/* MIDDLE SHELF: 3 INTERACTIVE COLOR-CODE BOOKS (Merah -> Kuning -> Hijau) */}
        {/* Book 1: RED */}
        <g
          transform="translate(56, 158)"
          className="interactive-prop"
          onClick={(e) => onAction('book_red', e)}
          role="button"
          aria-label="Buku Merah"
        >
          <rect
            x="0"
            y="0"
            width="58"
            height="90"
            rx="7"
            fill="#EF4444"
            stroke={redTapped ? '#FDE047' : '#991B1B'}
            strokeWidth={redTapped ? '5' : '3'}
          />
          <rect x="10" y="16" width="38" height="16" rx="4" fill="#FEE2E2" />
          <text x="29" y="74" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">MERAH</text>
          {progress.l6PeekedBeanbag && !progress.l6SecretOpen && !redTapped && isRazetta && (
            <circle cx="29" cy="-10" r="8" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" className="animate-clue-pulse" />
          )}
        </g>

        {/* Book 2: GREEN (Placed in middle intentionally so kids read colors!) */}
        <g
          transform="translate(156, 158)"
          className="interactive-prop"
          onClick={(e) => onAction('book_green', e)}
          role="button"
          aria-label="Buku Hijau"
        >
          <rect
            x="0"
            y="0"
            width="58"
            height="90"
            rx="7"
            fill="#22C55E"
            stroke={greenTapped ? '#FDE047' : '#15803D'}
            strokeWidth={greenTapped ? '5' : '3'}
          />
          <rect x="10" y="16" width="38" height="16" rx="4" fill="#DCFCE7" />
          <text x="29" y="74" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">HIJAU</text>
        </g>

        {/* Book 3: YELLOW */}
        <g
          transform="translate(256, 158)"
          className="interactive-prop"
          onClick={(e) => onAction('book_yellow', e)}
          role="button"
          aria-label="Buku Kuning"
        >
          <rect
            x="0"
            y="0"
            width="58"
            height="90"
            rx="7"
            fill="#FACC15"
            stroke={yellowTapped ? '#F97316' : '#A16207'}
            strokeWidth={yellowTapped ? '5' : '3'}
          />
          <rect x="10" y="16" width="38" height="16" rx="4" fill="#FEF9C3" />
          <text x="29" y="74" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350F">KUNING</text>
        </g>

        {/* BOTTOM SHELF: SECRET CABINET DOOR OR OPENED RECIPE BOOK! */}
        {!progress.l6SecretOpen ? (
          <g
            transform="translate(95, 276)"
            className="interactive-prop"
            onClick={(e) => onAction('secret_door', e)}
            role="button"
            aria-label="Kotak rak buku rahasia"
          >
            <rect x="0" y="0" width="180" height="82" rx="10" fill="#E9D5FF" stroke="#7E22CE" strokeWidth="3" />
            <text x="90" y="38" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6B21A8">
              🔒 Laci Resep Rahasia
            </text>
            <text x="90" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7E22CE">
              Tekan 3 buku sesuai kode!
            </text>
          </g>
        ) : (
          <g
            transform="translate(120, 272)"
            className="interactive-prop"
            onClick={(e) => onAction('recipe_book', e)}
            role="button"
            aria-label="Buku Resep Rahasia Keluarga"
          >
            <rect x="-24" y="-12" width="178" height="106" fill="transparent" />
            <rect x="-8" y="-4" width="146" height="94" rx="16" fill="#FDE047" opacity="0.38" className="animate-clue-pulse" />
            <rect x="20" y="8" width="90" height="72" rx="10" fill="#A855F7" stroke="#581C87" strokeWidth="3.5" />
            <rect x="28" y="8" width="12" height="72" fill="#7E22CE" />
            <rect x="48" y="20" width="50" height="26" rx="5" fill="#FEF08A" />
            <text x="73" y="38" textAnchor="middle" fontSize="15">🍰</text>
            <text x="73" y="64" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">RESEP KUE</text>
            <text x="65" y="-6" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6B21A8">
              📖 Ambil Buku Resep!
            </text>
          </g>
        )}
      </g>

      {/* KIDS DRAWING EASEL (Right Side — talks in Razeline POV!) */}
      <g
        transform="translate(885, 250)"
        filter="url(#s6-shadow)"
        className="interactive-prop"
        onClick={(e) => onAction('easel', e)}
        role="button"
        aria-label="Papan lukis anak"
      >
        <line x1="78" y1="16" x2="26" y2="256" stroke="#B45309" strokeWidth="10" strokeLinecap="round" />
        <line x1="118" y1="16" x2="170" y2="256" stroke="#B45309" strokeWidth="10" strokeLinecap="round" />
        <rect x="24" y="34" width="148" height="132" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="5" />
        {/* Cute kid's crayon drawing of a cake! */}
        <rect x="64" y="102" width="68" height="40" rx="6" fill="#FDE68A" stroke="#CA8A04" strokeWidth="2.5" />
        <path d="M64 114 Q81 124 98 114 Q115 124 132 114" fill="none" stroke="#EC4899" strokeWidth="5" />
        <line x1="98" y1="86" x2="98" y2="102" stroke="#38BDF8" strokeWidth="4" />
        <circle cx="98" cy="80" r="5" fill="#F97316" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="164" cy="36" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="164" y="40" textAnchor="middle" fontSize="13">💬</text>
          </g>
        )}
      </g>
    </svg>
  );
};
