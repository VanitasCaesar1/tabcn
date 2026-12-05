import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'guitar',
  name: 'Guitar',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-guitar-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-guitar-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.30 13.95 Q 5.20 12.60 6.55 11.70 L 6.87 11.49 Q 8.20 10.60 9.55 10.96 L 9.85 11.04 Q 11.20 11.40 11.92 12.21 L 12.08 12.39 Q 12.80 13.20 13.06 14.58 L 13.13 14.96 Q 13.40 16.40 12.41 17.93 L 12.19 18.27 Q 11.20 19.80 9.22 20.34 L 8.78 20.46 Q 6.80 21.00 5.45 20.10 L 5.15 19.90 Q 3.80 19.00 3.53 17.47 L 3.47 17.13 Q 3.20 15.60 4.10 14.25 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-guitar-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.30 13.95 Q 5.20 12.60 6.55 11.70 L 6.87 11.49 Q 8.20 10.60 9.55 10.96 L 9.85 11.04 Q 11.20 11.40 11.92 12.21 L 12.08 12.39 Q 12.80 13.20 13.06 14.58 L 13.13 14.96 Q 13.40 16.40 12.41 17.93 L 12.19 18.27 Q 11.20 19.80 9.22 20.34 L 8.78 20.46 Q 6.80 21.00 5.45 20.10 L 5.15 19.90 Q 3.80 19.00 3.53 17.47 L 3.47 17.13 Q 3.20 15.60 4.10 14.25 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-guitar-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-guitar-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-guitar-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 17.05,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-guitar-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.6,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-guitar-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.65 11.45 L 17.65 4.45 A 1.35 1.35 0 0 1 19.55 6.35 L 12.55 13.35 A 1.35 1.35 0 0 1 10.65 11.45 Z M 17.51 4.71 Q 16.80 4.00 17.67 3.50 L 18.73 2.90 Q 19.60 2.40 20.31 3.11 L 20.89 3.69 Q 21.60 4.40 21.10 5.27 L 20.50 6.33 Q 20.00 7.20 19.29 6.49 Z M 4.90 14.65 Q 5.80 13.30 7.15 12.40 L 7.47 12.19 Q 8.80 11.30 10.15 11.66 L 10.45 11.74 Q 11.80 12.10 12.52 12.91 L 12.68 13.09 Q 13.40 13.90 13.66 15.28 L 13.73 15.66 Q 14.00 17.10 13.01 18.63 L 12.79 18.97 Q 11.80 20.50 9.82 21.04 L 9.38 21.16 Q 7.40 21.70 6.05 20.80 L 5.75 20.60 Q 4.40 19.70 4.13 18.17 L 4.07 17.83 Q 3.80 16.30 4.70 14.95 Z',
          fill: 'url(#gicon-guitar-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-guitar-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-guitar-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.65 11.45 L 17.65 4.45 A 1.35 1.35 0 0 1 19.55 6.35 L 12.55 13.35 A 1.35 1.35 0 0 1 10.65 11.45 Z M 17.51 4.71 Q 16.80 4.00 17.67 3.50 L 18.73 2.90 Q 19.60 2.40 20.31 3.11 L 20.89 3.69 Q 21.60 4.40 21.10 5.27 L 20.50 6.33 Q 20.00 7.20 19.29 6.49 Z M 4.90 14.65 Q 5.80 13.30 7.15 12.40 L 7.47 12.19 Q 8.80 11.30 10.15 11.66 L 10.45 11.74 Q 11.80 12.10 12.52 12.91 L 12.68 13.09 Q 13.40 13.90 13.66 15.28 L 13.73 15.66 Q 14.00 17.10 13.01 18.63 L 12.79 18.97 Q 11.80 20.50 9.82 21.04 L 9.38 21.16 Q 7.40 21.70 6.05 20.80 L 5.75 20.60 Q 4.40 19.70 4.13 18.17 L 4.07 17.83 Q 3.80 16.30 4.70 14.95 Z',
              fill: 'url(#gicon-guitar-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.30 13.95 Q 5.20 12.60 6.55 11.70 L 6.87 11.49 Q 8.20 10.60 9.55 10.96 L 9.85 11.04 Q 11.20 11.40 11.92 12.21 L 12.08 12.39 Q 12.80 13.20 13.06 14.58 L 13.13 14.96 Q 13.40 16.40 12.41 17.93 L 12.19 18.27 Q 11.20 19.80 9.22 20.34 L 8.78 20.46 Q 6.80 21.00 5.45 20.10 L 5.15 19.90 Q 3.80 19.00 3.53 17.47 L 3.47 17.13 Q 3.20 15.60 4.10 14.25 Z',
      fill: 'url(#gicon-guitar-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.30 13.95 Q 5.20 12.60 6.55 11.70 L 6.87 11.49 Q 8.20 10.60 9.55 10.96 L 9.85 11.04 Q 11.20 11.40 11.92 12.21 L 12.08 12.39 Q 12.80 13.20 13.06 14.58 L 13.13 14.96 Q 13.40 16.40 12.41 17.93 L 12.19 18.27 Q 11.20 19.80 9.22 20.34 L 8.78 20.46 Q 6.80 21.00 5.45 20.10 L 5.15 19.90 Q 3.80 19.00 3.53 17.47 L 3.47 17.13 Q 3.20 15.60 4.10 14.25 Z M 4.78 14.58 Q 3.99 15.77 4.21 17.02 L 4.26 17.30 Q 4.48 18.55 5.58 19.29 L 5.83 19.45 Q 6.93 20.19 8.64 19.72 L 9.02 19.62 Q 10.73 19.15 11.57 17.84 L 11.76 17.55 Q 12.61 16.24 12.38 15.03 L 12.26 14.40 Q 12.10 13.54 11.52 12.89 L 11.37 12.72 Q 10.79 12.07 9.94 11.84 L 9.37 11.69 Q 8.33 11.41 7.44 12.01 L 6.91 12.36 Q 5.74 13.14 4.95 14.32 Z',
      fill: 'url(#gicon-guitar-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 15.60 A 2.00 2.00 0 1 1 10.60 15.60 A 2.00 2.00 0 1 1 6.60 15.60 Z',
      fill: 'url(#gicon-guitar-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
