import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wine',
  name: 'Wine',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wine-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wine-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.25 4.59 Q 6.40 3.00 8.00 3.00 L 16.00 3.00 Q 17.60 3.00 17.75 4.59 L 17.94 6.61 Q 18.20 9.40 16.94 11.29 L 16.66 11.71 Q 15.40 13.60 12.40 13.60 L 11.60 13.60 Q 8.60 13.60 7.34 11.71 L 7.06 11.29 Q 5.80 9.40 6.06 6.61 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wine-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.25 4.59 Q 6.40 3.00 8.00 3.00 L 16.00 3.00 Q 17.60 3.00 17.75 4.59 L 17.94 6.61 Q 18.20 9.40 16.94 11.29 L 16.66 11.71 Q 15.40 13.60 12.40 13.60 L 11.60 13.60 Q 8.60 13.60 7.34 11.71 L 7.06 11.29 Q 5.80 9.40 6.06 6.61 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wine-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wine-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wine-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 9.57,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wine-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 12.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wine-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.80 12.80 L 12.20 12.80 A 1.20 1.20 0 0 1 13.40 14.00 L 13.40 19.40 A 1.20 1.20 0 0 1 12.20 20.60 L 11.80 20.60 A 1.20 1.20 0 0 1 10.60 19.40 L 10.60 14.00 A 1.20 1.20 0 0 1 11.80 12.80 Z M 8.10 19.00 L 15.90 19.00 A 1.30 1.30 0 0 1 17.20 20.30 L 17.20 20.30 A 1.30 1.30 0 0 1 15.90 21.60 L 8.10 21.60 A 1.30 1.30 0 0 1 6.80 20.30 L 6.80 20.30 A 1.30 1.30 0 0 1 8.10 19.00 Z M 7.00 5.44 Q 7.15 3.85 8.75 3.85 L 16.75 3.85 Q 18.35 3.85 18.50 5.44 L 18.69 7.46 Q 18.95 10.25 17.69 12.14 L 17.41 12.56 Q 16.15 14.45 13.15 14.45 L 12.35 14.45 Q 9.35 14.45 8.09 12.56 L 7.81 12.14 Q 6.55 10.25 6.81 7.46 Z',
          fill: 'url(#gicon-wine-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wine-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wine-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.80 12.80 L 12.20 12.80 A 1.20 1.20 0 0 1 13.40 14.00 L 13.40 19.40 A 1.20 1.20 0 0 1 12.20 20.60 L 11.80 20.60 A 1.20 1.20 0 0 1 10.60 19.40 L 10.60 14.00 A 1.20 1.20 0 0 1 11.80 12.80 Z M 8.10 19.00 L 15.90 19.00 A 1.30 1.30 0 0 1 17.20 20.30 L 17.20 20.30 A 1.30 1.30 0 0 1 15.90 21.60 L 8.10 21.60 A 1.30 1.30 0 0 1 6.80 20.30 L 6.80 20.30 A 1.30 1.30 0 0 1 8.10 19.00 Z M 7.00 5.44 Q 7.15 3.85 8.75 3.85 L 16.75 3.85 Q 18.35 3.85 18.50 5.44 L 18.69 7.46 Q 18.95 10.25 17.69 12.14 L 17.41 12.56 Q 16.15 14.45 13.15 14.45 L 12.35 14.45 Q 9.35 14.45 8.09 12.56 L 7.81 12.14 Q 6.55 10.25 6.81 7.46 Z',
              fill: 'url(#gicon-wine-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.25 4.59 Q 6.40 3.00 8.00 3.00 L 16.00 3.00 Q 17.60 3.00 17.75 4.59 L 17.94 6.61 Q 18.20 9.40 16.94 11.29 L 16.66 11.71 Q 15.40 13.60 12.40 13.60 L 11.60 13.60 Q 8.60 13.60 7.34 11.71 L 7.06 11.29 Q 5.80 9.40 6.06 6.61 Z',
      fill: 'url(#gicon-wine-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.25 4.59 Q 6.40 3.00 8.00 3.00 L 16.00 3.00 Q 17.60 3.00 17.75 4.59 L 17.94 6.61 Q 18.20 9.40 16.94 11.29 L 16.66 11.71 Q 15.40 13.60 12.40 13.60 L 11.60 13.60 Q 8.60 13.60 7.34 11.71 L 7.06 11.29 Q 5.80 9.40 6.06 6.61 Z M 6.78 6.94 Q 6.57 9.21 7.66 10.85 L 7.91 11.21 Q 9.00 12.85 11.48 12.85 L 12.52 12.85 Q 15.00 12.85 16.09 11.21 L 16.34 10.85 Q 17.43 9.21 17.22 6.94 L 17.02 4.82 Q 16.92 3.75 15.84 3.75 L 8.16 3.75 Q 7.08 3.75 6.98 4.82 Z',
      fill: 'url(#gicon-wine-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.02 9.20 Q 7.60 8.40 8.50 8.40 L 15.50 8.40 Q 16.40 8.40 15.98 9.20 L 15.30 10.49 Q 14.40 12.20 12.24 12.20 L 11.76 12.20 Q 9.60 12.20 8.70 10.49 Z',
      fill: 'url(#gicon-wine-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
