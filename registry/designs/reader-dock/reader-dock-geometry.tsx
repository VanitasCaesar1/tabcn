/**
 * Reader Dock's measurements, in points, from the reference clip (an iPhone screen taken as 402 pt
 * wide, 1.791 px per pt). Everything is placed in one 300 x 112 "stage" (the card's size); the bar
 * and the compact pill are centred in it and sit on its bottom edge.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
export const BAR_WIDTH = 210;
export const BAR_HEIGHT = 57.5;
export const COMPACT_WIDTH = 141;
export const CARD_WIDTH = 300;
export const CARD_HEIGHT = 112;
/** The bar's half height; the card keeps the same corner radius. */
export const RADIUS = BAR_HEIGHT / 2;

/** Distance between tab icon centres. */
export const TAB_PITCH = 71;
export const PILL_WIDTH = 80;
export const PILL_HEIGHT = 43;
/** The active capsule's inset from the bar's top and bottom. */
export const PILL_INSET = (BAR_HEIGHT - PILL_HEIGHT) / 2;
/** Where the accent pill's left edge is when the bar is compact (7.5 pt from the pill's end). */
export const COMPACT_PILL_LEFT = (CARD_WIDTH + COMPACT_WIDTH) / 2 - 7.5 - PILL_WIDTH;
export const COMPACT_ARTWORK = 43;
export const COMPACT_ARTWORK_LEFT = (CARD_WIDTH - COMPACT_WIDTH) / 2 + 7.5;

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

/** The icon box. */
export const ICON = 18;

/** Centre (from the stage's left) of the tab at `index` among `count`, as in the resting bar. */
export function tabCenter(index: number, count: number) {
  return CARD_WIDTH / 2 + (index - (count - 1) / 2) * TAB_PITCH;
}
