import { nightColors, paperColors } from '../presets';

type RGB = readonly [number, number, number];

const GLASS_OPACITY = 0.62;
const NIGHT_GROUNDS = ['#070b24', '#10163a'] as const;
const PAPER_GROUNDS = ['#f8f6f1', '#fffdf7'] as const;

function hexToRgb(hex: string): RGB {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function blendGlass(glassHex: string, baseHex: string): RGB {
  const g = hexToRgb(glassHex);
  const b = hexToRgb(baseHex);
  return [
    g[0] * GLASS_OPACITY + b[0] * (1 - GLASS_OPACITY),
    g[1] * GLASS_OPACITY + b[1] * (1 - GLASS_OPACITY),
    g[2] * GLASS_OPACITY + b[2] * (1 - GLASS_OPACITY),
  ];
}

function relativeLuminance(rgb: RGB): number {
  const linearise = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linearise(rgb[0]) + 0.7152 * linearise(rgb[1]) + 0.0722 * linearise(rgb[2]);
}

function contrastRatio(a: RGB, b: RGB): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

describe('preset contrast', () => {
  test('nightColors meets 3:1 on every required pair and records the bottom markEdge shortfall', () => {
    const base = nightColors.base as readonly [string, string];
    const glass = nightColors.glass as readonly [string, string];
    const mark = nightColors.mark as readonly [string, string];
    const markLight = nightColors.markLight as readonly [string, string];
    const markEdge = nightColors.markEdge as readonly [string, string];

    const glassBlends = [blendGlass(glass[0], base[0]), blendGlass(glass[1], base[1])] as const;

    for (const groundHex of NIGHT_GROUNDS) {
      const ground = hexToRgb(groundHex);
      expect(contrastRatio(hexToRgb(base[0]), ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(base[1]), ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(glassBlends[0], ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(glassBlends[1], ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(markEdge[0]), ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(markEdge[1]), ground)).toBeGreaterThanOrEqual(3);
    }

    for (const i of [0, 1] as const) {
      expect(contrastRatio(hexToRgb(mark[i]), glassBlends[i])).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(markLight[i]), hexToRgb(base[i]))).toBeGreaterThanOrEqual(3);
    }

    expect(contrastRatio(hexToRgb(markLight[0]), hexToRgb(markEdge[0]))).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(hexToRgb(markEdge[0]), glassBlends[0])).toBeGreaterThanOrEqual(3);

    // Known shortfall: night markEdge[1] on the lower cream glass is below 3:1.
    expect(contrastRatio(hexToRgb(markEdge[1]), glassBlends[1])).toBeLessThan(3);
  });

  test('paperColors meets 3:1 on every required pair and records the upper glass shortfall', () => {
    const base = paperColors.base as readonly [string, string];
    const glass = paperColors.glass as readonly [string, string];
    const mark = paperColors.mark as readonly [string, string];
    const markLight = paperColors.markLight as readonly [string, string];
    const markEdge = paperColors.markEdge as readonly [string, string];

    const glassBlends = [blendGlass(glass[0], base[0]), blendGlass(glass[1], base[1])] as const;

    for (const groundHex of PAPER_GROUNDS) {
      const ground = hexToRgb(groundHex);
      expect(contrastRatio(hexToRgb(base[0]), ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(base[1]), ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(glassBlends[1], ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(markEdge[0]), ground)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(markEdge[1]), ground)).toBeGreaterThanOrEqual(3);

      // Known shortfall: paper's upper frost highlight is below 3:1 against the ground.
      expect(contrastRatio(glassBlends[0], ground)).toBeLessThan(3);
    }

    for (const i of [0, 1] as const) {
      expect(contrastRatio(hexToRgb(mark[i]), glassBlends[i])).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(hexToRgb(markLight[i]), hexToRgb(base[i]))).toBeGreaterThanOrEqual(3);
    }

    expect(contrastRatio(hexToRgb(markLight[0]), hexToRgb(markEdge[0]))).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(hexToRgb(markEdge[0]), glassBlends[0])).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(hexToRgb(markEdge[1]), glassBlends[1])).toBeGreaterThanOrEqual(3);
  });
});
