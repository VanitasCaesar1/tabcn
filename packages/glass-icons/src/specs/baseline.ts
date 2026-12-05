import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'baseline',
  name: 'Baseline',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-baseline-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-baseline-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.30 15.20 Q 5.40 15.20 5.76 14.38 L 10.16 4.41 Q 10.60 3.40 11.70 3.40 L 12.30 3.40 Q 13.40 3.40 13.84 4.41 L 18.24 14.38 Q 18.60 15.20 17.70 15.20 L 16.20 15.20 Q 15.40 15.20 15.11 14.45 L 14.54 12.97 Q 14.40 12.60 14.00 12.60 L 10.00 12.60 Q 9.60 12.60 9.46 12.97 L 8.89 14.45 Q 8.60 15.20 7.80 15.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-baseline-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.30 15.20 Q 5.40 15.20 5.76 14.38 L 10.16 4.41 Q 10.60 3.40 11.70 3.40 L 12.30 3.40 Q 13.40 3.40 13.84 4.41 L 18.24 14.38 Q 18.60 15.20 17.70 15.20 L 16.20 15.20 Q 15.40 15.20 15.11 14.45 L 14.54 12.97 Q 14.40 12.60 14.00 12.60 L 10.00 12.60 Q 9.60 12.60 9.46 12.97 L 8.89 14.45 Q 8.60 15.20 7.80 15.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baseline-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.1,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baseline-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baseline-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 10.72,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baseline-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 10.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-baseline-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.00 18.20 L 19.00 18.20 A 1.40 1.40 0 0 1 20.40 19.60 L 20.40 19.60 A 1.40 1.40 0 0 1 19.00 21.00 L 5.00 21.00 A 1.40 1.40 0 0 1 3.60 19.60 L 3.60 19.60 A 1.40 1.40 0 0 1 5.00 18.20 Z M 6.90 15.90 Q 6.00 15.90 6.36 15.08 L 10.76 5.11 Q 11.20 4.10 12.30 4.10 L 12.90 4.10 Q 14.00 4.10 14.44 5.11 L 18.84 15.08 Q 19.20 15.90 18.30 15.90 L 16.80 15.90 Q 16.00 15.90 15.71 15.15 L 15.14 13.67 Q 15.00 13.30 14.60 13.30 L 10.60 13.30 Q 10.20 13.30 10.06 13.67 L 9.49 15.15 Q 9.20 15.90 8.40 15.90 Z',
          fill: 'url(#gicon-baseline-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-baseline-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-baseline-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.00 18.20 L 19.00 18.20 A 1.40 1.40 0 0 1 20.40 19.60 L 20.40 19.60 A 1.40 1.40 0 0 1 19.00 21.00 L 5.00 21.00 A 1.40 1.40 0 0 1 3.60 19.60 L 3.60 19.60 A 1.40 1.40 0 0 1 5.00 18.20 Z M 6.90 15.90 Q 6.00 15.90 6.36 15.08 L 10.76 5.11 Q 11.20 4.10 12.30 4.10 L 12.90 4.10 Q 14.00 4.10 14.44 5.11 L 18.84 15.08 Q 19.20 15.90 18.30 15.90 L 16.80 15.90 Q 16.00 15.90 15.71 15.15 L 15.14 13.67 Q 15.00 13.30 14.60 13.30 L 10.60 13.30 Q 10.20 13.30 10.06 13.67 L 9.49 15.15 Q 9.20 15.90 8.40 15.90 Z',
              fill: 'url(#gicon-baseline-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.30 15.20 Q 5.40 15.20 5.76 14.38 L 10.16 4.41 Q 10.60 3.40 11.70 3.40 L 12.30 3.40 Q 13.40 3.40 13.84 4.41 L 18.24 14.38 Q 18.60 15.20 17.70 15.20 L 16.20 15.20 Q 15.40 15.20 15.11 14.45 L 14.54 12.97 Q 14.40 12.60 14.00 12.60 L 10.00 12.60 Q 9.60 12.60 9.46 12.97 L 8.89 14.45 Q 8.60 15.20 7.80 15.20 Z',
      fill: 'url(#gicon-baseline-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.30 15.20 Q 5.40 15.20 5.76 14.38 L 10.16 4.41 Q 10.60 3.40 11.70 3.40 L 12.30 3.40 Q 13.40 3.40 13.84 4.41 L 18.24 14.38 Q 18.60 15.20 17.70 15.20 L 16.20 15.20 Q 15.40 15.20 15.11 14.45 L 14.54 12.97 Q 14.40 12.60 14.00 12.60 L 10.00 12.60 Q 9.60 12.60 9.46 12.97 L 8.89 14.45 Q 8.60 15.20 7.80 15.20 Z M 7.73 14.45 Q 8.08 14.45 8.21 14.12 L 8.96 12.18 Q 9.08 11.85 9.43 11.85 L 14.57 11.85 Q 14.92 11.85 15.04 12.18 L 15.79 14.12 Q 15.92 14.45 16.27 14.45 L 17.07 14.45 Q 17.45 14.45 17.30 14.11 L 13.14 4.68 Q 12.91 4.15 12.34 4.15 L 11.66 4.15 Q 11.09 4.15 10.86 4.68 L 6.70 14.11 Q 6.55 14.45 6.93 14.45 Z',
      fill: 'url(#gicon-baseline-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.84 7.22 Q 12.00 6.80 12.16 7.22 L 13.24 10.18 Q 13.40 10.60 12.95 10.60 L 11.05 10.60 Q 10.60 10.60 10.76 10.18 Z',
      fill: 'url(#gicon-baseline-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
