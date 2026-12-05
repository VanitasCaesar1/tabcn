import type { GlassIconColors } from './spec-types';

function pair(first: string, last: string): readonly [first: string, last: string] {
  return Object.freeze([first, last] as const);
}

/** Role colours tuned for dark ink grounds (`#070b24` and `#10163a`), from Lullaby's token table. */
export const nightColors: GlassIconColors = Object.freeze({
  base: pair(
    '#b9c3ef', // night gray-11
    '#6571b4', // night gray-8
  ),
  glass: pair(
    '#fbf3e0', // night gray-12 (cream)
    '#e8dbb8', // night primary-hover
  ),
  rim: '#fffdf7', // paper surface (paper white)
  mark: pair(
    '#0c1240', // paper gray-12 (navy)
    '#070b24', // night gray-1 (ink)
  ),
  markLight: pair(
    '#1d2556', // night gray-4
    '#070b24', // night gray-1
  ),
  markEdge: pair(
    '#6571b4', // night gray-8
    '#6571b4', // night gray-8
  ),
});

/** Role colours tuned for warm paper grounds (`#f8f6f1` and `#fffdf7`), from Lullaby's token table. */
export const paperColors: GlassIconColors = Object.freeze({
  base: pair(
    '#4a5075', // paper gray-11
    '#4a5075', // paper gray-11
  ),
  glass: pair(
    '#e3dfd4', // paper gray-5
    '#827e72', // paper gray-9
  ),
  rim: '#fffdf7', // paper surface (paper white)
  mark: pair(
    '#0c1240', // paper gray-12 (navy)
    '#070b24', // night gray-1 (ink)
  ),
  markLight: pair(
    '#fffdf7', // paper surface
    '#edeae2', // paper gray-3
  ),
  markEdge: pair(
    '#4a5075', // paper gray-11
    '#0c1240', // paper gray-12
  ),
});
