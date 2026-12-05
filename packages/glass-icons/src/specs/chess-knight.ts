import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chess-knight',
  name: 'Chess knight',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chess-knight-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chess-knight-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.40 18.00 Q 6.20 18.00 6.70 16.91 L 7.70 14.69 Q 8.20 13.60 8.95 12.66 L 9.98 11.38 Q 10.60 10.60 9.62 10.78 L 8.38 11.02 Q 7.40 11.20 6.63 10.56 L 5.92 9.97 Q 5.00 9.20 5.27 8.03 L 5.33 7.77 Q 5.60 6.60 6.76 5.82 L 8.90 4.40 Q 10.40 3.40 12.20 3.31 L 12.71 3.29 Q 14.60 3.20 15.95 4.55 L 16.25 4.85 Q 17.60 6.20 17.60 8.20 L 17.60 10.60 Q 17.60 12.40 17.28 14.17 L 16.81 16.82 Q 16.60 18.00 15.40 18.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chess-knight-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.40 18.00 Q 6.20 18.00 6.70 16.91 L 7.70 14.69 Q 8.20 13.60 8.95 12.66 L 9.98 11.38 Q 10.60 10.60 9.62 10.78 L 8.38 11.02 Q 7.40 11.20 6.63 10.56 L 5.92 9.97 Q 5.00 9.20 5.27 8.03 L 5.33 7.77 Q 5.60 6.60 6.76 5.82 L 8.90 4.40 Q 10.40 3.40 12.20 3.31 L 12.71 3.29 Q 14.60 3.20 15.95 4.55 L 16.25 4.85 Q 17.60 6.20 17.60 8.20 L 17.60 10.60 Q 17.60 12.40 17.28 14.17 L 16.81 16.82 Q 16.60 18.00 15.40 18.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chess-knight-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chess-knight-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chess-knight-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 12.38,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chess-knight-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 7.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chess-knight-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.30 18.00 L 17.70 18.00 A 1.50 1.50 0 0 1 19.20 19.50 L 19.20 19.70 A 1.50 1.50 0 0 1 17.70 21.20 L 6.30 21.20 A 1.50 1.50 0 0 1 4.80 19.70 L 4.80 19.50 A 1.50 1.50 0 0 1 6.30 18.00 Z M 8.00 18.70 Q 6.80 18.70 7.30 17.61 L 8.30 15.39 Q 8.80 14.30 9.55 13.36 L 10.58 12.08 Q 11.20 11.30 10.22 11.48 L 8.98 11.72 Q 8.00 11.90 7.23 11.26 L 6.52 10.67 Q 5.60 9.90 5.87 8.73 L 5.93 8.47 Q 6.20 7.30 7.36 6.52 L 9.50 5.10 Q 11.00 4.10 12.80 4.01 L 13.31 3.99 Q 15.20 3.90 16.55 5.25 L 16.85 5.55 Q 18.20 6.90 18.20 8.90 L 18.20 11.30 Q 18.20 13.10 17.88 14.87 L 17.41 17.52 Q 17.20 18.70 16.00 18.70 Z',
          fill: 'url(#gicon-chess-knight-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chess-knight-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chess-knight-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.30 18.00 L 17.70 18.00 A 1.50 1.50 0 0 1 19.20 19.50 L 19.20 19.70 A 1.50 1.50 0 0 1 17.70 21.20 L 6.30 21.20 A 1.50 1.50 0 0 1 4.80 19.70 L 4.80 19.50 A 1.50 1.50 0 0 1 6.30 18.00 Z M 8.00 18.70 Q 6.80 18.70 7.30 17.61 L 8.30 15.39 Q 8.80 14.30 9.55 13.36 L 10.58 12.08 Q 11.20 11.30 10.22 11.48 L 8.98 11.72 Q 8.00 11.90 7.23 11.26 L 6.52 10.67 Q 5.60 9.90 5.87 8.73 L 5.93 8.47 Q 6.20 7.30 7.36 6.52 L 9.50 5.10 Q 11.00 4.10 12.80 4.01 L 13.31 3.99 Q 15.20 3.90 16.55 5.25 L 16.85 5.55 Q 18.20 6.90 18.20 8.90 L 18.20 11.30 Q 18.20 13.10 17.88 14.87 L 17.41 17.52 Q 17.20 18.70 16.00 18.70 Z',
              fill: 'url(#gicon-chess-knight-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.40 18.00 Q 6.20 18.00 6.70 16.91 L 7.70 14.69 Q 8.20 13.60 8.95 12.66 L 9.98 11.38 Q 10.60 10.60 9.62 10.78 L 8.38 11.02 Q 7.40 11.20 6.63 10.56 L 5.92 9.97 Q 5.00 9.20 5.27 8.03 L 5.33 7.77 Q 5.60 6.60 6.76 5.82 L 8.90 4.40 Q 10.40 3.40 12.20 3.31 L 12.71 3.29 Q 14.60 3.20 15.95 4.55 L 16.25 4.85 Q 17.60 6.20 17.60 8.20 L 17.60 10.60 Q 17.60 12.40 17.28 14.17 L 16.81 16.82 Q 16.60 18.00 15.40 18.00 Z',
      fill: 'url(#gicon-chess-knight-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 18.00 Q 6.20 18.00 6.70 16.91 L 7.70 14.69 Q 8.20 13.60 8.95 12.66 L 9.98 11.38 Q 10.60 10.60 9.62 10.78 L 8.38 11.02 Q 7.40 11.20 6.63 10.56 L 5.92 9.97 Q 5.00 9.20 5.27 8.03 L 5.33 7.77 Q 5.60 6.60 6.76 5.82 L 8.90 4.40 Q 10.40 3.40 12.20 3.31 L 12.71 3.29 Q 14.60 3.20 15.95 4.55 L 16.25 4.85 Q 17.60 6.20 17.60 8.20 L 17.60 10.60 Q 17.60 12.40 17.28 14.17 L 16.81 16.82 Q 16.60 18.00 15.40 18.00 Z M 15.30 17.25 Q 15.97 17.25 16.09 16.59 L 16.63 13.59 Q 16.85 12.33 16.85 11.06 L 16.85 7.99 Q 16.85 6.51 15.81 5.47 L 15.35 5.01 Q 14.30 3.96 12.83 4.04 L 11.92 4.08 Q 10.64 4.14 9.58 4.85 L 6.99 6.57 Q 6.26 7.06 6.07 7.90 L 5.99 8.26 Q 5.83 8.92 6.35 9.35 L 7.24 10.09 Q 7.61 10.40 8.08 10.31 L 11.98 9.58 Q 12.45 9.49 12.15 9.86 L 9.27 13.47 Q 8.84 14.00 8.56 14.61 L 7.64 16.64 Q 7.36 17.25 8.04 17.25 Z',
      fill: 'url(#gicon-chess-knight-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.00 6.80 A 1.00 1.00 0 1 1 11.00 6.80 A 1.00 1.00 0 1 1 9.00 6.80 Z',
      fill: 'url(#gicon-chess-knight-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
