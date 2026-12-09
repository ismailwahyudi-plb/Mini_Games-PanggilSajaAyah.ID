export type CharacterPOV = 'razetta' | 'razeline';

export type GameScreen = 'TITLE_MENU' | 'PLAYING' | 'LEVEL_VICTORY';

export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type SpeakerId = 'razetta' | 'razeline' | 'ayah' | 'bunda' | 'object';

export interface SpeechMessage {
  id: number;
  speaker: SpeakerId;
  speakerName: string;
  text: string;
  accent?: 'warm' | 'imagination' | 'clue' | 'ayah';
  objectEmoji?: string;
}

export interface StickerInfo {
  id: LevelId;
  title: string;
  subtitle: string;
  levelName: string;
  colorBg: string;
  colorRing: string;
}

export interface LevelProgress {
  // Level 1: Ruang Tamu
  l1FoundCrumbs: boolean;
  l1PeekedSofa: boolean;
  l1ReadReceipt: boolean;
  l1BoxLifted: boolean;
  // Level 2: Kamar Tidur
  l2CheckedLaptop: boolean;
  l2CheckedStorybook: boolean;
  l2PeekedUnderBed: boolean;
  l2SequenceSolved: boolean;
  // Level 3: Dapur
  l3CheckedTable: boolean;
  l3DropletsFound: number[];
  l3FridgeOpened: boolean;
  // Level 4: Teras & Halaman Depan
  l4CheckedMudPrints: boolean;
  l4PeekedBush: boolean;
  l4BasketMoved: boolean;
  // Level 5: Garasi & Sepeda
  l5CheckedFlatTire: boolean;
  l5PeekedBikeRack: boolean;
  l5BoxMoved: boolean;
  // Level 6: Ruang Belajar
  l6CheckedBookmark: boolean;
  l6PeekedBeanbag: boolean;
  l6BookColorsTapped: string[]; // 'red' -> 'yellow' -> 'green'
  l6SecretOpen: boolean;
  // Level 7: Kamar Mandi & Ruang Cuci
  l7CheckedSink: boolean;
  l7BubblesFound: number[];
  l7TowelsMoved: boolean;
  // Level 8: Ruang Bermain
  l8CheckedRaceCar: boolean;
  l8TentOpened: boolean;
  l8ChestOpened: boolean;
  // Level 9: Taman Piknik Keluarga (Grand Finale)
  l9CheckedAlbum: boolean;
  l9PetalsFound: number[];
  l9SequenceSolved: boolean;
  l9BasketOpened: boolean;
}

export interface LevelMeta {
  id: LevelId;
  chapter: 1 | 2 | 3;
  roomName: string;
  caseTitle: string;
  shortDesc: string;
  targetItemName: string;
  introSpeaker: SpeakerId;
  introName: string;
  introText: string;
  totalSteps: number;
  sticker: StickerInfo;
}

export interface ParticleBurstEvent {
  x: number;
  y: number;
  type: 'sparkle' | 'confetti' | 'bubbles' | 'stars';
}
