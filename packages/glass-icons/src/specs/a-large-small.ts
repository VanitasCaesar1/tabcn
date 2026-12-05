import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'a-large-small',
  name: 'A large small',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-a-large-small-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-a-large-small-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.50 18.20 Q 2.60 18.20 2.86 17.34 L 6.08 6.85 Q 6.40 5.80 7.50 5.80 L 8.30 5.80 Q 9.40 5.80 9.72 6.85 L 12.94 17.34 Q 13.20 18.20 12.30 18.20 L 11.20 18.20 Q 10.40 18.20 10.17 17.43 L 9.61 15.58 Q 9.50 15.20 9.10 15.20 L 6.70 15.20 Q 6.30 15.20 6.19 15.58 L 5.63 17.43 Q 5.40 18.20 4.60 18.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-a-large-small-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.50 18.20 Q 2.60 18.20 2.86 17.34 L 6.08 6.85 Q 6.40 5.80 7.50 5.80 L 8.30 5.80 Q 9.40 5.80 9.72 6.85 L 12.94 17.34 Q 13.20 18.20 12.30 18.20 L 11.20 18.20 Q 10.40 18.20 10.17 17.43 L 9.61 15.58 Q 9.50 15.20 9.10 15.20 L 6.70 15.20 Q 6.30 15.20 6.19 15.58 L 5.63 17.43 Q 5.40 18.20 4.60 18.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-a-large-small-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.5,
      x2: 0,
      y2: 18.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-a-large-small-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-a-large-small-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 13.49,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-a-large-small-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 13,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-a-large-small-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.10 18.90 Q 3.20 18.90 3.46 18.04 L 6.68 7.55 Q 7.00 6.50 8.10 6.50 L 8.90 6.50 Q 10.00 6.50 10.32 7.55 L 13.54 18.04 Q 13.80 18.90 12.90 18.90 L 11.80 18.90 Q 11.00 18.90 10.77 18.13 L 10.21 16.28 Q 10.10 15.90 9.70 15.90 L 7.30 15.90 Q 6.90 15.90 6.79 16.28 L 6.23 18.13 Q 6.00 18.90 5.20 18.90 Z M 14.70 18.20 Q 13.80 18.20 14.12 17.36 L 16.21 11.83 Q 16.60 10.80 17.68 10.80 L 17.92 10.80 Q 19.00 10.80 19.39 11.83 L 21.48 17.36 Q 21.80 18.20 20.90 18.20 L 20.40 18.20 Q 19.60 18.20 19.35 17.44 L 19.13 16.78 Q 19.00 16.40 18.60 16.40 L 17.00 16.40 Q 16.60 16.40 16.47 16.78 L 16.25 17.44 Q 16.00 18.20 15.20 18.20 Z',
          fill: 'url(#gicon-a-large-small-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-a-large-small-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-a-large-small-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.10 18.90 Q 3.20 18.90 3.46 18.04 L 6.68 7.55 Q 7.00 6.50 8.10 6.50 L 8.90 6.50 Q 10.00 6.50 10.32 7.55 L 13.54 18.04 Q 13.80 18.90 12.90 18.90 L 11.80 18.90 Q 11.00 18.90 10.77 18.13 L 10.21 16.28 Q 10.10 15.90 9.70 15.90 L 7.30 15.90 Q 6.90 15.90 6.79 16.28 L 6.23 18.13 Q 6.00 18.90 5.20 18.90 Z M 14.70 18.20 Q 13.80 18.20 14.12 17.36 L 16.21 11.83 Q 16.60 10.80 17.68 10.80 L 17.92 10.80 Q 19.00 10.80 19.39 11.83 L 21.48 17.36 Q 21.80 18.20 20.90 18.20 L 20.40 18.20 Q 19.60 18.20 19.35 17.44 L 19.13 16.78 Q 19.00 16.40 18.60 16.40 L 17.00 16.40 Q 16.60 16.40 16.47 16.78 L 16.25 17.44 Q 16.00 18.20 15.20 18.20 Z',
              fill: 'url(#gicon-a-large-small-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.50 18.20 Q 2.60 18.20 2.86 17.34 L 6.08 6.85 Q 6.40 5.80 7.50 5.80 L 8.30 5.80 Q 9.40 5.80 9.72 6.85 L 12.94 17.34 Q 13.20 18.20 12.30 18.20 L 11.20 18.20 Q 10.40 18.20 10.17 17.43 L 9.61 15.58 Q 9.50 15.20 9.10 15.20 L 6.70 15.20 Q 6.30 15.20 6.19 15.58 L 5.63 17.43 Q 5.40 18.20 4.60 18.20 Z',
      fill: 'url(#gicon-a-large-small-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.50 18.20 Q 2.60 18.20 2.86 17.34 L 6.08 6.85 Q 6.40 5.80 7.50 5.80 L 8.30 5.80 Q 9.40 5.80 9.72 6.85 L 12.94 17.34 Q 13.20 18.20 12.30 18.20 L 11.20 18.20 Q 10.40 18.20 10.17 17.43 L 9.61 15.58 Q 9.50 15.20 9.10 15.20 L 6.70 15.20 Q 6.30 15.20 6.19 15.58 L 5.63 17.43 Q 5.40 18.20 4.60 18.20 Z M 4.49 17.45 Q 4.84 17.45 4.94 17.11 L 5.64 14.79 Q 5.74 14.45 6.09 14.45 L 9.71 14.45 Q 10.06 14.45 10.16 14.79 L 10.86 17.11 Q 10.96 17.45 11.31 17.45 L 11.81 17.45 Q 12.19 17.45 12.08 17.09 L 9.01 7.10 Q 8.85 6.55 8.27 6.55 L 7.53 6.55 Q 6.95 6.55 6.79 7.10 L 3.72 17.09 Q 3.61 17.45 3.99 17.45 Z',
      fill: 'url(#gicon-a-large-small-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.79 9.58 Q 7.90 9.20 8.01 9.58 L 8.89 12.62 Q 9.00 13.00 8.60 13.00 L 7.20 13.00 Q 6.80 13.00 6.91 12.62 Z',
      fill: 'url(#gicon-a-large-small-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
