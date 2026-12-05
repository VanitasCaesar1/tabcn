import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'fish',
  name: 'Fish',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-fish-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-fish-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.69 13.53 Q 2.40 12.00 3.69 10.47 L 4.99 8.94 Q 6.80 6.80 9.60 6.80 L 10.80 6.80 Q 13.60 6.80 15.19 9.10 L 16.29 10.68 Q 17.20 12.00 16.29 13.32 L 15.19 14.90 Q 13.60 17.20 10.80 17.20 L 9.60 17.20 Q 6.80 17.20 4.99 15.06 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-fish-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.69 13.53 Q 2.40 12.00 3.69 10.47 L 4.99 8.94 Q 6.80 6.80 9.60 6.80 L 10.80 6.80 Q 13.60 6.80 15.19 9.10 L 16.29 10.68 Q 17.20 12.00 16.29 13.32 L 15.19 14.90 Q 13.60 17.20 10.80 17.20 L 9.60 17.20 Q 6.80 17.20 4.99 15.06 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fish-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 17.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fish-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fish-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 13.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fish-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.15,
      x2: 0,
      y2: 12.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-fish-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.19 12.61 Q 14.40 12.00 15.19 11.39 L 20.29 7.46 Q 21.40 6.60 20.96 7.93 L 19.85 11.24 Q 19.60 12.00 19.85 12.76 L 20.96 16.07 Q 21.40 17.40 20.29 16.54 Z M 10.46 6.70 Q 9.40 6.40 10.25 5.71 L 11.75 4.49 Q 12.60 3.80 12.88 4.86 L 13.32 6.54 Q 13.60 7.60 12.54 7.30 Z M 4.24 14.23 Q 2.95 12.70 4.24 11.17 L 5.54 9.64 Q 7.35 7.50 10.15 7.50 L 11.35 7.50 Q 14.15 7.50 15.74 9.80 L 16.84 11.38 Q 17.75 12.70 16.84 14.02 L 15.74 15.60 Q 14.15 17.90 11.35 17.90 L 10.15 17.90 Q 7.35 17.90 5.54 15.76 Z',
          fill: 'url(#gicon-fish-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-fish-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-fish-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 15.19 12.61 Q 14.40 12.00 15.19 11.39 L 20.29 7.46 Q 21.40 6.60 20.96 7.93 L 19.85 11.24 Q 19.60 12.00 19.85 12.76 L 20.96 16.07 Q 21.40 17.40 20.29 16.54 Z M 10.46 6.70 Q 9.40 6.40 10.25 5.71 L 11.75 4.49 Q 12.60 3.80 12.88 4.86 L 13.32 6.54 Q 13.60 7.60 12.54 7.30 Z M 4.24 14.23 Q 2.95 12.70 4.24 11.17 L 5.54 9.64 Q 7.35 7.50 10.15 7.50 L 11.35 7.50 Q 14.15 7.50 15.74 9.80 L 16.84 11.38 Q 17.75 12.70 16.84 14.02 L 15.74 15.60 Q 14.15 17.90 11.35 17.90 L 10.15 17.90 Q 7.35 17.90 5.54 15.76 Z',
              fill: 'url(#gicon-fish-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.69 13.53 Q 2.40 12.00 3.69 10.47 L 4.99 8.94 Q 6.80 6.80 9.60 6.80 L 10.80 6.80 Q 13.60 6.80 15.19 9.10 L 16.29 10.68 Q 17.20 12.00 16.29 13.32 L 15.19 14.90 Q 13.60 17.20 10.80 17.20 L 9.60 17.20 Q 6.80 17.20 4.99 15.06 Z',
      fill: 'url(#gicon-fish-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.69 13.53 Q 2.40 12.00 3.69 10.47 L 4.99 8.94 Q 6.80 6.80 9.60 6.80 L 10.80 6.80 Q 13.60 6.80 15.19 9.10 L 16.29 10.68 Q 17.20 12.00 16.29 13.32 L 15.19 14.90 Q 13.60 17.20 10.80 17.20 L 9.60 17.20 Q 6.80 17.20 4.99 15.06 Z M 5.68 14.71 Q 7.15 16.45 9.42 16.45 L 10.93 16.45 Q 13.21 16.45 14.50 14.58 L 15.68 12.88 Q 16.29 12.00 15.68 11.12 L 14.50 9.42 Q 13.21 7.55 10.93 7.55 L 9.42 7.55 Q 7.15 7.55 5.68 9.29 L 4.34 10.87 Q 3.38 12.00 4.34 13.13 Z',
      fill: 'url(#gicon-fish-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.55 11.40 A 1.25 1.25 0 1 1 8.05 11.40 A 1.25 1.25 0 1 1 5.55 11.40 Z',
      fill: 'url(#gicon-fish-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
