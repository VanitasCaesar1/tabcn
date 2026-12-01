// The drawn street map behind the location cards: one fixed, generated city grid, so the React
// Native and web renderers draw the same picture.
//
// The map is drawn once at a fixed scale (one map unit is one point) around the person's dot,
// and every view of it (the full card, the 36 pt icon, the attachment, a chat bubble) is a
// window onto that same drawing, centred on the dot. Resizing a view only crops it, so the map
// can morph from one size to another without redrawing or stretching.
//
// The map is an illustration, not a real map. Apps that want a real one pass their own through
// the composer's `renderMap` prop.

export const MAP_WIDTH = 760;
export const MAP_HEIGHT = 480;
export const MAP_CENTER = { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 } as const;

/** The grid is turned like a Brooklyn street plan. */
export const MAP_ANGLE = -28;

export interface MapBlock {
  x: number;
  y: number;
  w: number;
  h: number;
  /** 0 to 2: three greys, so the blocks don't read as one flat sheet. 3 is a park. */
  shade: 0 | 1 | 2 | 3;
}

export interface MapLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
}

export interface MapGeometry {
  /** Blocks, in the turned frame (draw inside `rotate(MAP_ANGLE, center)`). */
  blocks: MapBlock[];
  /** Wide avenues that cut across the grid, in screen space. */
  boulevards: MapLine[];
  /** Street segments the "finding you" light runs along, in the turned frame. */
  streaks: MapLine[];
}

const AVENUE = 9; // street width between block columns
const STREET = 5; // street width between block rows
const BLOCK_W = 54;
const BLOCK_H = 21;
const X0 = -260;
const Y0 = -300;

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function build(): MapGeometry {
  const rand = random(11);
  const blocks: MapBlock[] = [];
  for (let y = Y0; y < MAP_HEIGHT + 300; y += BLOCK_H + STREET) {
    for (let x = X0; x < MAP_WIDTH + 260; x += BLOCK_W + AVENUE) {
      const r = rand();
      const shade: MapBlock['shade'] = r > 0.62 ? 1 : r > 0.22 ? 0 : 2;
      // Most blocks are split by a lane, as the reference's are.
      if (r > 0.45) {
        const split = Math.round(BLOCK_W * (0.3 + rand() * 0.4));
        blocks.push({ x, y, w: split - 1, h: BLOCK_H, shade });
        blocks.push({
          x: x + split + 1,
          y,
          w: BLOCK_W - split - 1,
          h: BLOCK_H,
          shade: rand() > 0.5 ? 2 : shade,
        });
      } else {
        blocks.push({ x, y, w: BLOCK_W, h: BLOCK_H, shade });
      }
    }
  }
  const { x: cx, y: cy } = MAP_CENTER;
  // A park up and to the right of the dot (the reference has a green corner there).
  for (const b of blocks) {
    if (b.x > cx + 40 && b.x < cx + 160 && b.y > cy - 150 && b.y < cy - 100) b.shade = 3;
  }

  const boulevards: MapLine[] = [
    { x1: cx - 260, y1: cy + 300, x2: cx + 200, y2: cy - 300, width: 8 },
    { x1: cx - 420, y1: cy - 120, x2: cx + 260, y2: cy + 300, width: 6 },
  ];

  // Short runs of light along streets around the dot, in the turned frame.
  const avenueX = (n: number) => X0 + n * (BLOCK_W + AVENUE) - AVENUE / 2;
  const streetY = (n: number) => Y0 + n * (BLOCK_H + STREET) - STREET / 2;
  const ci = Math.round((cx - X0) / (BLOCK_W + AVENUE));
  const cj = Math.round((cy - Y0) / (BLOCK_H + STREET));
  const rows: [number, number, number][] = [
    [-4, -150, -70],
    [-2, 50, 140],
    [3, -110, -20],
    [5, 30, 120],
    [-6, 70, 150],
  ];
  const cols: [number, number, number][] = [
    [-2, -140, -60],
    [1, 40, 120],
    [3, -120, -50],
  ];
  const streaks: MapLine[] = [
    ...rows.map(([dj, a, b]) => ({
      x1: cx + a,
      y1: streetY(cj + dj),
      x2: cx + b,
      y2: streetY(cj + dj),
      width: 1.7,
    })),
    ...cols.map(([di, a, b]) => ({
      x1: avenueX(ci + di),
      y1: cy + a,
      x2: avenueX(ci + di),
      y2: cy + b,
      width: 1.7,
    })),
  ];

  return { blocks, boulevards, streaks };
}

export const MAP = build();

const MIN_ACCURACY = 12;
const MAX_ACCURACY = 1200;

/** The accuracy disc's radius in points: about 78 at ±1,200 m, 12 at ±12 m. */
export function accuracyRadius(meters: number): number {
  const m = Math.min(MAX_ACCURACY, Math.max(MIN_ACCURACY, meters));
  const t =
    (Math.log10(m) - Math.log10(MIN_ACCURACY)) /
    (Math.log10(MAX_ACCURACY) - Math.log10(MIN_ACCURACY));
  return 12 + t * 66;
}

/** "± 1,200 m". */
export function formatAccuracy(meters: number): string {
  const m = Math.max(1, Math.round(meters));
  return `± ${String(m).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} m`;
}

/** The dot's radius and its white ring, in points. */
export const DOT = { r: 5.5, ring: 2 } as const;

/** The heading beam: a soft wedge from the dot, pointing up and to the right. */
export function beamPath(length = 34, from = -72, to = -28): string {
  const { x: cx, y: cy } = MAP_CENTER;
  const rad = (d: number) => (d * Math.PI) / 180;
  const a = { x: cx + length * Math.cos(rad(from)), y: cy + length * Math.sin(rad(from)) };
  const b = { x: cx + length * Math.cos(rad(to)), y: cy + length * Math.sin(rad(to)) };
  return `M${cx} ${cy}L${a.x.toFixed(2)} ${a.y.toFixed(2)}A${length} ${length} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}Z`;
}
