import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'swords',
  name: 'Swords',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-swords-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-swords-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 20.13 3.22 Q 21.00 3.00 20.84 3.89 L 20.56 5.51 Q 20.40 6.40 19.76 7.04 L 10.84 15.96 Q 10.20 16.60 9.56 15.96 L 8.24 14.64 Q 7.60 14.00 8.24 13.36 L 17.16 4.44 Q 17.80 3.80 18.67 3.58 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-swords-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 20.13 3.22 Q 21.00 3.00 20.84 3.89 L 20.56 5.51 Q 20.40 6.40 19.76 7.04 L 10.84 15.96 Q 10.20 16.60 9.56 15.96 L 8.24 14.64 Q 7.60 14.00 8.24 13.36 L 17.16 4.44 Q 17.80 3.80 18.67 3.58 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swords-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swords-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 16.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swords-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 11.43,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swords-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.6,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-swords-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.35 3.83 Q 3.00 3.00 3.89 3.16 L 5.51 3.44 Q 6.40 3.60 7.04 4.24 L 15.96 13.16 Q 16.60 13.80 15.96 14.44 L 15.04 15.36 Q 14.40 16.00 13.76 15.36 L 4.84 6.44 Q 4.20 5.80 3.85 4.97 Z M 12.69 16.69 L 17.09 12.29 A 1.00 1.00 0 0 1 18.51 13.71 L 14.11 18.11 A 1.00 1.00 0 0 1 12.69 16.69 Z M 16.81 14.79 L 20.41 18.39 A 1.15 1.15 0 0 1 18.79 20.01 L 15.19 16.41 A 1.15 1.15 0 0 1 16.81 14.79 Z M 18.45 19.60 A 1.55 1.55 0 1 1 21.55 19.60 A 1.55 1.55 0 1 1 18.45 19.60 Z M 20.63 3.92 Q 21.50 3.70 21.34 4.59 L 21.06 6.21 Q 20.90 7.10 20.26 7.74 L 11.34 16.66 Q 10.70 17.30 10.06 16.66 L 8.74 15.34 Q 8.10 14.70 8.74 14.06 L 17.66 5.14 Q 18.30 4.50 19.17 4.28 Z M 8.65 17.25 L 5.05 20.85 A 1.20 1.20 0 0 1 3.35 19.15 L 6.95 15.55 A 1.20 1.20 0 0 1 8.65 17.25 Z M 2.20 20.40 A 1.60 1.60 0 1 1 5.40 20.40 A 1.60 1.60 0 1 1 2.20 20.40 Z',
          fill: 'url(#gicon-swords-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-swords-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-swords-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.35 3.83 Q 3.00 3.00 3.89 3.16 L 5.51 3.44 Q 6.40 3.60 7.04 4.24 L 15.96 13.16 Q 16.60 13.80 15.96 14.44 L 15.04 15.36 Q 14.40 16.00 13.76 15.36 L 4.84 6.44 Q 4.20 5.80 3.85 4.97 Z M 12.69 16.69 L 17.09 12.29 A 1.00 1.00 0 0 1 18.51 13.71 L 14.11 18.11 A 1.00 1.00 0 0 1 12.69 16.69 Z M 16.81 14.79 L 20.41 18.39 A 1.15 1.15 0 0 1 18.79 20.01 L 15.19 16.41 A 1.15 1.15 0 0 1 16.81 14.79 Z M 18.45 19.60 A 1.55 1.55 0 1 1 21.55 19.60 A 1.55 1.55 0 1 1 18.45 19.60 Z M 20.63 3.92 Q 21.50 3.70 21.34 4.59 L 21.06 6.21 Q 20.90 7.10 20.26 7.74 L 11.34 16.66 Q 10.70 17.30 10.06 16.66 L 8.74 15.34 Q 8.10 14.70 8.74 14.06 L 17.66 5.14 Q 18.30 4.50 19.17 4.28 Z M 8.65 17.25 L 5.05 20.85 A 1.20 1.20 0 0 1 3.35 19.15 L 6.95 15.55 A 1.20 1.20 0 0 1 8.65 17.25 Z M 2.20 20.40 A 1.60 1.60 0 1 1 5.40 20.40 A 1.60 1.60 0 1 1 2.20 20.40 Z',
              fill: 'url(#gicon-swords-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 20.13 3.22 Q 21.00 3.00 20.84 3.89 L 20.56 5.51 Q 20.40 6.40 19.76 7.04 L 10.84 15.96 Q 10.20 16.60 9.56 15.96 L 8.24 14.64 Q 7.60 14.00 8.24 13.36 L 17.16 4.44 Q 17.80 3.80 18.67 3.58 Z',
      fill: 'url(#gicon-swords-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 20.13 3.22 Q 21.00 3.00 20.84 3.89 L 20.56 5.51 Q 20.40 6.40 19.76 7.04 L 10.84 15.96 Q 10.20 16.60 9.56 15.96 L 8.24 14.64 Q 7.60 14.00 8.24 13.36 L 17.16 4.44 Q 17.80 3.80 18.67 3.58 Z M 18.55 4.39 Q 18.18 4.48 17.92 4.74 L 8.93 13.73 Q 8.66 14.00 8.93 14.27 L 9.93 15.27 Q 10.20 15.54 10.47 15.27 L 19.44 6.30 Q 19.70 6.04 19.77 5.67 L 20.00 4.38 Q 20.06 4.01 19.70 4.10 Z',
      fill: 'url(#gicon-swords-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.16 13.24 Q 5.80 12.60 6.44 13.24 L 11.16 17.96 Q 11.80 18.60 11.16 19.24 L 10.84 19.56 Q 10.20 20.20 9.56 19.56 L 4.84 14.84 Q 4.20 14.20 4.84 13.56 Z',
      fill: 'url(#gicon-swords-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
