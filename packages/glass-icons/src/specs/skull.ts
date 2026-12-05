import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'skull',
  name: 'Skull',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-skull-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-skull-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.66 3.54 Q 12.00 3.00 14.34 3.54 L 14.86 3.66 Q 17.20 4.20 18.28 6.27 L 18.52 6.73 Q 19.60 8.80 19.51 10.96 L 19.49 11.44 Q 19.40 13.60 17.96 14.86 L 17.25 15.48 Q 16.20 16.40 16.00 17.79 L 15.81 19.12 Q 15.60 20.60 14.10 20.60 L 9.90 20.60 Q 8.40 20.60 8.19 19.12 L 8.00 17.79 Q 7.80 16.40 6.75 15.48 L 6.04 14.86 Q 4.60 13.60 4.51 11.44 L 4.49 10.96 Q 4.40 8.80 5.48 6.73 L 5.72 6.27 Q 6.80 4.20 9.14 3.66 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-skull-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.66 3.54 Q 12.00 3.00 14.34 3.54 L 14.86 3.66 Q 17.20 4.20 18.28 6.27 L 18.52 6.73 Q 19.60 8.80 19.51 10.96 L 19.49 11.44 Q 19.40 13.60 17.96 14.86 L 17.25 15.48 Q 16.20 16.40 16.00 17.79 L 15.81 19.12 Q 15.60 20.60 14.10 20.60 L 9.90 20.60 Q 8.40 20.60 8.19 19.12 L 8.00 17.79 Q 7.80 16.40 6.75 15.48 L 6.04 14.86 Q 4.60 13.60 4.51 11.44 L 4.49 10.96 Q 4.40 8.80 5.48 6.73 L 5.72 6.27 Q 6.80 4.20 9.14 3.66 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skull-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.7,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skull-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skull-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13.91,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skull-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.55,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-skull-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.31 4.24 Q 12.65 3.70 14.99 4.24 L 15.51 4.36 Q 17.85 4.90 18.93 6.97 L 19.17 7.43 Q 20.25 9.50 20.16 11.66 L 20.14 12.14 Q 20.05 14.30 18.61 15.56 L 17.90 16.18 Q 16.85 17.10 16.65 18.49 L 16.46 19.82 Q 16.25 21.30 14.75 21.30 L 10.55 21.30 Q 9.05 21.30 8.84 19.82 L 8.65 18.49 Q 8.45 17.10 7.40 16.18 L 6.69 15.56 Q 5.25 14.30 5.16 12.14 L 5.14 11.66 Q 5.05 9.50 6.13 7.43 L 6.37 6.97 Q 7.45 4.90 9.79 4.36 Z',
          fill: 'url(#gicon-skull-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-skull-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-skull-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.31 4.24 Q 12.65 3.70 14.99 4.24 L 15.51 4.36 Q 17.85 4.90 18.93 6.97 L 19.17 7.43 Q 20.25 9.50 20.16 11.66 L 20.14 12.14 Q 20.05 14.30 18.61 15.56 L 17.90 16.18 Q 16.85 17.10 16.65 18.49 L 16.46 19.82 Q 16.25 21.30 14.75 21.30 L 10.55 21.30 Q 9.05 21.30 8.84 19.82 L 8.65 18.49 Q 8.45 17.10 7.40 16.18 L 6.69 15.56 Q 5.25 14.30 5.16 12.14 L 5.14 11.66 Q 5.05 9.50 6.13 7.43 L 6.37 6.97 Q 7.45 4.90 9.79 4.36 Z',
              fill: 'url(#gicon-skull-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.66 3.54 Q 12.00 3.00 14.34 3.54 L 14.86 3.66 Q 17.20 4.20 18.28 6.27 L 18.52 6.73 Q 19.60 8.80 19.51 10.96 L 19.49 11.44 Q 19.40 13.60 17.96 14.86 L 17.25 15.48 Q 16.20 16.40 16.00 17.79 L 15.81 19.12 Q 15.60 20.60 14.10 20.60 L 9.90 20.60 Q 8.40 20.60 8.19 19.12 L 8.00 17.79 Q 7.80 16.40 6.75 15.48 L 6.04 14.86 Q 4.60 13.60 4.51 11.44 L 4.49 10.96 Q 4.40 8.80 5.48 6.73 L 5.72 6.27 Q 6.80 4.20 9.14 3.66 Z',
      fill: 'url(#gicon-skull-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.66 3.54 Q 12.00 3.00 14.34 3.54 L 14.86 3.66 Q 17.20 4.20 18.28 6.27 L 18.52 6.73 Q 19.60 8.80 19.51 10.96 L 19.49 11.44 Q 19.40 13.60 17.96 14.86 L 17.25 15.48 Q 16.20 16.40 16.00 17.79 L 15.81 19.12 Q 15.60 20.60 14.10 20.60 L 9.90 20.60 Q 8.40 20.60 8.19 19.12 L 8.00 17.79 Q 7.80 16.40 6.75 15.48 L 6.04 14.86 Q 4.60 13.60 4.51 11.44 L 4.49 10.96 Q 4.40 8.80 5.48 6.73 L 5.72 6.27 Q 6.80 4.20 9.14 3.66 Z M 9.33 4.39 Q 7.31 4.85 6.35 6.69 L 6.03 7.31 Q 5.16 8.97 5.24 10.84 L 5.27 11.57 Q 5.34 13.25 6.60 14.35 L 7.84 15.44 Q 8.50 16.02 8.63 16.88 L 8.91 18.88 Q 9.05 19.85 10.03 19.85 L 13.97 19.85 Q 14.95 19.85 15.09 18.88 L 15.37 16.88 Q 15.50 16.02 16.16 15.44 L 17.40 14.35 Q 18.66 13.25 18.73 11.57 L 18.76 10.84 Q 18.84 8.97 17.97 7.31 L 17.65 6.69 Q 16.69 4.85 14.67 4.39 L 14.11 4.26 Q 12.00 3.77 9.89 4.26 Z',
      fill: 'url(#gicon-skull-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.75 11.40 A 1.85 1.85 0 1 1 10.45 11.40 A 1.85 1.85 0 1 1 6.75 11.40 Z M 13.55 11.40 A 1.85 1.85 0 1 1 17.25 11.40 A 1.85 1.85 0 1 1 13.55 11.40 Z M 11.72 13.47 Q 12.00 13.00 12.28 13.47 L 13.02 14.73 Q 13.30 15.20 12.75 15.20 L 11.25 15.20 Q 10.70 15.20 10.98 14.73 Z M 10.25 17.60 L 10.30 17.60 A 0.65 0.65 0 0 1 10.95 18.25 L 10.95 19.95 A 0.65 0.65 0 0 1 10.30 20.60 L 10.25 20.60 A 0.65 0.65 0 0 1 9.60 19.95 L 9.60 18.25 A 0.65 0.65 0 0 1 10.25 17.60 Z M 13.70 17.60 L 13.75 17.60 A 0.65 0.65 0 0 1 14.40 18.25 L 14.40 19.95 A 0.65 0.65 0 0 1 13.75 20.60 L 13.70 20.60 A 0.65 0.65 0 0 1 13.05 19.95 L 13.05 18.25 A 0.65 0.65 0 0 1 13.70 17.60 Z',
      fill: 'url(#gicon-skull-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
