import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'spell-check',
  name: 'Spell check',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-spell-check-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-spell-check-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.10 14.20 Q 4.20 14.20 4.47 13.34 L 7.26 4.65 Q 7.60 3.60 8.70 3.60 L 9.30 3.60 Q 10.40 3.60 10.74 4.65 L 13.53 13.34 Q 13.80 14.20 12.90 14.20 L 11.80 14.20 Q 11.00 14.20 10.78 13.43 L 10.41 12.18 Q 10.30 11.80 9.90 11.80 L 8.10 11.80 Q 7.70 11.80 7.59 12.18 L 7.22 13.43 Q 7.00 14.20 6.20 14.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-spell-check-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.10 14.20 Q 4.20 14.20 4.47 13.34 L 7.26 4.65 Q 7.60 3.60 8.70 3.60 L 9.30 3.60 Q 10.40 3.60 10.74 4.65 L 13.53 13.34 Q 13.80 14.20 12.90 14.20 L 11.80 14.20 Q 11.00 14.20 10.78 13.43 L 10.41 12.18 Q 10.30 11.80 9.90 11.80 L 8.10 11.80 Q 7.70 11.80 7.59 12.18 L 7.22 13.43 Q 7.00 14.20 6.20 14.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spell-check-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spell-check-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spell-check-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 10.17,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spell-check-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 9.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-spell-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.70 14.90 Q 4.80 14.90 5.07 14.04 L 7.86 5.35 Q 8.20 4.30 9.30 4.30 L 9.90 4.30 Q 11.00 4.30 11.34 5.35 L 14.13 14.04 Q 14.40 14.90 13.50 14.90 L 12.40 14.90 Q 11.60 14.90 11.38 14.13 L 11.01 12.88 Q 10.90 12.50 10.50 12.50 L 8.70 12.50 Q 8.30 12.50 8.19 12.88 L 7.82 14.13 Q 7.60 14.90 6.80 14.90 Z M 12.34 16.30 L 14.28 18.25 L 18.20 13.97 A 0.85 0.85 0 0 1 19.45 15.12 L 14.85 20.14 Q 14.33 20.71 13.79 20.17 L 11.13 17.51 A 0.85 0.85 0 0 1 12.34 16.30 Z',
          fill: 'url(#gicon-spell-check-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-spell-check-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-spell-check-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.70 14.90 Q 4.80 14.90 5.07 14.04 L 7.86 5.35 Q 8.20 4.30 9.30 4.30 L 9.90 4.30 Q 11.00 4.30 11.34 5.35 L 14.13 14.04 Q 14.40 14.90 13.50 14.90 L 12.40 14.90 Q 11.60 14.90 11.38 14.13 L 11.01 12.88 Q 10.90 12.50 10.50 12.50 L 8.70 12.50 Q 8.30 12.50 8.19 12.88 L 7.82 14.13 Q 7.60 14.90 6.80 14.90 Z M 12.34 16.30 L 14.28 18.25 L 18.20 13.97 A 0.85 0.85 0 0 1 19.45 15.12 L 14.85 20.14 Q 14.33 20.71 13.79 20.17 L 11.13 17.51 A 0.85 0.85 0 0 1 12.34 16.30 Z',
              fill: 'url(#gicon-spell-check-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.10 14.20 Q 4.20 14.20 4.47 13.34 L 7.26 4.65 Q 7.60 3.60 8.70 3.60 L 9.30 3.60 Q 10.40 3.60 10.74 4.65 L 13.53 13.34 Q 13.80 14.20 12.90 14.20 L 11.80 14.20 Q 11.00 14.20 10.78 13.43 L 10.41 12.18 Q 10.30 11.80 9.90 11.80 L 8.10 11.80 Q 7.70 11.80 7.59 12.18 L 7.22 13.43 Q 7.00 14.20 6.20 14.20 Z',
      fill: 'url(#gicon-spell-check-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.10 14.20 Q 4.20 14.20 4.47 13.34 L 7.26 4.65 Q 7.60 3.60 8.70 3.60 L 9.30 3.60 Q 10.40 3.60 10.74 4.65 L 13.53 13.34 Q 13.80 14.20 12.90 14.20 L 11.80 14.20 Q 11.00 14.20 10.78 13.43 L 10.41 12.18 Q 10.30 11.80 9.90 11.80 L 8.10 11.80 Q 7.70 11.80 7.59 12.18 L 7.22 13.43 Q 7.00 14.20 6.20 14.20 Z M 6.09 13.45 Q 6.44 13.45 6.54 13.11 L 7.04 11.39 Q 7.14 11.05 7.49 11.05 L 10.51 11.05 Q 10.86 11.05 10.96 11.39 L 11.46 13.11 Q 11.56 13.45 11.91 13.45 L 12.40 13.45 Q 12.77 13.45 12.66 13.09 L 10.03 4.90 Q 9.85 4.35 9.28 4.35 L 8.72 4.35 Q 8.15 4.35 7.97 4.90 L 5.34 13.09 Q 5.23 13.45 5.60 13.45 Z',
      fill: 'url(#gicon-spell-check-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.87 7.18 Q 9.00 6.80 9.13 7.18 L 9.87 9.42 Q 10.00 9.80 9.60 9.80 L 8.40 9.80 Q 8.00 9.80 8.13 9.42 Z',
      fill: 'url(#gicon-spell-check-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
