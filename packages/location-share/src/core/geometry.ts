// Where everything sits at each step of the flow, so the renderers can move one surface and one
// map between steps instead of swapping views. This is the choreography of the reference:
//
//   + ──grows──▶ menu ──grows──▶ map card ──shrinks the map──▶ custom card
//                   (the Location icon        │                      │
//                    becomes the map)         └──────┬───────────────┘
//                                                    ▼
//                       the map lands in the composer as the attachment thumbnail,
//                       the card sinks into the composer, the composer grows around it
//
// Rects are in points from the top left of the "stage": the column that holds the card and
// the composer. The stage's height changes with the step, so the chat above moves with it.
import type { FlowStep } from './flow';

export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Corner radius. */
  r: number;
  /** 0 hidden, 1 shown. */
  o: number;
}

export interface Stage {
  height: number;
  composer: Frame;
  /** The white card or menu that grows out of the composer. */
  surface: Frame;
  /** The one map, wherever it is: the menu's Location icon, the card, the custom card's icon, the attachment. */
  map: Frame;
  /** Bottom corners of the map: square when it sits on the attachment's caption. */
  mapBottomRadius: number;
  /** The attachment card in the composer (grey caption under the map). */
  draft: Frame;
}

export const COMPOSER_H = 44;
export const CARD_GAP = 8;
export const MENU_GAP = 6;
export const MENU_ROW = 32;
export const MENU_PAD = 4;
export const SHARING_ROW = 46;
export const MAP_CARD_H = 208;
export const CUSTOM_CARD_H = 226;
export const DRAFT_PAD = 6;
export const DRAFT_CAPTION_H = 38;
export const CARD_RADIUS = 24;
export const ICON = { x: 14, y: 14, size: 36, r: 9 } as const;

/** The attach menu; wider when it leads with the live-sharing row and its Stop button. */
export function menuWidth(width: number, sharingRow = false) {
  return Math.round(
    Math.min(sharingRow ? 240 : 200, Math.max(sharingRow ? 220 : 168, width * 0.5)),
  );
}
export function draftWidth(width: number) {
  return Math.round(Math.min(200, Math.max(150, width * 0.52)));
}
export function draftMapHeight(width: number) {
  return Math.round(draftWidth(width) * 0.42);
}
/** The chat bubble: a little larger than the attachment it flies from. */
export function bubbleWidth(width: number) {
  return Math.round(Math.min(240, Math.max(176, width * 0.62)));
}

export interface StageInput {
  step: FlowStep;
  width: number;
  /** Rows in the attach menu. */
  menuRows: number;
  /** The attach menu leads with the live-sharing row. */
  sharingRow: boolean;
  /** An attachment waits in the composer. */
  attachment: boolean;
}

export function stageLayout({ step, width, menuRows, sharingRow, attachment }: StageInput): Stage {
  const expanded = attachment && (step === 'draft' || step === 'menu');
  const dw = draftWidth(width);
  const dmh = draftMapHeight(width);
  const composerH = expanded ? DRAFT_PAD + dmh + DRAFT_CAPTION_H + COMPOSER_H - 2 : COMPOSER_H;
  const menuH = MENU_PAD * 2 + menuRows * MENU_ROW + (sharingRow ? SHARING_ROW : 0);
  const mw = menuWidth(width, sharingRow);

  let surfaceH = 0;
  let gap = 0;
  if (step === 'menu') {
    surfaceH = menuH;
    gap = MENU_GAP;
  } else if (step === 'map' || step === 'durations') {
    surfaceH = MAP_CARD_H;
    gap = CARD_GAP;
  } else if (step === 'custom') {
    surfaceH = CUSTOM_CARD_H;
    gap = CARD_GAP;
  }
  const height = composerH + (surfaceH ? surfaceH + gap : 0);
  const composer: Frame = {
    x: 0,
    y: height - composerH,
    w: width,
    h: composerH,
    r: expanded ? 20 : 22,
    o: 1,
  };
  const plus: Frame = { x: 6, y: height - COMPOSER_H + 6, w: 32, h: 32, r: 16, o: 0 };
  const draft: Frame = {
    x: DRAFT_PAD,
    y: composer.y + DRAFT_PAD,
    w: dw,
    h: dmh + DRAFT_CAPTION_H,
    r: 14,
    o: expanded ? 1 : 0,
  };
  const draftMap: Frame = { x: draft.x, y: draft.y, w: dw, h: dmh, r: 14, o: 1 };

  let surface: Frame;
  let map: Frame;
  let mapBottomRadius: number;
  const top = height - composerH - gap - surfaceH;
  switch (step) {
    case 'menu': {
      surface = { x: 0, y: top, w: mw, h: menuH, r: 14, o: 1 };
      const iconY = top + MENU_PAD + (sharingRow ? SHARING_ROW : 0) + (menuRows - 1) * MENU_ROW;
      map = { x: MENU_PAD + 9, y: iconY + (MENU_ROW - 18) / 2, w: 18, h: 18, r: 5, o: 0 };
      mapBottomRadius = 5;
      break;
    }
    case 'map':
    case 'durations':
      surface = { x: 0, y: top, w: width, h: MAP_CARD_H, r: CARD_RADIUS, o: 1 };
      map = { ...surface, o: 1 };
      mapBottomRadius = CARD_RADIUS;
      break;
    case 'custom':
      surface = { x: 0, y: top, w: width, h: CUSTOM_CARD_H, r: CARD_RADIUS, o: 1 };
      map = { x: ICON.x, y: top + ICON.y, w: ICON.size, h: ICON.size, r: ICON.r, o: 1 };
      mapBottomRadius = ICON.r;
      break;
    case 'draft':
      // The card sinks into the composer and fades as it lands; the map becomes the thumbnail.
      surface = { ...composer, o: 0 };
      map = draftMap;
      mapBottomRadius = 0;
      break;
    default:
      surface = plus;
      map = expanded ? draftMap : { ...draftMap, o: 0 };
      mapBottomRadius = expanded ? 0 : 14;
  }
  if (step === 'menu' && expanded) {
    map = draftMap;
    mapBottomRadius = 0;
  }
  return { height, composer, surface, map, mapBottomRadius, draft };
}
