import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bird',
  name: 'Bird',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bird-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bird-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.50 16.57 Q 5.60 15.40 6.47 13.16 L 8.71 7.40 Q 9.80 4.60 12.77 4.69 L 13.43 4.71 Q 16.40 4.80 17.35 7.65 L 17.78 8.93 Q 18.60 11.40 17.52 13.77 L 16.84 15.27 Q 15.60 18.00 12.60 18.00 L 10.20 18.00 Q 7.60 18.00 6.70 16.83 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bird-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.50 16.57 Q 5.60 15.40 6.47 13.16 L 8.71 7.40 Q 9.80 4.60 12.77 4.69 L 13.43 4.71 Q 16.40 4.80 17.35 7.65 L 17.78 8.93 Q 18.60 11.40 17.52 13.77 L 16.84 15.27 Q 15.60 18.00 12.60 18.00 L 10.20 18.00 Q 7.60 18.00 6.70 16.83 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bird-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bird-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bird-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 12.91,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bird-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.05,
      x2: 0,
      y2: 9.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bird-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.64 9.04 Q 14.00 8.40 14.89 8.24 L 19.91 7.36 Q 20.80 7.20 20.23 7.90 L 17.77 10.90 Q 17.20 11.60 16.56 10.96 Z M 3.70 17.73 Q 2.60 17.80 3.50 17.17 L 7.10 14.63 Q 8.00 14.00 8.31 15.06 L 8.69 16.34 Q 9.00 17.40 7.90 17.47 Z M 9.80 17.40 L 9.80 21.40 A 1.00 1.00 0 0 0 11.80 21.40 L 11.80 17.40 A 1.00 1.00 0 0 0 9.80 17.40 Z M 13.20 17.40 L 13.20 21.40 A 1.00 1.00 0 0 0 15.20 21.40 L 15.20 17.40 A 1.00 1.00 0 0 0 13.20 17.40 Z M 7.05 17.22 Q 6.15 16.05 7.02 13.81 L 9.26 8.05 Q 10.35 5.25 13.32 5.34 L 13.98 5.36 Q 16.95 5.45 17.90 8.30 L 18.33 9.58 Q 19.15 12.05 18.07 14.42 L 17.39 15.92 Q 16.15 18.65 13.15 18.65 L 10.75 18.65 Q 8.15 18.65 7.25 17.48 Z',
          fill: 'url(#gicon-bird-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bird-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bird-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.64 9.04 Q 14.00 8.40 14.89 8.24 L 19.91 7.36 Q 20.80 7.20 20.23 7.90 L 17.77 10.90 Q 17.20 11.60 16.56 10.96 Z M 3.70 17.73 Q 2.60 17.80 3.50 17.17 L 7.10 14.63 Q 8.00 14.00 8.31 15.06 L 8.69 16.34 Q 9.00 17.40 7.90 17.47 Z M 9.80 17.40 L 9.80 21.40 A 1.00 1.00 0 0 0 11.80 21.40 L 11.80 17.40 A 1.00 1.00 0 0 0 9.80 17.40 Z M 13.20 17.40 L 13.20 21.40 A 1.00 1.00 0 0 0 15.20 21.40 L 15.20 17.40 A 1.00 1.00 0 0 0 13.20 17.40 Z M 7.05 17.22 Q 6.15 16.05 7.02 13.81 L 9.26 8.05 Q 10.35 5.25 13.32 5.34 L 13.98 5.36 Q 16.95 5.45 17.90 8.30 L 18.33 9.58 Q 19.15 12.05 18.07 14.42 L 17.39 15.92 Q 16.15 18.65 13.15 18.65 L 10.75 18.65 Q 8.15 18.65 7.25 17.48 Z',
              fill: 'url(#gicon-bird-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.50 16.57 Q 5.60 15.40 6.47 13.16 L 8.71 7.40 Q 9.80 4.60 12.77 4.69 L 13.43 4.71 Q 16.40 4.80 17.35 7.65 L 17.78 8.93 Q 18.60 11.40 17.52 13.77 L 16.84 15.27 Q 15.60 18.00 12.60 18.00 L 10.20 18.00 Q 7.60 18.00 6.70 16.83 Z',
      fill: 'url(#gicon-bird-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.50 16.57 Q 5.60 15.40 6.47 13.16 L 8.71 7.40 Q 9.80 4.60 12.77 4.69 L 13.43 4.71 Q 16.40 4.80 17.35 7.65 L 17.78 8.93 Q 18.60 11.40 17.52 13.77 L 16.84 15.27 Q 15.60 18.00 12.60 18.00 L 10.20 18.00 Q 7.60 18.00 6.70 16.83 Z M 7.29 16.36 Q 7.97 17.25 10.04 17.25 L 12.64 17.25 Q 15.12 17.25 16.14 15.00 L 16.94 13.25 Q 17.80 11.36 17.14 9.39 L 16.64 7.88 Q 15.85 5.53 13.38 5.46 L 12.78 5.44 Q 10.31 5.37 9.41 7.67 L 7.13 13.53 Q 6.45 15.28 7.13 16.17 Z',
      fill: 'url(#gicon-bird-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.25 8.20 A 1.15 1.15 0 1 1 15.55 8.20 A 1.15 1.15 0 1 1 13.25 8.20 Z',
      fill: 'url(#gicon-bird-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
