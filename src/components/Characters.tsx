import React from 'react';
import { LevelId, SpeakerId } from '../types/game';

interface AvatarProps {
  className?: string;
  wearingGlasses?: boolean;
}

/**
 * Razetta (6 tahun): Kakak yang cerdas & teliti.
 * Jilbab oranye dengan list kuning & bunga kuning, baju garis-garis biru.
 */
export const RazettaAvatar: React.FC<AvatarProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 100 100" className={className} aria-label="Razetta">
    {/* Soft circular backdrop */}
    <circle cx="50" cy="50" r="47" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
    {/* Blue striped shirt */}
    <clipPath id="razetta-shirt-clip">
      <path d="M22 94 C22 72 34 65 50 65 C66 65 78 72 78 94 Z" />
    </clipPath>
    <g clipPath="url(#razetta-shirt-clip)">
      <rect x="20" y="64" width="60" height="32" fill="#EFF6FF" />
      <rect x="20" y="68" width="60" height="4.5" fill="#3B82F6" />
      <rect x="20" y="76" width="60" height="4.5" fill="#3B82F6" />
      <rect x="20" y="84" width="60" height="4.5" fill="#3B82F6" />
      <rect x="20" y="92" width="60" height="4.5" fill="#3B82F6" />
    </g>
    <path d="M22 94 C22 72 34 65 50 65 C66 65 78 72 78 94" fill="none" stroke="#1E3A8A" strokeWidth="2.2" />

    {/* Orange headscarf (hijab) outer drape */}
    <path
      d="M21 54 C21 26 33 14 50 14 C67 14 79 26 79 54 C79 68 72 77 64 81 C57 84 43 84 36 81 C28 77 21 68 21 54 Z"
      fill="#F97316"
      stroke="#C2410C"
      strokeWidth="2.2"
    />
    {/* Yellow trim along bottom edge of hijab */}
    <path
      d="M25 65 C31 76 41 81 50 81 C59 81 69 76 75 65"
      fill="none"
      stroke="#FACC15"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    {/* Yellow inner face trim */}
    <ellipse cx="50" cy="46" rx="20" ry="21" fill="#FACC15" />
    {/* Warm skin face */}
    <ellipse cx="50" cy="47" rx="17.5" ry="18.5" fill="#FBD3B1" />
    {/* Expressive happy eyes */}
    <circle cx="43.5" cy="46" r="2.6" fill="#3B2A20" />
    <circle cx="44.3" cy="45.1" r="0.9" fill="#FFFFFF" />
    <circle cx="56.5" cy="46" r="2.6" fill="#3B2A20" />
    <circle cx="57.3" cy="45.1" r="0.9" fill="#FFFFFF" />
    {/* Cute eyebrows */}
    <path d="M40 40.5 Q43.5 38.5 47 40.5" fill="none" stroke="#7C4A2D" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M53 40.5 Q56.5 38.5 60 40.5" fill="none" stroke="#7C4A2D" strokeWidth="1.6" strokeLinecap="round" />
    {/* Rosy cheeks */}
    <ellipse cx="38.5" cy="51.5" rx="3.5" ry="2" fill="#FDA4AF" opacity="0.7" />
    <ellipse cx="61.5" cy="51.5" rx="3.5" ry="2" fill="#FDA4AF" opacity="0.7" />
    {/* Warm observant smile */}
    <path d="M44.5 54 Q50 59.5 55.5 54" fill="none" stroke="#88391E" strokeWidth="2.2" strokeLinecap="round" />

    {/* Signature Yellow Flower on Orange Hijab */}
    <g transform="translate(70, 31)">
      <circle cx="0" cy="-5.2" r="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
      <circle cx="5" cy="-1.6" r="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
      <circle cx="3.1" cy="4.2" r="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
      <circle cx="-3.1" cy="4.2" r="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
      <circle cx="-5" cy="-1.6" r="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
      <circle cx="0" cy="0" r="3.4" fill="#F97316" />
    </g>

    {/* Tiny magnifying glass icon accent */}
    <g transform="translate(76, 74) rotate(-25)">
      <circle cx="0" cy="0" r="7.5" fill="#E0F2FE" stroke="#B45309" strokeWidth="2.5" />
      <path d="M-3 -3 A4 4 0 0 1 2 -3" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <line x1="0" y1="8" x2="0" y2="16" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
    </g>
  </svg>
);

/**
 * Razeline: Adik yang energik, imajinatif & ceria!
 */
export const RazelineAvatar: React.FC<AvatarProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 100 100" className={className} aria-label="Razeline">
    <circle cx="50" cy="50" r="47" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
    {/* Cute twin pigtails */}
    <circle cx="22" cy="41" r="10.5" fill="#3B2314" />
    <circle cx="78" cy="41" r="10.5" fill="#3B2314" />
    {/* Pastel bows on pigtails */}
    <circle cx="29" cy="36" r="4.5" fill="#F472B6" stroke="#BE185D" strokeWidth="1.2" />
    <circle cx="71" cy="36" r="4.5" fill="#F472B6" stroke="#BE185D" strokeWidth="1.2" />

    {/* Playful coral/pink dress with star */}
    <path d="M25 94 C25 74 36 68 50 68 C64 68 75 74 75 94 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.2" />
    <path d="M40 68 Q50 76 60 68" fill="#FFF1F2" />
    <circle cx="50" cy="82" r="4" fill="#FDE047" />

    {/* Hair cap & bangs */}
    <circle cx="50" cy="45" r="21" fill="#3B2314" />
    {/* Face */}
    <ellipse cx="50" cy="49" rx="18" ry="17.5" fill="#FBD3B1" />
    {/* Playful bangs */}
    <path d="M31 44 C34 31 44 29 50 32 C56 29 66 31 69 44 C64 38 56 38 50 40 C44 38 36 38 31 44 Z" fill="#3B2314" />

    {/* Big cheerful sparkling eyes */}
    <circle cx="43" cy="48.5" r="3" fill="#3B2A20" />
    <circle cx="44" cy="47.3" r="1.1" fill="#FFFFFF" />
    <circle cx="57" cy="48.5" r="3" fill="#3B2A20" />
    <circle cx="58" cy="47.3" r="1.1" fill="#FFFFFF" />
    {/* Rosy cheeks */}
    <ellipse cx="37.5" cy="53.5" rx="3.8" ry="2.2" fill="#FDA4AF" opacity="0.8" />
    <ellipse cx="62.5" cy="53.5" rx="3.8" ry="2.2" fill="#FDA4AF" opacity="0.8" />
    {/* Big joyful open smile */}
    <path d="M44 55 Q50 62 56 55 Z" fill="#E11D48" stroke="#881337" strokeWidth="1.5" strokeLinejoin="round" />

    {/* Sparkle star accent */}
    <path
      d="M80 68 L82.2 73.2 L87.8 73.8 L83.5 77.5 L84.8 83 L80 80 L75.2 83 L76.5 77.5 L72.2 73.8 L77.8 73.2 Z"
      fill="#FACC15"
      stroke="#CA8A04"
      strokeWidth="1.2"
    />
  </svg>
);

/**
 * Ayah Ismail: Ayah yang ceria, ramah, sedikit pelupa!
 */
export const AyahIsmailAvatar: React.FC<AvatarProps> = ({
  className = 'w-14 h-14',
  wearingGlasses = true,
}) => (
  <svg viewBox="0 0 100 100" className={className} aria-label="Ayah Ismail">
    <circle cx="50" cy="50" r="47" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
    {/* Teal polo shirt */}
    <path d="M20 94 C20 71 34 64 50 64 C66 64 80 71 80 94 Z" fill="#0D9488" stroke="#115E59" strokeWidth="2.2" />
    <path d="M41 65 L50 76 L59 65" fill="#F0FDFA" stroke="#115E59" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Neck */}
    <rect x="44" y="59" width="12" height="10" rx="4" fill="#F2BE94" />
    {/* Ears */}
    <circle cx="30" cy="48" r="4.5" fill="#F2BE94" />
    <circle cx="70" cy="48" r="4.5" fill="#F2BE94" />
    {/* Hair */}
    <path d="M29 45 C29 24 38 18 50 18 C62 18 71 24 71 45 C68 35 62 30 50 30 C38 30 32 35 29 45 Z" fill="#292524" />
    {/* Face */}
    <rect x="32" y="29" width="36" height="36" rx="16" fill="#F5C8A0" />
    {/* Hair tuft */}
    <path d="M33 36 C37 28 46 27 54 28 C61 29 66 32 67 37 C63 32 54 31 45 32 C39 33 35 34 33 36 Z" fill="#292524" />

    {/* Eyes */}
    {wearingGlasses ? (
      <>
        <circle cx="42.5" cy="45.5" r="2.4" fill="#292524" />
        <circle cx="57.5" cy="45.5" r="2.4" fill="#292524" />
        {/* Friendly round glasses */}
        <circle cx="42.5" cy="45.5" r="6.8" fill="#FFFFFF" fillOpacity="0.3" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="57.5" cy="45.5" r="6.8" fill="#FFFFFF" fillOpacity="0.3" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="49.3" y1="45.5" x2="50.7" y2="45.5" stroke="#1E293B" strokeWidth="2.2" />
      </>
    ) : (
      <>
        {/* Cute squinting eyes when glasses are missing */}
        <path d="M38.5 46 Q42.5 43.5 46.5 46" fill="none" stroke="#292524" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M53.5 46 Q57.5 43.5 61.5 46" fill="none" stroke="#292524" strokeWidth="2.3" strokeLinecap="round" />
      </>
    )}

    {/* Gentle mustache / warm smile */}
    <path d="M43 56 Q50 61.5 57 56" fill="none" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
    <ellipse cx="37.5" cy="52" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.6" />
    <ellipse cx="62.5" cy="52" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.6" />
  </svg>
);

/**
 * Bunda Nia: Ibu yang hangat & penuh kasih sayang.
 */
export const BundaNiaAvatar: React.FC<AvatarProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 100 100" className={className} aria-label="Bunda Nia">
    <circle cx="50" cy="50" r="47" fill="#DCFCE7" stroke="#22C55E" strokeWidth="3" />
    {/* Soft cream cardigan */}
    <path d="M21 94 C21 71 35 65 50 65 C65 65 79 71 79 94 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
    {/* Sage pastel hijab */}
    <path
      d="M22 54 C22 25 34 15 50 15 C66 15 78 25 78 54 C78 70 70 79 62 82 C54 85 46 85 38 82 C30 79 22 70 22 54 Z"
      fill="#6EE7B7"
      stroke="#047857"
      strokeWidth="2.2"
    />
    {/* Hijab inner band */}
    <ellipse cx="50" cy="46" rx="19" ry="20" fill="#A7F3D0" />
    {/* Face */}
    <ellipse cx="50" cy="47.5" rx="16.5" ry="17.5" fill="#FAD4B4" />
    {/* Gentle eyes */}
    <circle cx="44" cy="46" r="2.3" fill="#3B2A20" />
    <circle cx="44.7" cy="45.2" r="0.8" fill="#FFFFFF" />
    <circle cx="56" cy="46" r="2.3" fill="#3B2A20" />
    <circle cx="56.7" cy="45.2" r="0.8" fill="#FFFFFF" />
    <path d="M40.5 41 Q44 39 47.5 41" fill="none" stroke="#7C4A2D" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M52.5 41 Q56 39 59.5 41" fill="none" stroke="#7C4A2D" strokeWidth="1.5" strokeLinecap="round" />
    {/* Rosy cheeks & gentle smile */}
    <ellipse cx="39" cy="51.5" rx="3.2" ry="1.8" fill="#FDA4AF" opacity="0.65" />
    <ellipse cx="61" cy="51.5" rx="3.2" ry="1.8" fill="#FDA4AF" opacity="0.65" />
    <path d="M44.5 54.5 Q50 59.5 55.5 54.5" fill="none" stroke="#9A3412" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

export const SpeakerAvatar: React.FC<{
  speaker: SpeakerId;
  className?: string;
  ayahGlasses?: boolean;
  objectEmoji?: string;
}> = ({ speaker, className = 'w-14 h-14', ayahGlasses = true, objectEmoji }) => {
  if (speaker === 'razetta') return <RazettaAvatar className={className} />;
  if (speaker === 'razeline') return <RazelineAvatar className={className} />;
  if (speaker === 'ayah') return <AyahIsmailAvatar className={className} wearingGlasses={ayahGlasses} />;
  if (speaker === 'bunda') return <BundaNiaAvatar className={className} />;
  return (
    <div
      className={`${className} rounded-full bg-fuchsia-100 border-3 border-fuchsia-400 flex items-center justify-center text-2xl shadow-sm shrink-0`}
      aria-hidden="true"
    >
      {objectEmoji || '✨'}
    </div>
  );
};

/**
 * Collectible Storybook Detective Sticker Badges (9 distinct designs)
 */
const STICKER_PALETTES: Record<LevelId, { bg: string; rim: string; inner: string }> = {
  1: { bg: '#FEF3C7', rim: '#F59E0B', inner: '#FFFBEB' },
  2: { bg: '#E0F2FE', rim: '#0284C7', inner: '#F0F9FF' },
  3: { bg: '#DCFCE7', rim: '#16A34A', inner: '#F0FDF4' },
  4: { bg: '#FEF9C3', rim: '#CA8A04', inner: '#FEFCE8' },
  5: { bg: '#FFEDD5', rim: '#EA580C', inner: '#FFF7ED' },
  6: { bg: '#F3E8FF', rim: '#9333EA', inner: '#FAF5FF' },
  7: { bg: '#CFFAFE', rim: '#0891B2', inner: '#ECFEFF' },
  8: { bg: '#FCE7F3', rim: '#DB2777', inner: '#FDF2F8' },
  9: { bg: '#FEF3C7', rim: '#D97706', inner: '#FFFBEB' },
};

export const StickerBadgeSVG: React.FC<{
  levelId: LevelId;
  unlocked: boolean;
  className?: string;
}> = ({ levelId, unlocked, className = 'w-24 h-24' }) => {
  const palette = STICKER_PALETTES[levelId];

  return (
    <svg viewBox="0 0 120 120" className={className} aria-label={`Stiker Level ${levelId}`}>
      {/* Scalloped sticker edge */}
      <circle
        cx="60"
        cy="60"
        r="54"
        fill={unlocked ? '#FFFFFF' : '#F3EDE6'}
        stroke={unlocked ? palette.rim : '#D6CBC0'}
        strokeWidth="3.5"
        strokeDasharray={unlocked ? 'none' : '6 5'}
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        fill={unlocked ? palette.bg : '#EBE3DA'}
        stroke={unlocked ? palette.rim : '#C8BCB0'}
        strokeWidth="2.5"
      />
      <circle cx="60" cy="60" r="39" fill={unlocked ? palette.inner : '#F5F0EB'} />

      {!unlocked ? (
        <g opacity="0.55">
          <text x="60" y="70" textAnchor="middle" fontSize="34" fontWeight="800" fill="#9A8B7A">
            ?
          </text>
        </g>
      ) : levelId === 1 ? (
        /* Level 1: Golden Motorbike Key */
        <g>
          <g transform="translate(56, 56) rotate(-25)">
            <circle cx="-10" cy="0" r="11" fill="none" stroke="#F59E0B" strokeWidth="5" />
            <circle cx="-10" cy="0" r="4" fill="#FDE68A" />
            <rect x="1" y="-2.8" width="24" height="5.6" rx="2.5" fill="#F59E0B" />
            <rect x="13" y="2.8" width="4.5" height="7" rx="1.5" fill="#F59E0B" />
            <rect x="20" y="2.8" width="4.5" height="5.5" rx="1.5" fill="#F59E0B" />
          </g>
          <path d="M84 34 L86 39 L91 41 L86 43 L84 48 L82 43 L77 41 L82 39 Z" fill="#F59E0B" />
          <path d="M35 76 L36.5 79.5 L40 81 L36.5 82.5 L35 86 L33.5 82.5 L30 81 L33.5 79.5 Z" fill="#FB923C" />
        </g>
      ) : levelId === 2 ? (
        /* Level 2: Reading Glasses + Memory Star */
        <g>
          <path
            d="M60 25 L63.5 33 L72 34 L65.5 39.5 L67.2 48 L60 43.8 L52.8 48 L54.5 39.5 L48 34 L56.5 33 Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.5"
          />
          <g transform="translate(60, 68)">
            <circle cx="-15" cy="0" r="11" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3.5" />
            <circle cx="15" cy="0" r="11" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3.5" />
            <path d="M-4 -1 Q0 -5 4 -1" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>
      ) : levelId === 3 ? (
        /* Level 3: Blue Picnic Lunchbox + Droplet */
        <g>
          <rect x="34" y="47" width="52" height="34" rx="9" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="32" y="42" width="56" height="12" rx="6" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2.8" />
          <path d="M49 42 C49 34 71 34 71 42" fill="none" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
          <rect x="55" y="51" width="10" height="7" rx="2.5" fill="#FDE047" stroke="#1D4ED8" strokeWidth="1.8" />
          <path d="M84 28 C84 28 92 37 92 42 A8 8 0 0 1 76 42 C76 37 84 28 84 28 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.8" />
        </g>
      ) : levelId === 4 ? (
        /* Level 4: Straw Gardening Hat + Flower */
        <g>
          <ellipse cx="60" cy="69" rx="34" ry="12" fill="#FDE047" stroke="#A16207" strokeWidth="3" />
          <path d="M38 66 C38 42 82 42 82 66 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
          <path d="M39 61 Q60 68 81 61" fill="none" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          <circle cx="78" cy="54" r="6" fill="#FB7185" />
          <circle cx="78" cy="54" r="2.5" fill="#FEF08A" />
        </g>
      ) : levelId === 5 ? (
        /* Level 5: Mini Bicycle Pump */
        <g>
          <rect x="52" y="44" width="16" height="40" rx="5" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.8" />
          <line x1="60" y1="30" x2="60" y2="44" stroke="#64748B" strokeWidth="4" />
          <rect x="44" y="25" width="32" height="8" rx="4" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="42" y="82" width="36" height="7" rx="3" fill="#334155" />
          <path d="M68 74 Q84 74 84 56" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ) : levelId === 6 ? (
        /* Level 6: Secret Recipe Book */
        <g>
          <rect x="37" y="34" width="46" height="54" rx="8" fill="#A855F7" stroke="#6B21A8" strokeWidth="3" />
          <rect x="42" y="34" width="8" height="54" fill="#7E22CE" />
          <rect x="54" y="44" width="22" height="16" rx="4" fill="#FEF08A" />
          <circle cx="65" cy="52" r="4.5" fill="#EC4899" />
          <line x1="55" y1="68" x2="75" y2="68" stroke="#F3E8FF" strokeWidth="3" strokeLinecap="round" />
          <line x1="55" y1="75" x2="71" y2="75" stroke="#F3E8FF" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : levelId === 7 ? (
        /* Level 7: Blue Wristwatch + Soap Bubbles */
        <g>
          <rect x="52" y="25" width="16" height="70" rx="6" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="17" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3.5" />
          <line x1="60" y1="60" x2="60" y2="50" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="60" y1="60" x2="68" y2="63" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="84" cy="38" r="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="35" cy="44" r="4.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        </g>
      ) : levelId === 8 ? (
        /* Level 8: Race Car Remote Controller */
        <g>
          <line x1="60" y1="24" x2="60" y2="42" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="60" cy="24" r="4.5" fill="#F43F5E" />
          <rect x="34" y="42" width="52" height="42" rx="12" fill="#EC4899" stroke="#9D174D" strokeWidth="3" />
          <circle cx="48" cy="63" r="8" fill="#FDE047" stroke="#9D174D" strokeWidth="2" />
          <circle cx="72" cy="57" r="4.5" fill="#38BDF8" />
          <circle cx="72" cy="70" r="4.5" fill="#4ADE80" />
        </g>
      ) : (
        /* Level 9: Grand Finale Family Camera + Crown Star */
        <g>
          <rect x="32" y="44" width="56" height="38" rx="9" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <path d="M46 44 L51 35 L69 35 L74 44 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="60" cy="63" r="12" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="3" />
          <circle cx="56" cy="59" r="3.5" fill="#FFFFFF" />
          <circle cx="78" cy="52" r="3.5" fill="#EF4444" />
          <path d="M84 26 L86 31 L91 33 L86 35 L84 40 L82 35 L77 33 L82 31 Z" fill="#FACC15" />
        </g>
      )}
    </svg>
  );
};

/**
 * Joyful High-Five Celebration Scene of Razetta & Razeline!
 */
export const HighFiveIllustration: React.FC<{ className?: string }> = ({ className = 'w-64 h-40' }) => (
  <svg viewBox="0 0 320 180" className={className} aria-label="Razetta dan Razeline tos merayakan kemenangan">
    {/* Warm pastel sunburst backdrop */}
    <ellipse cx="160" cy="145" rx="125" ry="24" fill="#FEF3C7" />
    {/* Burst lines behind high-five */}
    <g className="animate-high-five" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round">
      <line x1="160" y1="22" x2="160" y2="38" />
      <line x1="132" y1="30" x2="142" y2="43" />
      <line x1="188" y1="30" x2="178" y2="43" />
      <line x1="120" y1="54" x2="134" y2="57" />
      <line x1="200" y1="54" x2="186" y2="57" />
    </g>
    {/* Starburst at palm contact */}
    <path
      d="M160 44 L164 53 L174 54 L166 60 L169 70 L160 65 L151 70 L154 60 L146 54 L156 53 Z"
      fill="#FACC15"
      stroke="#D97706"
      strokeWidth="1.8"
    />

    {/* RAZETTA (Left, taller 6yo) */}
    <g transform="translate(82, 42)">
      {/* Arm reaching up for high-five */}
      <path d="M40 62 Q62 42 74 22" fill="none" stroke="#3B82F6" strokeWidth="11" strokeLinecap="round" />
      <circle cx="75" cy="20" r="6.5" fill="#FBD3B1" />
      {/* Striped body */}
      <path d="M10 112 L16 62 C22 56 38 56 44 62 L50 112 Z" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2.2" />
      <line x1="14" y1="73" x2="46" y2="73" stroke="#3B82F6" strokeWidth="4.5" />
      <line x1="13" y1="84" x2="47" y2="84" stroke="#3B82F6" strokeWidth="4.5" />
      <line x1="12" y1="95" x2="48" y2="95" stroke="#3B82F6" strokeWidth="4.5" />
      {/* Orange Hijab + yellow trim */}
      <path d="M5 36 C5 10 15 2 30 2 C45 2 55 10 55 36 C55 50 48 59 41 62 C34 64 26 64 19 62 C12 59 5 50 5 36 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.2" />
      <path d="M10 49 C16 58 23 61 30 61 C37 61 44 58 50 49" fill="none" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="32" cy="30" rx="16.5" ry="17" fill="#FACC15" />
      <ellipse cx="32" cy="31" rx="14.5" ry="15" fill="#FBD3B1" />
      {/* Happy curved eyes */}
      <path d="M24 29 Q27 25 30 29" fill="none" stroke="#3B2A20" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M35 29 Q38 25 41 29" fill="none" stroke="#3B2A20" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M27 36 Q33 42 39 36" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      {/* Yellow flower */}
      <g transform="translate(14, 15)">
        <circle cx="0" cy="-4" r="3.2" fill="#FDE047" />
        <circle cx="3.8" cy="-1" r="3.2" fill="#FDE047" />
        <circle cx="2.4" cy="3.2" r="3.2" fill="#FDE047" />
        <circle cx="-2.4" cy="3.2" r="3.2" fill="#FDE047" />
        <circle cx="-3.8" cy="-1" r="3.2" fill="#FDE047" />
        <circle cx="0" cy="0" r="2.6" fill="#F97316" />
      </g>
    </g>

    {/* RAZELINE (Right, joyful younger sister) */}
    <g transform="translate(178, 56)">
      {/* Arm reaching up for high-five */}
      <path d="M18 52 Q-2 32 -14 8" fill="none" stroke="#FB7185" strokeWidth="10" strokeLinecap="round" />
      <circle cx="-15" cy="7" r="6" fill="#FBD3B1" />
      {/* Dress */}
      <path d="M10 98 L16 52 C22 47 38 47 44 52 L50 98 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.2" />
      <circle cx="30" cy="72" r="4.5" fill="#FDE047" />
      {/* Pigtails */}
      <circle cx="9" cy="24" r="8.5" fill="#3B2314" />
      <circle cx="51" cy="24" r="8.5" fill="#3B2314" />
      <circle cx="14" cy="20" r="3.5" fill="#F472B6" />
      <circle cx="46" cy="20" r="3.5" fill="#F472B6" />
      {/* Head & bangs */}
      <circle cx="30" cy="26" r="17" fill="#3B2314" />
      <ellipse cx="29" cy="29" rx="14.5" ry="14" fill="#FBD3B1" />
      <path d="M14 25 C17 15 24 14 29 16 C35 14 42 15 44 25 C39 20 33 20 29 22 C24 20 18 20 14 25 Z" fill="#3B2314" />
      <path d="M21 28 Q24 24 27 28" fill="none" stroke="#3B2A20" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 28 Q34 24 37 28" fill="none" stroke="#3B2A20" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 34 Q29 40 34 34 Z" fill="#E11D48" />
    </g>

    {/* Mini floating hearts & stars */}
    <text x="58" y="64" fontSize="18">⭐</text>
    <text x="248" y="68" fontSize="18">✨</text>
  </svg>
);
