import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'case-sensitive',
  name: 'Case sensitive',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-case-sensitive-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-case-sensitive-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.50 17.60 Q 2.60 17.60 2.89 16.75 L 6.05 7.44 Q 6.40 6.40 7.50 6.40 L 8.50 6.40 Q 9.60 6.40 9.95 7.44 L 13.11 16.75 Q 13.40 17.60 12.50 17.60 L 11.20 17.60 Q 10.40 17.60 10.16 16.84 L 9.72 15.38 Q 9.60 15.00 9.20 15.00 L 6.80 15.00 Q 6.40 15.00 6.28 15.38 L 5.84 16.84 Q 5.60 17.60 4.80 17.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-case-sensitive-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.50 17.60 Q 2.60 17.60 2.89 16.75 L 6.05 7.44 Q 6.40 6.40 7.50 6.40 L 8.50 6.40 Q 9.60 6.40 9.95 7.44 L 13.11 16.75 Q 13.40 17.60 12.50 17.60 L 11.20 17.60 Q 10.40 17.60 10.16 16.84 L 9.72 15.38 Q 9.60 15.00 9.20 15.00 L 6.80 15.00 Q 6.40 15.00 6.28 15.38 L 5.84 16.84 Q 5.60 17.60 4.80 17.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-case-sensitive-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.1,
      x2: 0,
      y2: 18.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-case-sensitive-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-case-sensitive-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 13.34,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-case-sensitive-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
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
      mask: 'url(#gicon-case-sensitive-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.10 18.30 Q 3.20 18.30 3.49 17.45 L 6.65 8.14 Q 7.00 7.10 8.10 7.10 L 9.10 7.10 Q 10.20 7.10 10.55 8.14 L 13.71 17.45 Q 14.00 18.30 13.10 18.30 L 11.80 18.30 Q 11.00 18.30 10.76 17.54 L 10.32 16.08 Q 10.20 15.70 9.80 15.70 L 7.40 15.70 Q 7.00 15.70 6.88 16.08 L 6.44 17.54 Q 6.20 18.30 5.40 18.30 Z M 19.69 16.25 A 3.40 3.40 0 1 1 19.69 12.35 A 1.05 1.05 0 0 1 17.96 13.55 A 1.30 1.30 0 1 0 17.96 15.05 A 1.05 1.05 0 0 1 19.69 16.25 Z M 19.80 10.60 L 19.80 10.60 A 1.10 1.10 0 0 1 20.90 11.70 L 20.90 16.70 A 1.10 1.10 0 0 1 19.80 17.80 L 19.80 17.80 A 1.10 1.10 0 0 1 18.70 16.70 L 18.70 11.70 A 1.10 1.10 0 0 1 19.80 10.60 Z',
          fill: 'url(#gicon-case-sensitive-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-case-sensitive-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-case-sensitive-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.10 18.30 Q 3.20 18.30 3.49 17.45 L 6.65 8.14 Q 7.00 7.10 8.10 7.10 L 9.10 7.10 Q 10.20 7.10 10.55 8.14 L 13.71 17.45 Q 14.00 18.30 13.10 18.30 L 11.80 18.30 Q 11.00 18.30 10.76 17.54 L 10.32 16.08 Q 10.20 15.70 9.80 15.70 L 7.40 15.70 Q 7.00 15.70 6.88 16.08 L 6.44 17.54 Q 6.20 18.30 5.40 18.30 Z M 19.69 16.25 A 3.40 3.40 0 1 1 19.69 12.35 A 1.05 1.05 0 0 1 17.96 13.55 A 1.30 1.30 0 1 0 17.96 15.05 A 1.05 1.05 0 0 1 19.69 16.25 Z M 19.80 10.60 L 19.80 10.60 A 1.10 1.10 0 0 1 20.90 11.70 L 20.90 16.70 A 1.10 1.10 0 0 1 19.80 17.80 L 19.80 17.80 A 1.10 1.10 0 0 1 18.70 16.70 L 18.70 11.70 A 1.10 1.10 0 0 1 19.80 10.60 Z',
              fill: 'url(#gicon-case-sensitive-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.50 17.60 Q 2.60 17.60 2.89 16.75 L 6.05 7.44 Q 6.40 6.40 7.50 6.40 L 8.50 6.40 Q 9.60 6.40 9.95 7.44 L 13.11 16.75 Q 13.40 17.60 12.50 17.60 L 11.20 17.60 Q 10.40 17.60 10.16 16.84 L 9.72 15.38 Q 9.60 15.00 9.20 15.00 L 6.80 15.00 Q 6.40 15.00 6.28 15.38 L 5.84 16.84 Q 5.60 17.60 4.80 17.60 Z',
      fill: 'url(#gicon-case-sensitive-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.50 17.60 Q 2.60 17.60 2.89 16.75 L 6.05 7.44 Q 6.40 6.40 7.50 6.40 L 8.50 6.40 Q 9.60 6.40 9.95 7.44 L 13.11 16.75 Q 13.40 17.60 12.50 17.60 L 11.20 17.60 Q 10.40 17.60 10.16 16.84 L 9.72 15.38 Q 9.60 15.00 9.20 15.00 L 6.80 15.00 Q 6.40 15.00 6.28 15.38 L 5.84 16.84 Q 5.60 17.60 4.80 17.60 Z M 4.70 16.85 Q 5.05 16.85 5.15 16.52 L 5.74 14.58 Q 5.85 14.25 6.20 14.25 L 9.80 14.25 Q 10.15 14.25 10.26 14.58 L 10.85 16.52 Q 10.95 16.85 11.30 16.85 L 11.98 16.85 Q 12.35 16.85 12.23 16.49 L 9.25 7.69 Q 9.06 7.15 8.49 7.15 L 7.51 7.15 Q 6.94 7.15 6.75 7.69 L 3.77 16.49 Q 3.65 16.85 4.02 16.85 Z',
      fill: 'url(#gicon-case-sensitive-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.83 10.07 Q 8.00 9.60 8.17 10.07 L 9.03 12.53 Q 9.20 13.00 8.70 13.00 L 7.30 13.00 Q 6.80 13.00 6.97 12.53 Z',
      fill: 'url(#gicon-case-sensitive-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
