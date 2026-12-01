// Glyphs on a 24 × 24 grid, drawn for this package with round 2-unit strokes. Both renderers
// draw these same paths.

export type IconName =
  | 'plus'
  | 'close'
  | 'send'
  | 'photos'
  | 'files'
  | 'location'
  | 'clock'
  | 'calendar'
  | 'live'
  | 'custom'
  | 'chevron';

export interface IconDef {
  paths: readonly string[];
  /** Filled shapes instead of strokes. */
  fill?: boolean;
}

export const ICONS: Record<IconName, IconDef> = {
  plus: { paths: ['M12 5v14', 'M5 12h14'] },
  close: { paths: ['M6.5 6.5l11 11', 'M17.5 6.5l-11 11'] },
  send: {
    paths: ['M20.5 3.5 3.8 10.6a.6.6 0 0 0 .05 1.12l6.6 2.2 2.2 6.6a.6.6 0 0 0 1.12.05z'],
    fill: true,
  },
  photos: {
    paths: [
      'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z',
      'm4.5 16.5 4.5-4.5 4 4 2.5-2.5 4 4',
      'M15.5 8.5h.01',
    ],
  },
  files: {
    paths: [
      'M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z',
      'M14 3v5h5',
    ],
  },
  location: {
    paths: [
      'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z',
      'M12 7.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z',
    ],
  },
  clock: { paths: ['M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z', 'M12 7.5V12l3 2'] },
  calendar: {
    paths: [
      'M6.5 5h11A2.5 2.5 0 0 1 20 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-10A2.5 2.5 0 0 1 6.5 5z',
      'M4 10h16',
      'M8.5 3v4',
      'M15.5 3v4',
    ],
  },
  live: {
    paths: [
      'M2.5 9.5a14 14 0 0 1 19 0',
      'M5.8 13a9.2 9.2 0 0 1 12.4 0',
      'M9.2 16.4a4.4 4.4 0 0 1 5.6 0',
      'M12 19.6h.01',
    ],
  },
  custom: { paths: ['M4 7h9', 'M17 7h3', 'M15 5v4', 'M4 17h3', 'M11 17h9', 'M9 15v4'] },
  chevron: { paths: ['m9.5 6 6 6-6 6'] },
};
