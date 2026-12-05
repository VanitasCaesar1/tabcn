import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'kite',
  name: 'Kite',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-kite-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-kite-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.78 3.43 Q 12.00 2.40 13.22 3.43 L 18.38 7.77 Q 19.60 8.80 18.54 10.00 L 13.06 16.20 Q 12.00 17.40 10.94 16.20 L 5.46 10.00 Q 4.40 8.80 5.62 7.77 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-kite-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.78 3.43 Q 12.00 2.40 13.22 3.43 L 18.38 7.77 Q 19.60 8.80 18.54 10.00 L 13.06 16.20 Q 12.00 17.40 10.94 16.20 L 5.46 10.00 Q 4.40 8.80 5.62 7.77 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-kite-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.1,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-kite-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-kite-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 11.7,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-kite-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-kite-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.71 16.73 L 13.93 18.56 L 17.43 17.20 L 20.22 20.22 A 0.85 0.85 0 0 1 18.98 21.38 L 16.97 19.20 L 13.27 20.64 L 11.29 17.67 A 0.85 0.85 0 0 1 12.71 16.73 Z M 11.38 4.13 Q 12.60 3.10 13.82 4.13 L 18.98 8.47 Q 20.20 9.50 19.14 10.70 L 13.66 16.90 Q 12.60 18.10 11.54 16.90 L 6.06 10.70 Q 5.00 9.50 6.22 8.47 Z',
          fill: 'url(#gicon-kite-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-kite-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-kite-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.71 16.73 L 13.93 18.56 L 17.43 17.20 L 20.22 20.22 A 0.85 0.85 0 0 1 18.98 21.38 L 16.97 19.20 L 13.27 20.64 L 11.29 17.67 A 0.85 0.85 0 0 1 12.71 16.73 Z M 11.38 4.13 Q 12.60 3.10 13.82 4.13 L 18.98 8.47 Q 20.20 9.50 19.14 10.70 L 13.66 16.90 Q 12.60 18.10 11.54 16.90 L 6.06 10.70 Q 5.00 9.50 6.22 8.47 Z',
              fill: 'url(#gicon-kite-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.78 3.43 Q 12.00 2.40 13.22 3.43 L 18.38 7.77 Q 19.60 8.80 18.54 10.00 L 13.06 16.20 Q 12.00 17.40 10.94 16.20 L 5.46 10.00 Q 4.40 8.80 5.62 7.77 Z',
      fill: 'url(#gicon-kite-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.78 3.43 Q 12.00 2.40 13.22 3.43 L 18.38 7.77 Q 19.60 8.80 18.54 10.00 L 13.06 16.20 Q 12.00 17.40 10.94 16.20 L 5.46 10.00 Q 4.40 8.80 5.62 7.77 Z M 6.29 8.19 Q 5.47 8.88 6.18 9.68 L 11.29 15.46 Q 12.00 16.27 12.71 15.46 L 17.82 9.68 Q 18.53 8.88 17.71 8.19 L 12.82 4.07 Q 12.00 3.38 11.18 4.07 Z',
      fill: 'url(#gicon-kite-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 3.20 L 12.00 3.20 A 0.70 0.70 0 0 1 12.70 3.90 L 12.70 15.70 A 0.70 0.70 0 0 1 12.00 16.40 L 12.00 16.40 A 0.70 0.70 0 0 1 11.30 15.70 L 11.30 3.90 A 0.70 0.70 0 0 1 12.00 3.20 Z M 6.10 8.10 L 17.90 8.10 A 0.70 0.70 0 0 1 18.60 8.80 L 18.60 8.80 A 0.70 0.70 0 0 1 17.90 9.50 L 6.10 9.50 A 0.70 0.70 0 0 1 5.40 8.80 L 5.40 8.80 A 0.70 0.70 0 0 1 6.10 8.10 Z',
      fill: 'url(#gicon-kite-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
