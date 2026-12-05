import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wrench',
  name: 'Wrench',
  category: 'Tools',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wrench-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wrench-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.38 10.38 Q 11.60 9.60 11.55 8.50 L 11.47 6.70 Q 11.40 5.20 12.60 4.30 L 13.40 3.70 Q 14.60 2.80 15.77 2.98 L 16.31 3.06 Q 17.20 3.20 16.59 3.86 L 14.88 5.69 Q 14.40 6.20 14.89 6.69 L 17.31 9.11 Q 17.80 9.60 18.31 9.12 L 20.14 7.41 Q 20.80 6.80 20.94 7.69 L 21.02 8.23 Q 21.20 9.40 20.30 10.60 L 19.70 11.40 Q 18.80 12.60 17.30 12.53 L 15.50 12.45 Q 14.40 12.40 13.62 11.62 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wrench-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.38 10.38 Q 11.60 9.60 11.55 8.50 L 11.47 6.70 Q 11.40 5.20 12.60 4.30 L 13.40 3.70 Q 14.60 2.80 15.77 2.98 L 16.31 3.06 Q 17.20 3.20 16.59 3.86 L 14.88 5.69 Q 14.40 6.20 14.89 6.69 L 17.31 9.11 Q 17.80 9.60 18.31 9.12 L 20.14 7.41 Q 20.80 6.80 20.94 7.69 L 21.02 8.23 Q 21.20 9.40 20.30 10.60 L 19.70 11.40 Q 18.80 12.60 17.30 12.53 L 15.50 12.45 Q 14.40 12.40 13.62 11.62 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wrench-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wrench-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wrench-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 8.88,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wrench-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.85 21.05 L 15.25 11.65 A 2.05 2.05 0 0 0 12.35 8.75 L 2.95 18.15 A 2.05 2.05 0 0 0 5.85 21.05 Z M 13.03 11.08 Q 12.25 10.30 12.20 9.20 L 12.12 7.40 Q 12.05 5.90 13.25 5.00 L 14.05 4.40 Q 15.25 3.50 16.42 3.68 L 16.96 3.76 Q 17.85 3.90 17.24 4.56 L 15.53 6.39 Q 15.05 6.90 15.54 7.39 L 17.96 9.81 Q 18.45 10.30 18.96 9.82 L 20.79 8.11 Q 21.45 7.50 21.59 8.39 L 21.67 8.93 Q 21.85 10.10 20.95 11.30 L 20.35 12.10 Q 19.45 13.30 17.95 13.23 L 16.15 13.15 Q 15.05 13.10 14.27 12.32 Z',
          fill: 'url(#gicon-wrench-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wrench-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wrench-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.85 21.05 L 15.25 11.65 A 2.05 2.05 0 0 0 12.35 8.75 L 2.95 18.15 A 2.05 2.05 0 0 0 5.85 21.05 Z M 13.03 11.08 Q 12.25 10.30 12.20 9.20 L 12.12 7.40 Q 12.05 5.90 13.25 5.00 L 14.05 4.40 Q 15.25 3.50 16.42 3.68 L 16.96 3.76 Q 17.85 3.90 17.24 4.56 L 15.53 6.39 Q 15.05 6.90 15.54 7.39 L 17.96 9.81 Q 18.45 10.30 18.96 9.82 L 20.79 8.11 Q 21.45 7.50 21.59 8.39 L 21.67 8.93 Q 21.85 10.10 20.95 11.30 L 20.35 12.10 Q 19.45 13.30 17.95 13.23 L 16.15 13.15 Q 15.05 13.10 14.27 12.32 Z',
              fill: 'url(#gicon-wrench-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.38 10.38 Q 11.60 9.60 11.55 8.50 L 11.47 6.70 Q 11.40 5.20 12.60 4.30 L 13.40 3.70 Q 14.60 2.80 15.77 2.98 L 16.31 3.06 Q 17.20 3.20 16.59 3.86 L 14.88 5.69 Q 14.40 6.20 14.89 6.69 L 17.31 9.11 Q 17.80 9.60 18.31 9.12 L 20.14 7.41 Q 20.80 6.80 20.94 7.69 L 21.02 8.23 Q 21.20 9.40 20.30 10.60 L 19.70 11.40 Q 18.80 12.60 17.30 12.53 L 15.50 12.45 Q 14.40 12.40 13.62 11.62 Z',
      fill: 'url(#gicon-wrench-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.38 10.38 Q 11.60 9.60 11.55 8.50 L 11.47 6.70 Q 11.40 5.20 12.60 4.30 L 13.40 3.70 Q 14.60 2.80 15.77 2.98 L 16.31 3.06 Q 17.20 3.20 16.59 3.86 L 14.88 5.69 Q 14.40 6.20 14.89 6.69 L 17.31 9.11 Q 17.80 9.60 18.31 9.12 L 20.14 7.41 Q 20.80 6.80 20.94 7.69 L 21.02 8.23 Q 21.20 9.40 20.30 10.60 L 19.70 11.40 Q 18.80 12.60 17.30 12.53 L 15.50 12.45 Q 14.40 12.40 13.62 11.62 Z M 14.32 11.26 Q 14.72 11.66 15.30 11.69 L 17.46 11.79 Q 18.44 11.83 19.02 11.05 L 19.83 9.98 Q 20.41 9.20 20.35 8.80 L 20.33 8.69 Q 20.27 8.32 20.00 8.57 L 18.04 10.40 Q 17.78 10.64 17.53 10.40 L 13.60 6.47 Q 13.36 6.22 13.60 5.96 L 15.43 4.00 Q 15.68 3.73 15.31 3.67 L 15.20 3.65 Q 14.80 3.59 14.02 4.17 L 12.95 4.98 Q 12.17 5.56 12.21 6.54 L 12.31 8.70 Q 12.34 9.28 12.74 9.68 Z',
      fill: 'url(#gicon-wrench-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
