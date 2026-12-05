import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'coffee',
  name: 'Coffee',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-coffee-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-coffee-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.54 10.00 Q 3.40 8.00 5.40 8.00 L 15.20 8.00 Q 17.20 8.00 17.06 10.00 L 16.68 15.61 Q 16.40 19.60 12.40 19.60 L 8.20 19.60 Q 4.20 19.60 3.92 15.61 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-coffee-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.54 10.00 Q 3.40 8.00 5.40 8.00 L 15.20 8.00 Q 17.20 8.00 17.06 10.00 L 16.68 15.61 Q 16.40 19.60 12.40 19.60 L 8.20 19.60 Q 4.20 19.60 3.92 15.61 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-coffee-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 20.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-coffee-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-coffee-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 15.19,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-coffee-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.60 8.65 A 4.55 4.55 0 0 1 16.60 17.75 A 1.35 1.35 0 0 1 16.60 15.05 A 1.85 1.85 0 0 0 16.60 11.35 A 1.35 1.35 0 0 1 16.60 8.65 Z M 7.10 3.00 L 7.10 5.60 A 0.90 0.90 0 0 0 8.90 5.60 L 8.90 3.00 A 0.90 0.90 0 0 0 7.10 3.00 Z M 11.30 2.40 L 11.30 5.40 A 0.90 0.90 0 0 0 13.10 5.40 L 13.10 2.40 A 0.90 0.90 0 0 0 11.30 2.40 Z M 4.14 10.70 Q 4.00 8.70 6.00 8.70 L 15.80 8.70 Q 17.80 8.70 17.66 10.70 L 17.28 16.31 Q 17.00 20.30 13.00 20.30 L 8.80 20.30 Q 4.80 20.30 4.52 16.31 Z',
          fill: 'url(#gicon-coffee-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-coffee-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-coffee-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 16.60 8.65 A 4.55 4.55 0 0 1 16.60 17.75 A 1.35 1.35 0 0 1 16.60 15.05 A 1.85 1.85 0 0 0 16.60 11.35 A 1.35 1.35 0 0 1 16.60 8.65 Z M 7.10 3.00 L 7.10 5.60 A 0.90 0.90 0 0 0 8.90 5.60 L 8.90 3.00 A 0.90 0.90 0 0 0 7.10 3.00 Z M 11.30 2.40 L 11.30 5.40 A 0.90 0.90 0 0 0 13.10 5.40 L 13.10 2.40 A 0.90 0.90 0 0 0 11.30 2.40 Z M 4.14 10.70 Q 4.00 8.70 6.00 8.70 L 15.80 8.70 Q 17.80 8.70 17.66 10.70 L 17.28 16.31 Q 17.00 20.30 13.00 20.30 L 8.80 20.30 Q 4.80 20.30 4.52 16.31 Z',
              fill: 'url(#gicon-coffee-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.54 10.00 Q 3.40 8.00 5.40 8.00 L 15.20 8.00 Q 17.20 8.00 17.06 10.00 L 16.68 15.61 Q 16.40 19.60 12.40 19.60 L 8.20 19.60 Q 4.20 19.60 3.92 15.61 Z',
      fill: 'url(#gicon-coffee-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.54 10.00 Q 3.40 8.00 5.40 8.00 L 15.20 8.00 Q 17.20 8.00 17.06 10.00 L 16.68 15.61 Q 16.40 19.60 12.40 19.60 L 8.20 19.60 Q 4.20 19.60 3.92 15.61 Z M 4.66 15.38 Q 4.90 18.85 8.38 18.85 L 12.22 18.85 Q 15.70 18.85 15.94 15.38 L 16.30 10.22 Q 16.40 8.75 14.92 8.75 L 5.68 8.75 Q 4.20 8.75 4.30 10.22 Z',
      fill: 'url(#gicon-coffee-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
