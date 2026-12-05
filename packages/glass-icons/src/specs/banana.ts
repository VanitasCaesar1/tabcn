import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'banana',
  name: 'Banana',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-banana-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-banana-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 18.80 3.80 Q 19.80 3.80 20.00 4.78 L 20.64 7.84 Q 21.00 9.60 20.33 11.27 L 19.42 13.56 Q 18.60 15.60 16.84 16.92 L 14.92 18.36 Q 13.00 19.80 10.62 20.07 L 8.19 20.35 Q 6.00 20.60 4.83 19.43 L 4.32 18.92 Q 3.40 18.00 4.59 17.49 L 6.31 16.75 Q 7.60 16.20 8.83 15.52 L 12.00 13.77 Q 13.40 13.00 14.22 11.62 L 15.78 8.98 Q 16.60 7.60 16.85 6.02 L 17.04 4.79 Q 17.20 3.80 18.20 3.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-banana-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 18.80 3.80 Q 19.80 3.80 20.00 4.78 L 20.64 7.84 Q 21.00 9.60 20.33 11.27 L 19.42 13.56 Q 18.60 15.60 16.84 16.92 L 14.92 18.36 Q 13.00 19.80 10.62 20.07 L 8.19 20.35 Q 6.00 20.60 4.83 19.43 L 4.32 18.92 Q 3.40 18.00 4.59 17.49 L 6.31 16.75 Q 7.60 16.20 8.83 15.52 L 12.00 13.77 Q 13.40 13.00 14.22 11.62 L 15.78 8.98 Q 16.60 7.60 16.85 6.02 L 17.04 4.79 Q 17.20 3.80 18.20 3.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-banana-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-banana-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-banana-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 14.22,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-banana-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.10 2.40 L 19.10 2.40 A 1.10 1.10 0 0 1 20.20 3.50 L 20.20 4.10 A 1.10 1.10 0 0 1 19.10 5.20 L 18.10 5.20 A 1.10 1.10 0 0 1 17.00 4.10 L 17.00 3.50 A 1.10 1.10 0 0 1 18.10 2.40 Z M 19.45 4.55 Q 20.45 4.55 20.65 5.53 L 21.29 8.59 Q 21.65 10.35 20.98 12.02 L 20.07 14.31 Q 19.25 16.35 17.49 17.67 L 15.57 19.11 Q 13.65 20.55 11.27 20.82 L 8.84 21.10 Q 6.65 21.35 5.48 20.18 L 4.97 19.67 Q 4.05 18.75 5.24 18.24 L 6.96 17.50 Q 8.25 16.95 9.48 16.27 L 12.65 14.52 Q 14.05 13.75 14.87 12.37 L 16.43 9.73 Q 17.25 8.35 17.50 6.77 L 17.69 5.54 Q 17.85 4.55 18.85 4.55 Z',
          fill: 'url(#gicon-banana-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-banana-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-banana-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 18.10 2.40 L 19.10 2.40 A 1.10 1.10 0 0 1 20.20 3.50 L 20.20 4.10 A 1.10 1.10 0 0 1 19.10 5.20 L 18.10 5.20 A 1.10 1.10 0 0 1 17.00 4.10 L 17.00 3.50 A 1.10 1.10 0 0 1 18.10 2.40 Z M 19.45 4.55 Q 20.45 4.55 20.65 5.53 L 21.29 8.59 Q 21.65 10.35 20.98 12.02 L 20.07 14.31 Q 19.25 16.35 17.49 17.67 L 15.57 19.11 Q 13.65 20.55 11.27 20.82 L 8.84 21.10 Q 6.65 21.35 5.48 20.18 L 4.97 19.67 Q 4.05 18.75 5.24 18.24 L 6.96 17.50 Q 8.25 16.95 9.48 16.27 L 12.65 14.52 Q 14.05 13.75 14.87 12.37 L 16.43 9.73 Q 17.25 8.35 17.50 6.77 L 17.69 5.54 Q 17.85 4.55 18.85 4.55 Z',
              fill: 'url(#gicon-banana-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 18.80 3.80 Q 19.80 3.80 20.00 4.78 L 20.64 7.84 Q 21.00 9.60 20.33 11.27 L 19.42 13.56 Q 18.60 15.60 16.84 16.92 L 14.92 18.36 Q 13.00 19.80 10.62 20.07 L 8.19 20.35 Q 6.00 20.60 4.83 19.43 L 4.32 18.92 Q 3.40 18.00 4.59 17.49 L 6.31 16.75 Q 7.60 16.20 8.83 15.52 L 12.00 13.77 Q 13.40 13.00 14.22 11.62 L 15.78 8.98 Q 16.60 7.60 16.85 6.02 L 17.04 4.79 Q 17.20 3.80 18.20 3.80 Z',
      fill: 'url(#gicon-banana-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.80 3.80 Q 19.80 3.80 20.00 4.78 L 20.64 7.84 Q 21.00 9.60 20.33 11.27 L 19.42 13.56 Q 18.60 15.60 16.84 16.92 L 14.92 18.36 Q 13.00 19.80 10.62 20.07 L 8.19 20.35 Q 6.00 20.60 4.83 19.43 L 4.32 18.92 Q 3.40 18.00 4.59 17.49 L 6.31 16.75 Q 7.60 16.20 8.83 15.52 L 12.00 13.77 Q 13.40 13.00 14.22 11.62 L 15.78 8.98 Q 16.60 7.60 16.85 6.02 L 17.04 4.79 Q 17.20 3.80 18.20 3.80 Z M 18.32 4.55 Q 17.84 4.55 17.77 5.02 L 17.49 6.80 Q 17.32 7.86 16.77 8.78 L 14.49 12.63 Q 13.94 13.56 13.00 14.08 L 8.70 16.45 Q 7.93 16.87 7.13 17.22 L 5.43 17.95 Q 4.71 18.25 5.26 18.80 L 5.57 19.11 Q 6.27 19.81 7.94 19.62 L 10.85 19.29 Q 12.71 19.08 14.21 17.95 L 16.64 16.13 Q 17.98 15.13 18.60 13.57 L 19.75 10.71 Q 20.22 9.53 19.96 8.28 L 19.29 5.02 Q 19.19 4.55 18.71 4.55 Z',
      fill: 'url(#gicon-banana-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
