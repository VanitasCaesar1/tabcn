import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'football',
  name: 'Football',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-football-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-football-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 17.19 4.97 Q 18.50 5.50 19.03 6.81 L 19.15 7.10 Q 19.68 8.42 19.29 10.16 L 19.20 10.55 Q 18.80 12.30 17.59 14.01 L 17.32 14.39 Q 16.10 16.10 14.39 17.32 L 14.01 17.59 Q 12.30 18.80 10.55 19.20 L 10.16 19.29 Q 8.42 19.68 7.10 19.15 L 6.81 19.03 Q 5.50 18.50 4.97 17.19 L 4.85 16.90 Q 4.32 15.58 4.71 13.84 L 4.80 13.45 Q 5.20 11.70 6.41 9.99 L 6.68 9.61 Q 7.90 7.90 9.61 6.68 L 9.99 6.41 Q 11.70 5.20 13.45 4.80 L 13.84 4.71 Q 15.58 4.32 16.90 4.85 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-football-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 17.19 4.97 Q 18.50 5.50 19.03 6.81 L 19.15 7.10 Q 19.68 8.42 19.29 10.16 L 19.20 10.55 Q 18.80 12.30 17.59 14.01 L 17.32 14.39 Q 16.10 16.10 14.39 17.32 L 14.01 17.59 Q 12.30 18.80 10.55 19.20 L 10.16 19.29 Q 8.42 19.68 7.10 19.15 L 6.81 19.03 Q 5.50 18.50 4.97 17.19 L 4.85 16.90 Q 4.32 15.58 4.71 13.84 L 4.80 13.45 Q 5.20 11.70 6.41 9.99 L 6.68 9.61 Q 7.90 7.90 9.61 6.68 L 9.99 6.41 Q 11.70 5.20 13.45 4.80 L 13.84 4.71 Q 15.58 4.32 16.90 4.85 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-football-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-football-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.32,
      x2: 0,
      y2: 19.68,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-football-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.32,
      x2: 0,
      y2: 13.84,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-football-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-football-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 17.79 5.67 Q 19.10 6.20 19.63 7.51 L 19.75 7.80 Q 20.28 9.12 19.89 10.86 L 19.80 11.25 Q 19.40 13.00 18.19 14.71 L 17.92 15.09 Q 16.70 16.80 14.99 18.02 L 14.61 18.29 Q 12.90 19.50 11.15 19.90 L 10.76 19.99 Q 9.02 20.38 7.70 19.85 L 7.41 19.73 Q 6.10 19.20 5.57 17.89 L 5.45 17.60 Q 4.92 16.28 5.31 14.54 L 5.40 14.15 Q 5.80 12.40 7.01 10.69 L 7.28 10.31 Q 8.50 8.60 10.21 7.38 L 10.59 7.11 Q 12.30 5.90 14.05 5.50 L 14.44 5.41 Q 16.18 5.02 17.50 5.55 Z',
          fill: 'url(#gicon-football-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-football-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-football-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 17.79 5.67 Q 19.10 6.20 19.63 7.51 L 19.75 7.80 Q 20.28 9.12 19.89 10.86 L 19.80 11.25 Q 19.40 13.00 18.19 14.71 L 17.92 15.09 Q 16.70 16.80 14.99 18.02 L 14.61 18.29 Q 12.90 19.50 11.15 19.90 L 10.76 19.99 Q 9.02 20.38 7.70 19.85 L 7.41 19.73 Q 6.10 19.20 5.57 17.89 L 5.45 17.60 Q 4.92 16.28 5.31 14.54 L 5.40 14.15 Q 5.80 12.40 7.01 10.69 L 7.28 10.31 Q 8.50 8.60 10.21 7.38 L 10.59 7.11 Q 12.30 5.90 14.05 5.50 L 14.44 5.41 Q 16.18 5.02 17.50 5.55 Z',
              fill: 'url(#gicon-football-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 17.19 4.97 Q 18.50 5.50 19.03 6.81 L 19.15 7.10 Q 19.68 8.42 19.29 10.16 L 19.20 10.55 Q 18.80 12.30 17.59 14.01 L 17.32 14.39 Q 16.10 16.10 14.39 17.32 L 14.01 17.59 Q 12.30 18.80 10.55 19.20 L 10.16 19.29 Q 8.42 19.68 7.10 19.15 L 6.81 19.03 Q 5.50 18.50 4.97 17.19 L 4.85 16.90 Q 4.32 15.58 4.71 13.84 L 4.80 13.45 Q 5.20 11.70 6.41 9.99 L 6.68 9.61 Q 7.90 7.90 9.61 6.68 L 9.99 6.41 Q 11.70 5.20 13.45 4.80 L 13.84 4.71 Q 15.58 4.32 16.90 4.85 Z',
      fill: 'url(#gicon-football-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.19 4.97 Q 18.50 5.50 19.03 6.81 L 19.15 7.10 Q 19.68 8.42 19.29 10.16 L 19.20 10.55 Q 18.80 12.30 17.59 14.01 L 17.32 14.39 Q 16.10 16.10 14.39 17.32 L 14.01 17.59 Q 12.30 18.80 10.55 19.20 L 10.16 19.29 Q 8.42 19.68 7.10 19.15 L 6.81 19.03 Q 5.50 18.50 4.97 17.19 L 4.85 16.90 Q 4.32 15.58 4.71 13.84 L 4.80 13.45 Q 5.20 11.70 6.41 9.99 L 6.68 9.61 Q 7.90 7.90 9.61 6.68 L 9.99 6.41 Q 11.70 5.20 13.45 4.80 L 13.84 4.71 Q 15.58 4.32 16.90 4.85 Z M 16.60 5.54 Q 15.52 5.10 13.94 5.46 L 13.59 5.54 Q 12.01 5.89 10.49 6.98 L 9.97 7.35 Q 8.44 8.44 7.35 9.97 L 6.98 10.49 Q 5.89 12.01 5.54 13.59 L 5.46 13.94 Q 5.10 15.52 5.54 16.60 L 5.63 16.84 Q 6.07 17.93 7.16 18.37 L 7.40 18.46 Q 8.48 18.90 10.06 18.54 L 10.41 18.46 Q 11.99 18.11 13.51 17.02 L 14.03 16.65 Q 15.56 15.56 16.65 14.03 L 17.02 13.51 Q 18.11 11.99 18.46 10.41 L 18.54 10.06 Q 18.90 8.48 18.46 7.40 L 18.37 7.16 Q 17.93 6.07 16.84 5.63 Z',
      fill: 'url(#gicon-football-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.87 15.07 L 15.07 7.87 A 0.75 0.75 0 0 1 16.13 8.93 L 8.93 16.13 A 0.75 0.75 0 0 1 7.87 15.07 Z M 9.86 12.14 L 11.86 14.14 A 0.65 0.65 0 0 1 10.94 15.06 L 8.94 13.06 A 0.65 0.65 0 0 1 9.86 12.14 Z M 11.66 10.34 L 13.66 12.34 A 0.65 0.65 0 0 1 12.74 13.26 L 10.74 11.26 A 0.65 0.65 0 0 1 11.66 10.34 Z M 13.46 8.54 L 15.46 10.54 A 0.65 0.65 0 0 1 14.54 11.46 L 12.54 9.46 A 0.65 0.65 0 0 1 13.46 8.54 Z',
      fill: 'url(#gicon-football-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
