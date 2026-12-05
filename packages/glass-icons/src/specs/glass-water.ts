import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'glass-water',
  name: 'Glass water',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-glass-water-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-glass-water-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.38 5.19 Q 5.20 3.60 6.80 3.60 L 17.20 3.60 Q 18.80 3.60 18.62 5.19 L 17.10 18.22 Q 16.80 20.80 14.20 20.80 L 9.80 20.80 Q 7.20 20.80 6.90 18.22 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-glass-water-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.38 5.19 Q 5.20 3.60 6.80 3.60 L 17.20 3.60 Q 18.80 3.60 18.62 5.19 L 17.10 18.22 Q 16.80 20.80 14.20 20.80 L 9.80 20.80 Q 7.20 20.80 6.90 18.22 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-glass-water-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.45,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-glass-water-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-glass-water-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-glass-water-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-glass-water-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.20 2.60 L 17.80 2.60 A 1.20 1.20 0 0 1 19.00 3.80 L 19.00 3.80 A 1.20 1.20 0 0 1 17.80 5.00 L 6.20 5.00 A 1.20 1.20 0 0 1 5.00 3.80 L 5.00 3.80 A 1.20 1.20 0 0 1 6.20 2.60 Z M 5.98 5.84 Q 5.80 4.25 7.40 4.25 L 17.80 4.25 Q 19.40 4.25 19.22 5.84 L 17.70 18.87 Q 17.40 21.45 14.80 21.45 L 10.40 21.45 Q 7.80 21.45 7.50 18.87 Z',
          fill: 'url(#gicon-glass-water-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-glass-water-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-glass-water-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.20 2.60 L 17.80 2.60 A 1.20 1.20 0 0 1 19.00 3.80 L 19.00 3.80 A 1.20 1.20 0 0 1 17.80 5.00 L 6.20 5.00 A 1.20 1.20 0 0 1 5.00 3.80 L 5.00 3.80 A 1.20 1.20 0 0 1 6.20 2.60 Z M 5.98 5.84 Q 5.80 4.25 7.40 4.25 L 17.80 4.25 Q 19.40 4.25 19.22 5.84 L 17.70 18.87 Q 17.40 21.45 14.80 21.45 L 10.40 21.45 Q 7.80 21.45 7.50 18.87 Z',
              fill: 'url(#gicon-glass-water-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.38 5.19 Q 5.20 3.60 6.80 3.60 L 17.20 3.60 Q 18.80 3.60 18.62 5.19 L 17.10 18.22 Q 16.80 20.80 14.20 20.80 L 9.80 20.80 Q 7.20 20.80 6.90 18.22 Z',
      fill: 'url(#gicon-glass-water-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.38 5.19 Q 5.20 3.60 6.80 3.60 L 17.20 3.60 Q 18.80 3.60 18.62 5.19 L 17.10 18.22 Q 16.80 20.80 14.20 20.80 L 9.80 20.80 Q 7.20 20.80 6.90 18.22 Z M 7.63 17.99 Q 7.87 20.05 9.94 20.05 L 14.06 20.05 Q 16.13 20.05 16.37 17.99 L 17.83 5.42 Q 17.96 4.35 16.88 4.35 L 7.12 4.35 Q 6.04 4.35 6.17 5.42 Z',
      fill: 'url(#gicon-glass-water-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.96 12.58 Q 6.80 11.80 7.54 11.48 L 8.59 11.03 Q 9.60 10.60 10.52 11.21 L 11.17 11.65 Q 12.00 12.20 12.91 11.78 L 13.60 11.46 Q 14.60 11.00 15.65 11.32 L 16.44 11.56 Q 17.20 11.80 17.04 12.58 L 16.02 17.63 Q 15.70 19.20 14.10 19.20 L 9.90 19.20 Q 8.30 19.20 7.98 17.63 Z',
      fill: 'url(#gicon-glass-water-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
