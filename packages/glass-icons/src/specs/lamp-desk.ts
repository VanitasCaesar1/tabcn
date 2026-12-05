import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'lamp-desk',
  name: 'Lamp desk',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-lamp-desk-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-lamp-desk-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.57 6.78 Q 11.80 5.40 13.17 5.10 L 15.03 4.70 Q 16.40 4.40 17.19 5.55 L 19.61 9.05 Q 20.40 10.20 19.04 10.53 L 11.96 12.27 Q 10.60 12.60 10.83 11.22 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-lamp-desk-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.57 6.78 Q 11.80 5.40 13.17 5.10 L 15.03 4.70 Q 16.40 4.40 17.19 5.55 L 19.61 9.05 Q 20.40 10.20 19.04 10.53 L 11.96 12.27 Q 10.60 12.60 10.83 11.22 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lamp-desk-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lamp-desk-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lamp-desk-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 9.48,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-lamp-desk-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.48 20.10 L 3.82 11.45 L 12.22 5.92 A 1.05 1.05 0 0 1 13.38 7.68 L 6.58 12.15 L 10.32 19.10 A 1.05 1.05 0 0 1 8.48 20.10 Z M 3.50 11.80 A 1.70 1.70 0 1 1 6.90 11.80 A 1.70 1.70 0 1 1 3.50 11.80 Z M 6.50 18.80 L 14.90 18.80 A 1.30 1.30 0 0 1 16.20 20.10 L 16.20 20.10 A 1.30 1.30 0 0 1 14.90 21.40 L 6.50 21.40 A 1.30 1.30 0 0 1 5.20 20.10 L 5.20 20.10 A 1.30 1.30 0 0 1 6.50 18.80 Z M 14.00 11.80 A 2.00 2.00 0 1 1 18.00 11.80 A 2.00 2.00 0 1 1 14.00 11.80 Z M 12.12 7.43 Q 12.35 6.05 13.72 5.75 L 15.58 5.35 Q 16.95 5.05 17.74 6.20 L 20.16 9.70 Q 20.95 10.85 19.59 11.18 L 12.51 12.92 Q 11.15 13.25 11.38 11.87 Z',
          fill: 'url(#gicon-lamp-desk-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-lamp-desk-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-lamp-desk-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.48 20.10 L 3.82 11.45 L 12.22 5.92 A 1.05 1.05 0 0 1 13.38 7.68 L 6.58 12.15 L 10.32 19.10 A 1.05 1.05 0 0 1 8.48 20.10 Z M 3.50 11.80 A 1.70 1.70 0 1 1 6.90 11.80 A 1.70 1.70 0 1 1 3.50 11.80 Z M 6.50 18.80 L 14.90 18.80 A 1.30 1.30 0 0 1 16.20 20.10 L 16.20 20.10 A 1.30 1.30 0 0 1 14.90 21.40 L 6.50 21.40 A 1.30 1.30 0 0 1 5.20 20.10 L 5.20 20.10 A 1.30 1.30 0 0 1 6.50 18.80 Z M 14.00 11.80 A 2.00 2.00 0 1 1 18.00 11.80 A 2.00 2.00 0 1 1 14.00 11.80 Z M 12.12 7.43 Q 12.35 6.05 13.72 5.75 L 15.58 5.35 Q 16.95 5.05 17.74 6.20 L 20.16 9.70 Q 20.95 10.85 19.59 11.18 L 12.51 12.92 Q 11.15 13.25 11.38 11.87 Z',
              fill: 'url(#gicon-lamp-desk-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.57 6.78 Q 11.80 5.40 13.17 5.10 L 15.03 4.70 Q 16.40 4.40 17.19 5.55 L 19.61 9.05 Q 20.40 10.20 19.04 10.53 L 11.96 12.27 Q 10.60 12.60 10.83 11.22 Z',
      fill: 'url(#gicon-lamp-desk-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.57 6.78 Q 11.80 5.40 13.17 5.10 L 15.03 4.70 Q 16.40 4.40 17.19 5.55 L 19.61 9.05 Q 20.40 10.20 19.04 10.53 L 11.96 12.27 Q 10.60 12.60 10.83 11.22 Z M 11.67 10.74 Q 11.53 11.60 12.38 11.39 L 18.32 9.94 Q 19.16 9.73 18.67 9.01 L 16.56 5.96 Q 16.07 5.24 15.21 5.43 L 13.31 5.84 Q 12.46 6.02 12.31 6.89 Z',
      fill: 'url(#gicon-lamp-desk-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
