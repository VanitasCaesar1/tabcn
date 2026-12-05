import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'egg-fried',
  name: 'Egg fried',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-egg-fried-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-egg-fried-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.50 8.43 Q 5.40 6.00 7.69 4.77 L 8.49 4.34 Q 10.60 3.20 12.93 3.76 L 14.07 4.04 Q 16.40 4.60 18.06 6.34 L 18.61 6.92 Q 20.40 8.80 20.08 11.38 L 19.95 12.42 Q 19.60 15.20 17.62 17.18 L 16.98 17.82 Q 15.00 19.80 12.57 20.16 L 12.03 20.24 Q 9.60 20.60 7.44 19.16 L 6.96 18.84 Q 4.80 17.40 4.17 14.70 L 3.99 13.93 Q 3.40 11.40 4.30 8.97 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-egg-fried-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.50 8.43 Q 5.40 6.00 7.69 4.77 L 8.49 4.34 Q 10.60 3.20 12.93 3.76 L 14.07 4.04 Q 16.40 4.60 18.06 6.34 L 18.61 6.92 Q 20.40 8.80 20.08 11.38 L 19.95 12.42 Q 19.60 15.20 17.62 17.18 L 16.98 17.82 Q 15.00 19.80 12.57 20.16 L 12.03 20.24 Q 9.60 20.60 7.44 19.16 L 6.96 18.84 Q 4.80 17.40 4.17 14.70 L 3.99 13.93 Q 3.40 11.40 4.30 8.97 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-egg-fried-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.95,
      x2: 0,
      y2: 21.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-egg-fried-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-egg-fried-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 13.99,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-egg-fried-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.3,
      x2: 0,
      y2: 16.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-egg-fried-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.15 9.18 Q 6.05 6.75 8.34 5.52 L 9.14 5.09 Q 11.25 3.95 13.58 4.51 L 14.72 4.79 Q 17.05 5.35 18.71 7.09 L 19.26 7.67 Q 21.05 9.55 20.73 12.13 L 20.60 13.17 Q 20.25 15.95 18.27 17.93 L 17.63 18.57 Q 15.65 20.55 13.22 20.91 L 12.68 20.99 Q 10.25 21.35 8.09 19.91 L 7.61 19.59 Q 5.45 18.15 4.82 15.45 L 4.64 14.68 Q 4.05 12.15 4.95 9.72 Z',
          fill: 'url(#gicon-egg-fried-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-egg-fried-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-egg-fried-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.15 9.18 Q 6.05 6.75 8.34 5.52 L 9.14 5.09 Q 11.25 3.95 13.58 4.51 L 14.72 4.79 Q 17.05 5.35 18.71 7.09 L 19.26 7.67 Q 21.05 9.55 20.73 12.13 L 20.60 13.17 Q 20.25 15.95 18.27 17.93 L 17.63 18.57 Q 15.65 20.55 13.22 20.91 L 12.68 20.99 Q 10.25 21.35 8.09 19.91 L 7.61 19.59 Q 5.45 18.15 4.82 15.45 L 4.64 14.68 Q 4.05 12.15 4.95 9.72 Z',
              fill: 'url(#gicon-egg-fried-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.50 8.43 Q 5.40 6.00 7.69 4.77 L 8.49 4.34 Q 10.60 3.20 12.93 3.76 L 14.07 4.04 Q 16.40 4.60 18.06 6.34 L 18.61 6.92 Q 20.40 8.80 20.08 11.38 L 19.95 12.42 Q 19.60 15.20 17.62 17.18 L 16.98 17.82 Q 15.00 19.80 12.57 20.16 L 12.03 20.24 Q 9.60 20.60 7.44 19.16 L 6.96 18.84 Q 4.80 17.40 4.17 14.70 L 3.99 13.93 Q 3.40 11.40 4.30 8.97 Z',
      fill: 'url(#gicon-egg-fried-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.50 8.43 Q 5.40 6.00 7.69 4.77 L 8.49 4.34 Q 10.60 3.20 12.93 3.76 L 14.07 4.04 Q 16.40 4.60 18.06 6.34 L 18.61 6.92 Q 20.40 8.80 20.08 11.38 L 19.95 12.42 Q 19.60 15.20 17.62 17.18 L 16.98 17.82 Q 15.00 19.80 12.57 20.16 L 12.03 20.24 Q 9.60 20.60 7.44 19.16 L 6.96 18.84 Q 4.80 17.40 4.17 14.70 L 3.99 13.93 Q 3.40 11.40 4.30 8.97 Z M 4.90 9.50 Q 4.18 11.45 4.65 13.47 L 4.95 14.73 Q 5.46 16.94 7.36 18.20 L 8.05 18.66 Q 9.78 19.82 11.83 19.51 L 12.45 19.42 Q 14.64 19.09 16.25 17.49 L 17.28 16.46 Q 18.89 14.85 19.17 12.59 L 19.35 11.12 Q 19.61 9.06 18.18 7.56 L 17.30 6.63 Q 16.01 5.28 14.19 4.84 L 12.53 4.44 Q 10.70 4.00 9.05 4.89 L 7.83 5.54 Q 6.00 6.53 5.28 8.47 Z',
      fill: 'url(#gicon-egg-fried-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.30 12.20 A 3.90 3.90 0 1 1 16.10 12.20 A 3.90 3.90 0 1 1 8.30 12.20 Z',
      fill: 'url(#gicon-egg-fried-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
