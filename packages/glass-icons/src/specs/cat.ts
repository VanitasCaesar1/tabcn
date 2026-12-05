import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cat',
  name: 'Cat',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cat-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cat-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.99 14.90 Q 4.20 11.80 5.28 9.46 L 5.59 8.78 Q 6.60 6.60 9.00 6.60 L 15.00 6.60 Q 17.40 6.60 18.41 8.78 L 18.72 9.46 Q 19.80 11.80 19.01 14.90 L 18.69 16.11 Q 17.80 19.60 14.20 19.60 L 9.80 19.60 Q 6.20 19.60 5.31 16.11 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cat-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.99 14.90 Q 4.20 11.80 5.28 9.46 L 5.59 8.78 Q 6.60 6.60 9.00 6.60 L 15.00 6.60 Q 17.40 6.60 18.41 8.78 L 18.72 9.46 Q 19.80 11.80 19.01 14.90 L 18.69 16.11 Q 17.80 19.60 14.20 19.60 L 9.80 19.60 Q 6.20 19.60 5.31 16.11 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cat-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 20.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cat-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cat-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 14.66,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cat-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.8,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cat-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.23 9.99 Q 4.20 10.60 4.33 9.41 L 4.87 4.19 Q 5.00 3.00 5.99 3.67 L 9.61 6.13 Q 10.60 6.80 9.57 7.41 Z M 18.77 9.99 Q 19.80 10.60 19.67 9.41 L 19.13 4.19 Q 19.00 3.00 18.01 3.67 L 14.39 6.13 Q 13.40 6.80 14.43 7.41 Z M 5.54 15.60 Q 4.75 12.50 5.83 10.16 L 6.14 9.48 Q 7.15 7.30 9.55 7.30 L 15.55 7.30 Q 17.95 7.30 18.96 9.48 L 19.27 10.16 Q 20.35 12.50 19.56 15.60 L 19.24 16.81 Q 18.35 20.30 14.75 20.30 L 10.35 20.30 Q 6.75 20.30 5.86 16.81 Z',
          fill: 'url(#gicon-cat-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cat-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cat-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.23 9.99 Q 4.20 10.60 4.33 9.41 L 4.87 4.19 Q 5.00 3.00 5.99 3.67 L 9.61 6.13 Q 10.60 6.80 9.57 7.41 Z M 18.77 9.99 Q 19.80 10.60 19.67 9.41 L 19.13 4.19 Q 19.00 3.00 18.01 3.67 L 14.39 6.13 Q 13.40 6.80 14.43 7.41 Z M 5.54 15.60 Q 4.75 12.50 5.83 10.16 L 6.14 9.48 Q 7.15 7.30 9.55 7.30 L 15.55 7.30 Q 17.95 7.30 18.96 9.48 L 19.27 10.16 Q 20.35 12.50 19.56 15.60 L 19.24 16.81 Q 18.35 20.30 14.75 20.30 L 10.35 20.30 Q 6.75 20.30 5.86 16.81 Z',
              fill: 'url(#gicon-cat-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.99 14.90 Q 4.20 11.80 5.28 9.46 L 5.59 8.78 Q 6.60 6.60 9.00 6.60 L 15.00 6.60 Q 17.40 6.60 18.41 8.78 L 18.72 9.46 Q 19.80 11.80 19.01 14.90 L 18.69 16.11 Q 17.80 19.60 14.20 19.60 L 9.80 19.60 Q 6.20 19.60 5.31 16.11 Z',
      fill: 'url(#gicon-cat-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.99 14.90 Q 4.20 11.80 5.28 9.46 L 5.59 8.78 Q 6.60 6.60 9.00 6.60 L 15.00 6.60 Q 17.40 6.60 18.41 8.78 L 18.72 9.46 Q 19.80 11.80 19.01 14.90 L 18.69 16.11 Q 17.80 19.60 14.20 19.60 L 9.80 19.60 Q 6.20 19.60 5.31 16.11 Z M 6.02 15.87 Q 6.78 18.85 9.86 18.85 L 14.14 18.85 Q 17.22 18.85 17.98 15.87 L 18.34 14.46 Q 19.01 11.87 18.07 9.84 L 17.71 9.05 Q 16.92 7.35 15.05 7.35 L 8.95 7.35 Q 7.08 7.35 6.29 9.05 L 5.93 9.84 Q 4.99 11.87 5.66 14.46 Z',
      fill: 'url(#gicon-cat-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 12.00 A 1.20 1.20 0 1 1 10.00 12.00 A 1.20 1.20 0 1 1 7.60 12.00 Z M 14.00 12.00 A 1.20 1.20 0 1 1 16.40 12.00 A 1.20 1.20 0 1 1 14.00 12.00 Z M 11.03 15.55 Q 10.60 15.00 11.30 15.00 L 12.70 15.00 Q 13.40 15.00 12.97 15.55 L 12.43 16.25 Q 12.00 16.80 11.57 16.25 Z',
      fill: 'url(#gicon-cat-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
