import React from 'react';
import { CharacterPOV, LevelProgress } from '../../types/game';

interface LivingRoomSceneProps {
  pov: CharacterPOV;
  progress: LevelProgress;
  onAction: (action: string, e: React.MouseEvent<SVGElement>) => void;
}

export const LivingRoomScene: React.FC<LivingRoomSceneProps> = ({ pov, progress, onAction }) => {
  const isRazetta = pov === 'razetta';
  const isRazeline = pov === 'razeline';

  return (
    <svg
      viewBox="0 0 1200 675"
      className="w-full h-full object-contain select-none"
      role="img"
      aria-label="Ruang Tamu Keluarga Ayah Ismail"
    >
      <defs>
        <linearGradient id="lr-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7E6" />
          <stop offset="100%" stopColor="#FDECC8" />
        </linearGradient>
        <linearGradient id="lr-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6BE94" />
          <stop offset="100%" stopColor="#D3A272" />
        </linearGradient>
        <linearGradient id="lr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#5C3E2A" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Wall & Wainscoting */}
      <rect x="0" y="0" width="1200" height="440" fill="url(#lr-wall)" />
      {/* Subtle warm wallpaper stripes */}
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={i * 78} y="0" width="24" height="440" fill="#FCE2B4" opacity="0.28" />
      ))}
      <rect x="0" y="422" width="1200" height="22" fill="#F3D6B3" stroke="#D7B287" strokeWidth="2" />

      {/* Warm Wooden Floor */}
      <rect x="0" y="444" width="1200" height="231" fill="url(#lr-floor)" />
      <line x1="0" y1="500" x2="1200" y2="500" stroke="#C59060" strokeWidth="1.5" opacity="0.45" />
      <line x1="0" y1="560" x2="1200" y2="560" stroke="#C59060" strokeWidth="1.5" opacity="0.45" />
      <line x1="0" y1="620" x2="1200" y2="620" stroke="#C59060" strokeWidth="1.5" opacity="0.45" />

      {/* Sunlit Window (Left-Top) */}
      <g transform="translate(88, 66)">
        <rect x="0" y="0" width="190" height="205" rx="14" fill="url(#lr-sky)" stroke="#9C6B46" strokeWidth="8" />
        {/* Clouds & Tropical Leaf outside */}
        <circle cx="52" cy="58" r="20" fill="#FFFFFF" opacity="0.88" />
        <circle cx="74" cy="54" r="24" fill="#FFFFFF" opacity="0.88" />
        <circle cx="96" cy="60" r="18" fill="#FFFFFF" opacity="0.88" />
        <path d="M130 200 Q145 140 185 125 Q165 160 155 200 Z" fill="#4ADE80" opacity="0.7" />
        <path d="M148 200 Q168 158 188 156 Q178 182 170 200 Z" fill="#22C55E" opacity="0.7" />
        {/* Window panes */}
        <line x1="95" y1="0" x2="95" y2="205" stroke="#9C6B46" strokeWidth="6" />
        <line x1="0" y1="102" x2="190" y2="102" stroke="#9C6B46" strokeWidth="6" />
        {/* Soft pastel curtains */}
        <path d="M-12 -8 L42 -8 C34 80 28 140 8 214 L-16 214 Z" fill="#93C5FD" stroke="#60A5FA" strokeWidth="2.5" />
        <path d="M202 -8 L148 -8 C156 80 162 140 182 214 L206 214 Z" fill="#93C5FD" stroke="#60A5FA" strokeWidth="2.5" />
        <rect x="-24" y="-14" width="238" height="12" rx="6" fill="#7C4F30" />
      </g>

      {/* Wall Clock (Interactive — talks in Razeline POV!) */}
      <g
        transform="translate(465, 118)"
        className="interactive-prop"
        onClick={(e) => onAction('clock', e)}
        role="button"
        aria-label="Jam dinding ruang tamu"
      >
        <circle cx="0" cy="0" r="44" fill="#FFFBEB" stroke="#D97706" strokeWidth="7" filter="url(#soft-shadow)" />
        <circle cx="0" cy="0" r="34" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="2" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-28"
            x2="0"
            y2="-24"
            stroke="#92400E"
            strokeWidth={deg % 90 === 0 ? '3' : '1.5'}
            transform={`rotate(${deg})`}
          />
        ))}
        <line x1="0" y1="0" x2="0" y2="-19" stroke="#3B2A20" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="0" y1="0" x2="14" y2="8" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="4" fill="#D97706" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="34" cy="-32" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="34" y="-28" textAnchor="middle" fontSize="12">💬</text>
          </g>
        )}
      </g>

      {/* Family Photo Frame on Wall */}
      <g
        transform="translate(600, 88)"
        className="interactive-prop"
        onClick={(e) => onAction('photo', e)}
        role="button"
        aria-label="Foto keluarga"
      >
        <rect x="0" y="0" width="150" height="110" rx="10" fill="#B45309" filter="url(#soft-shadow)" />
        <rect x="10" y="10" width="130" height="90" rx="5" fill="#FEF3C7" />
        {/* Mini stylized family silhouettes */}
        <circle cx="44" cy="48" r="14" fill="#0D9488" />
        <circle cx="44" cy="44" r="9" fill="#F5C8A0" />
        <circle cx="76" cy="52" r="13" fill="#6EE7B7" />
        <circle cx="76" cy="48" r="8.5" fill="#FAD4B4" />
        <circle cx="105" cy="60" r="10.5" fill="#F97316" />
        <circle cx="105" cy="58" r="6.5" fill="#FBD3B1" />
        <circle cx="122" cy="66" r="8" fill="#FB7185" />
        <circle cx="122" cy="64" r="5.5" fill="#FBD3B1" />
        <text x="75" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
          Keluarga Ayah Ismail
        </text>
      </g>

      {/* Cozy Pastel Woven Rug */}
      <g transform="translate(175, 488)">
        <ellipse cx="420" cy="78" rx="390" ry="86" fill="#FCE7F3" stroke="#F9A8D4" strokeWidth="5" />
        <ellipse cx="420" cy="78" rx="345" ry="68" fill="#FFF1F2" stroke="#FBCFE8" strokeWidth="3" strokeDasharray="12 8" />
      </g>

      {/* Potted Monstera Plant (Left corner — talks in Razeline POV!) */}
      <g
        transform="translate(55, 315)"
        className="interactive-prop"
        onClick={(e) => onAction('plant', e)}
        role="button"
        aria-label="Tanaman hias pot"
      >
        <path d="M55 125 Q18 65 44 25 Q76 55 68 125 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
        <path d="M68 125 Q95 55 128 38 Q125 85 82 125 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
        <path d="M62 125 Q45 45 78 12 Q100 50 75 125 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
        {/* Terracotta Pot */}
        <path d="M36 122 L98 122 L88 188 L46 188 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
        <rect x="30" y="114" width="74" height="16" rx="6" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
        {isRazeline && (
          <g className="animate-clue-pulse">
            <circle cx="110" cy="40" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
            <text x="110" y="44" textAnchor="middle" fontSize="12">💬</text>
          </g>
        )}
      </g>

      {/* COZY PASTEL SOFA */}
      <g transform="translate(215, 255)" filter="url(#soft-shadow)">
        {/* Dark shadow under sofa (Peekable zone!) */}
        <rect x="24" y="196" width="445" height="36" rx="14" fill="#3B2A20" opacity="0.48" />
        {/* Wooden Sofa Legs */}
        <rect x="34" y="190" width="18" height="36" rx="6" fill="#854D27" />
        <rect x="440" y="190" width="18" height="36" rx="6" fill="#854D27" />

        {/* Sofa Backrest */}
        <rect x="20" y="18" width="452" height="122" rx="28" fill="#86EFAC" stroke="#15803D" strokeWidth="3.5" />
        {/* Backrest stitching */}
        <line x1="170" y1="32" x2="170" y2="128" stroke="#16A34A" strokeWidth="2.5" opacity="0.45" />
        <line x1="322" y1="32" x2="322" y2="128" stroke="#16A34A" strokeWidth="2.5" opacity="0.45" />

        {/* Sofa Base & Seat */}
        <rect x="18" y="116" width="456" height="84" rx="22" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />
        <rect x="44" y="110" width="404" height="44" rx="16" fill="#A7F3D0" stroke="#15803D" strokeWidth="3" />

        {/* Sofa Armrests */}
        <rect x="0" y="74" width="52" height="126" rx="22" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />
        <rect x="440" y="74" width="52" height="126" rx="22" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />

        {/* Cushion 1 (Interactive Yellow Batik Diamond Cushion!) */}
        <g
          transform="translate(70, 56)"
          className="interactive-prop"
          onClick={(e) => onAction('cushion', e)}
          role="button"
          aria-label="Bantal sofa kuning"
        >
          <rect x="0" y="0" width="76" height="70" rx="16" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" transform="rotate(-6 38 35)" />
          <path d="M38 14 L54 35 L38 56 L22 35 Z" fill="#F97316" opacity="0.55" transform="rotate(-6 38 35)" />
          <circle cx="38" cy="35" r="5" fill="#FFFBEB" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="68" cy="4" r="12" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="68" y="8" textAnchor="middle" fontSize="13">💬</text>
            </g>
          )}
        </g>

        {/* Cushion 2 (Coral pastel cushion) */}
        <g
          transform="translate(345, 58)"
          className="interactive-prop"
          onClick={(e) => onAction('cushion2', e)}
          role="button"
          aria-label="Bantal sofa pink"
        >
          <rect x="0" y="0" width="74" height="68" rx="16" fill="#FDA4AF" stroke="#E11D48" strokeWidth="3" transform="rotate(7 37 34)" />
          <circle cx="37" cy="34" r="10" fill="#FFF1F2" opacity="0.7" />
        </g>

        {/* UNDER-SOFA PEEK ZONE (Interactive! Best in POV Razeline!) */}
        <g
          className="interactive-prop"
          onClick={(e) => onAction('under_sofa', e)}
          role="button"
          aria-label="Intip kolong sofa"
        >
          {/* Invisible large hit area for easy touch */}
          <rect x="70" y="182" width="350" height="58" fill="transparent" />
          {!progress.l1PeekedSofa ? (
            <>
              {/* Tiny corner of martabak receipt peeking out */}
              <polygon
                points="225,204 252,202 258,220 218,222"
                fill="#FFFFFF"
                stroke="#94A3B8"
                strokeWidth="2"
              />
              {isRazeline && (
                <g className="animate-clue-pulse">
                  <rect x="160" y="196" width="174" height="36" rx="18" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
                  <text x="247" y="219" textAnchor="middle" fontSize="14" fontWeight="800" fill="#BE185D">
                    👣 Intip Kolong Sofa!
                  </text>
                </g>
              )}
              {isRazetta && progress.l1FoundCrumbs && (
                <g className="animate-clue-pulse">
                  <circle cx="240" cy="212" r="18" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="5 4" />
                </g>
              )}
            </>
          ) : null}
        </g>
      </g>

      {/* MARTABAK RECEIPT (Appears on rug once Razeline peeks under sofa!) */}
      {progress.l1PeekedSofa && (
        <g
          transform="translate(425, 495)"
          className="interactive-prop"
          onClick={(e) => onAction('receipt', e)}
          role="button"
          aria-label="Struk Martabak"
        >
          <rect x="-12" y="-12" width="96" height="82" fill="transparent" />
          <g transform="rotate(-8 34 28)" filter="url(#soft-shadow)">
            <path
              d="M6 4 L64 4 L64 56 L55 50 L46 56 L36 50 L26 56 L16 50 L6 56 Z"
              fill="#FFFFFF"
              stroke={progress.l1ReadReceipt ? '#16A34A' : '#F59E0B'}
              strokeWidth="3"
            />
            <line x1="16" y1="16" x2="54" y2="16" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
            <line x1="16" y1="26" x2="48" y2="26" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="16" y1="35" x2="52" y2="35" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="16" y1="43" x2="40" y2="43" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {!progress.l1ReadReceipt && isRazetta && (
            <g className="animate-clue-pulse">
              <circle cx="36" cy="28" r="38" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="7 5" />
              <text x="36" y="-14" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">
                🔍 Baca Struk!
              </text>
            </g>
          )}
          {progress.l1ReadReceipt && (
            <circle cx="62" cy="6" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
          )}
          {progress.l1ReadReceipt && (
            <text x="62" y="10" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="800">✓</text>
          )}
        </g>
      )}

      {/* COFFEE TABLE WITH SNACK JAR & BISCUIT CRUMBS */}
      <g transform="translate(510, 488)" filter="url(#soft-shadow)">
        {/* Table Legs */}
        <rect x="28" y="68" width="16" height="62" rx="6" fill="#92400E" />
        <rect x="256" y="68" width="16" height="62" rx="6" fill="#92400E" />
        {/* Table Top */}
        <rect x="0" y="28" width="300" height="48" rx="18" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
        <rect x="10" y="34" width="280" height="24" rx="12" fill="#F59E0B" opacity="0.45" />

        {/* Snack Jar / Toples Biskuit (Talks in Razeline POV!) */}
        <g
          transform="translate(36, -34)"
          className="interactive-prop"
          onClick={(e) => onAction('snack_box', e)}
          role="button"
          aria-label="Toples biskuit"
        >
          <rect x="6" y="14" width="58" height="58" rx="14" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3" />
          {/* Cookies inside */}
          <circle cx="24" cy="48" r="9" fill="#D97706" />
          <circle cx="44" cy="52" r="9" fill="#B45309" />
          <circle cx="35" cy="36" r="9" fill="#D97706" />
          {/* Red lid */}
          <rect x="2" y="4" width="66" height="14" rx="6" fill="#FB7185" stroke="#BE123C" strokeWidth="2.5" />
          <circle cx="35" cy="2" r="6" fill="#F43F5E" />
          {isRazeline && (
            <g className="animate-clue-pulse">
              <circle cx="68" cy="8" r="11" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="68" y="12" textAnchor="middle" fontSize="12">💬</text>
            </g>
          )}
        </g>

        {/* Warm Tea Cup */}
        <g transform="translate(218, 2)">
          <ellipse cx="22" cy="32" rx="22" ry="7" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <path d="M6 10 L38 10 L34 30 C34 34 10 34 10 30 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M37 14 C46 14 46 25 36 25" fill="none" stroke="#0284C7" strokeWidth="2.5" />
        </g>

        {/* BISCUIT CRUMBS CLUE (Interactive! Shimmers in Razetta POV) */}
        <g
          transform="translate(115, 22)"
          className="interactive-prop"
          onClick={(e) => onAction('crumbs', e)}
          role="button"
          aria-label="Remah biskuit di meja"
        >
          {/* Large invisible hit target */}
          <rect x="-15" y="-18" width="110" height="62" fill="transparent" />
          {/* Crumb dots */}
          <circle cx="12" cy="22" r="5" fill="#78350F" />
          <circle cx="24" cy="14" r="3.5" fill="#92400E" />
          <circle cx="34" cy="26" r="4.8" fill="#78350F" />
          <circle cx="48" cy="18" r="4" fill="#B45309" />
          <circle cx="58" cy="28" r="3.2" fill="#78350F" />
          <circle cx="70" cy="20" r="4.5" fill="#92400E" />
          <polygon points="28,18 38,14 35,23" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />

          {!progress.l1FoundCrumbs && isRazetta && (
            <g className="animate-clue-pulse">
              <circle cx="40" cy="20" r="34" fill="none" stroke="#FDE047" strokeWidth="3.5" strokeDasharray="7 5" />
              <path d="M74 -4 L76 2 L82 4 L76 6 L74 12 L72 6 L66 4 L72 2 Z" fill="#FDE047" />
            </g>
          )}
          {progress.l1FoundCrumbs && (
            <g transform="translate(76, 2)">
              <circle cx="0" cy="0" r="11" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="800">✓</text>
            </g>
          )}
        </g>
      </g>

      {/* Playful dashed footprint hint trail in Razeline POV from crumbs to sofa */}
      {isRazeline && progress.l1FoundCrumbs && !progress.l1PeekedSofa && (
        <path
          d="M615 510 Q525 530 470 475"
          fill="none"
          stroke="#EC4899"
          strokeWidth="4"
          strokeDasharray="10 10"
          strokeLinecap="round"
          opacity="0.75"
        />
      )}

      {/* TV STAND, TV & MARTABAK BOX (Right Side) */}
      <g transform="translate(835, 250)" filter="url(#soft-shadow)">
        {/* Modern Pastel TV */}
        <rect x="44" y="0" width="236" height="148" rx="18" fill="#334155" stroke="#1E293B" strokeWidth="4" />
        <rect x="58" y="14" width="208" height="116" rx="10" fill="#BAE6FD" />
        {/* Cheerful cartoon hills on TV screen */}
        <path d="M58 130 Q120 75 180 112 Q220 90 266 122 L266 130 Z" fill="#4ADE80" />
        <circle cx="222" cy="44" r="16" fill="#FDE047" />
        {/* TV stand neck */}
        <rect x="144" y="148" width="36" height="24" fill="#475569" />
        <rect x="112" y="168" width="100" height="10" rx="5" fill="#334155" />

        {/* Wooden TV Cabinet */}
        <rect x="14" y="176" width="298" height="122" rx="16" fill="#C2783C" stroke="#7C3F19" strokeWidth="3.5" />
        {/* Cabinet drawers */}
        <rect x="32" y="196" width="122" height="82" rx="10" fill="#E3A368" stroke="#7C3F19" strokeWidth="2.5" />
        <rect x="172" y="196" width="122" height="82" rx="10" fill="#E3A368" stroke="#7C3F19" strokeWidth="2.5" />
        <circle cx="93" cy="237" r="6" fill="#7C3F19" />
        <circle cx="233" cy="237" r="6" fill="#7C3F19" />
        {/* Legs */}
        <rect x="36" y="298" width="18" height="24" rx="5" fill="#7C3F19" />
        <rect x="272" y="298" width="18" height="24" rx="5" fill="#7C3F19" />

        {/* MOTORBIKE KEY (Revealed when Martabak Box is lifted!) */}
        {progress.l1BoxLifted && (
          <g
            transform="translate(222, 162)"
            className="interactive-prop"
            onClick={(e) => onAction('motorbike_key', e)}
            role="button"
            aria-label="Kunci Motor Ayah"
          >
            <rect x="-32" y="-32" width="110" height="72" fill="transparent" />
            {/* Glowing golden halo */}
            <circle cx="24" cy="4" r="34" fill="#FDE047" opacity="0.4" className="animate-clue-pulse" />
            {/* Motorbike key with blue keychain tag */}
            <g transform="rotate(-14 20 5)">
              <rect x="-12" y="-9" width="22" height="18" rx="6" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
              <circle cx="-4" cy="0" r="3" fill="#E0F2FE" />
              <rect x="10" y="-3.5" width="38" height="7" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
              <rect x="28" y="3.5" width="6" height="9" rx="1.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
              <rect x="38" y="3.5" width="6" height="7" rx="1.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
            </g>
            <text x="24" y="-32" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
              🔑 Ambil Kunci!
            </text>
          </g>
        )}

        {/* KOTAK MARTABAK MANIS (Lifts gently and sets down on the left side of the TV cabinet!) */}
        <g transform="translate(184, 132)">
          <g
            className={progress.l1BoxLifted ? 'martabak-box-lifted pointer-events-none' : 'interactive-prop'}
            onClick={(e) => !progress.l1BoxLifted && onAction('martabak_box', e)}
            role="button"
            aria-label="Kotak Martabak Manis"
          >
            {/* Box bottom */}
            <rect x="0" y="14" width="118" height="32" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
            {/* Box top lid */}
            <rect x="-4" y="0" width="126" height="20" rx="6" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
            <rect x="22" y="21" width="74" height="18" rx="4" fill="#FDE68A" />
            <text x="59" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9A3412">
              MARTABAK
            </text>
            {/* Highlight ring when ready to lift */}
            {progress.l1ReadReceipt && !progress.l1BoxLifted && (
              <g className="animate-clue-pulse">
                <rect x="-12" y="-10" width="142" height="66" rx="14" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
                <text x="59" y="-18" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
                  ✨ Angkat Kotak!
                </text>
              </g>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
