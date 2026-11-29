/**
 * Reader Dock's measurements, in points, from the reference clip (an iPhone screen taken as 402 pt
 * wide, 1.791 px per pt). Everything is placed in one 300 x 112 "stage" (the card's size); the bar
 * and the compact pill are centred in it and sit on its bottom edge.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
export const BAR_HEIGHT = 57.5;
export const COMPACT_WIDTH = 141;
export const CARD_WIDTH = 300;
export const CARD_HEIGHT = 112;
/** The bar's half height; the card keeps the same corner radius. */
export const RADIUS = BAR_HEIGHT / 2;

/** Distance between tab icon centres. */
export const TAB_PITCH = 71;
/** From the bar's end to the centre of its outer tab. */
const TAB_END = 34;
/** The fewest and most tabs the bar is drawn for: four still fit inside the card. */
export const MIN_TABS = 2;
export const MAX_TABS = 4;

/** The resting bar's width for `count` tabs: 210 pt for three, as measured. */
export function barWidth(count: number) {
  const n = Math.min(Math.max(count, MIN_TABS), MAX_TABS);
  return TAB_END * 2 + (n - 1) * TAB_PITCH;
}
export const PILL_WIDTH = 80;
export const PILL_HEIGHT = 43;
/** The active capsule's inset from the bar's top and bottom. */
export const PILL_INSET = (BAR_HEIGHT - PILL_HEIGHT) / 2;
/**
 * The compact bar, measured: 6.75 pt, the artwork (42.5 pt with its progress ring), 5 pt, the
 * accent capsule (80 pt), 6.75 pt. 141 pt in all.
 */
const COMPACT_INSET = 6.75;
export const COMPACT_ARTWORK = 42.5;
export const COMPACT_PILL_LEFT = (CARD_WIDTH + COMPACT_WIDTH) / 2 - COMPACT_INSET - PILL_WIDTH;
export const COMPACT_ARTWORK_LEFT = (CARD_WIDTH - COMPACT_WIDTH) / 2 + COMPACT_INSET;

/**
 * The playback ring around the artwork (an M3 circular progress indicator): its stroke, and the
 * dark gap between it and the picture.
 */
export const RING_STROKE = 1.5;
export const RING_GAP = 1.5;

/** The now-playing row on top of the card. */
export const ROW_HEIGHT = 53;
export const ROW_ARTWORK = 31;
export const ROW_ARTWORK_LEFT = 16;
export const ROW_TITLE_LEFT = 56;
/** The title's window ends here (from the card's left); its last 25 pt fade out. */
export const ROW_TITLE_RIGHT = 212;
export const ROW_FADE = 25;
export const ROW_PLAY_CENTER_FROM_END = 68;
export const ROW_CLOSE_CENTER_FROM_END = 26;
export const ROW_DIVIDER_INSET = 18;

/** The icon box: the glyphs fill about 15 pt of it, as measured. */
export const ICON = 20;

/** Centre (from the stage's left) of the tab at `index` among `count`, as in the resting bar. */
export function tabCenter(index: number, count: number) {
  return CARD_WIDTH / 2 + (index - (count - 1) / 2) * TAB_PITCH;
}

/**
 * The accent capsule's left edge for the tab at `index`: centred on it, but kept inside the
 * resting bar (7.5 pt from its ends), since a side tab's centre is closer to the bar's end
 * than half the capsule.
 */
export function pillLeftFor(index: number, count: number) {
  const width = barWidth(count);
  const barLeft = (CARD_WIDTH - width) / 2;
  const min = barLeft + PILL_INSET;
  const max = barLeft + width - PILL_INSET - PILL_WIDTH;
  return Math.min(Math.max(tabCenter(index, count) - PILL_WIDTH / 2, min), max);
}
