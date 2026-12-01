// Colours, sizes and motion shared by both renderers. Sizes are in points on React Native and
// CSS pixels on the web, measured from the reference recordings (docs/designs/location-share.md).

export interface LocationSharePalette {
  /** Cards, the composer and menus. */
  surface: string;
  /** The hairline round cards and the composer. */
  border: string;
  /** Card shadow colour (drawn soft and wide). */
  shadow: string;
  text: string;
  muted: string;
  faint: string;
  /** Pressed rows, the send button at rest, attachment captions. */
  field: string;
  /** The filled button ("Share", "Start sharing", send with something to send). */
  primary: string;
  onPrimary: string;
  /** "Locating…": the primary button before a fix. */
  pending: string;
  onPending: string;
  /** The location dot, the live indicator and midnight's weekday on the ruler. */
  accent: string;
  accentSoft: string;
  /** Map: three block greys and a park, and the streets between them. */
  mapBlocks: readonly [string, string, string, string];
  mapStreet: string;
}

export const lightPalette: LocationSharePalette = {
  surface: '#ffffff',
  border: 'rgba(0, 0, 0, 0.07)',
  shadow: 'rgba(17, 17, 26, 0.10)',
  text: '#111114',
  muted: '#6b6b73',
  faint: '#a6a6ae',
  field: '#f1f1f4',
  primary: '#18181b',
  onPrimary: '#ffffff',
  pending: '#8d8d93',
  onPending: 'rgba(255, 255, 255, 0.6)',
  accent: '#2f6bff',
  accentSoft: 'rgba(47, 107, 255, 0.13)',
  mapBlocks: ['#e5e7ec', '#dfe2e8', '#d9dce3', '#dcebdf'],
  mapStreet: '#f7f8fa',
};

export const darkPalette: LocationSharePalette = {
  surface: '#1d1d20',
  border: 'rgba(255, 255, 255, 0.08)',
  shadow: 'rgba(0, 0, 0, 0.5)',
  text: '#f4f4f5',
  muted: '#a1a1aa',
  faint: '#6b6b73',
  field: '#2a2a2e',
  primary: '#f4f4f5',
  onPrimary: '#111114',
  pending: '#4a4a50',
  onPending: 'rgba(255, 255, 255, 0.45)',
  accent: '#5b8cff',
  accentSoft: 'rgba(91, 140, 255, 0.18)',
  mapBlocks: ['#2e3138', '#33363e', '#383b44', '#2c3a31'],
  mapStreet: '#3d4049',
};

export const SIZE = {
  composerHeight: 44,
  composerRadius: 22,
  cardPadding: 14,
  buttonHeight: 30,
  buttonRadius: 9,
  closeSize: 24,
  /** Points between hour marks on the ruler. */
  hourSpacing: 36,
  /** The share-for menu inside the map card. */
  durationsWidth: 196,
  menuRowHeight: 32,
  menuRadius: 14,
} as const;

/** Type sizes and weights, measured against the card's width in the reference. */
export const TYPE = {
  title: { fontSize: 13.5, fontWeight: '500' },
  subtitle: { fontSize: 12.5, fontWeight: '400' },
  button: { fontSize: 13.5, fontWeight: '500' },
  row: { fontSize: 13.5, fontWeight: '400' },
  detail: { fontSize: 12, fontWeight: '400' },
  clock: { fontSize: 30, fontWeight: '500', letterSpacing: -0.8 },
  input: { fontSize: 15, fontWeight: '400' },
  caption: { fontSize: 12, fontWeight: '500' },
  captionSub: { fontSize: 11, fontWeight: '400' },
} as const;

/** One step of the ruler, in points. */
export const STEP_SPACING = SIZE.hourSpacing / 4;

/**
 * Motion, in tabcn's terms (packages/tabcn/src/motion.ts): a critically damped spring for
 * things that move and change size, a short timing for fades. Exits run at about 70% of the
 * enter time.
 */
export const MOTION = {
  spring: { stiffness: 420, damping: 41, mass: 1 },
  /**
   * The surface and the map moving between steps: a spring with a little give, as the
   * reference's menu and card overshoot slightly before they settle (about 350 ms).
   */
  morph: { stiffness: 320, damping: 27, mass: 1 },
  fadeMs: 200,
  exitMs: 140,
  /** Content arriving inside a surface waits for the surface to be most of the way there. */
  contentDelayMs: 90,
  /** Content leaving or arriving blurs by this much. */
  contentBlur: 6,
  /** The digit blur swap. */
  blurMs: 260,
  blurRadius: 8,
} as const;
