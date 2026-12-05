import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cooking-pot',
  name: 'Cooking pot',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cooking-pot-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cooking-pot-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 10.00 Q 4.40 8.80 5.60 8.80 L 18.40 8.80 Q 19.60 8.80 19.60 10.00 L 19.60 16.20 Q 19.60 18.40 18.52 19.48 L 18.28 19.72 Q 17.20 20.80 15.00 20.80 L 9.00 20.80 Q 6.80 20.80 5.72 19.72 L 5.48 19.48 Q 4.40 18.40 4.40 16.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cooking-pot-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 10.00 Q 4.40 8.80 5.60 8.80 L 18.40 8.80 Q 19.60 8.80 19.60 10.00 L 19.60 16.20 Q 19.60 18.40 18.52 19.48 L 18.28 19.72 Q 17.20 20.80 15.00 20.80 L 9.00 20.80 Q 6.80 20.80 5.72 19.72 L 5.48 19.48 Q 4.40 18.40 4.40 16.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cooking-pot-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cooking-pot-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cooking-pot-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 16.24,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cooking-pot-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.70 2.40 L 13.30 2.40 A 1.10 1.10 0 0 1 14.40 3.50 L 14.40 3.70 A 1.10 1.10 0 0 1 13.30 4.80 L 10.70 4.80 A 1.10 1.10 0 0 1 9.60 3.70 L 9.60 3.50 A 1.10 1.10 0 0 1 10.70 2.40 Z M 5.40 7.40 Q 4.20 7.40 4.91 6.43 L 5.69 5.37 Q 6.40 4.40 7.60 4.40 L 16.40 4.40 Q 17.60 4.40 18.31 5.37 L 19.09 6.43 Q 19.80 7.40 18.60 7.40 Z M 3.10 10.00 L 4.10 10.00 A 1.10 1.10 0 0 1 5.20 11.10 L 5.20 11.10 A 1.10 1.10 0 0 1 4.10 12.20 L 3.10 12.20 A 1.10 1.10 0 0 1 2.00 11.10 L 2.00 11.10 A 1.10 1.10 0 0 1 3.10 10.00 Z M 19.90 10.00 L 20.90 10.00 A 1.10 1.10 0 0 1 22.00 11.10 L 22.00 11.10 A 1.10 1.10 0 0 1 20.90 12.20 L 19.90 12.20 A 1.10 1.10 0 0 1 18.80 11.10 L 18.80 11.10 A 1.10 1.10 0 0 1 19.90 10.00 Z M 4.95 10.70 Q 4.95 9.50 6.15 9.50 L 18.95 9.50 Q 20.15 9.50 20.15 10.70 L 20.15 16.90 Q 20.15 19.10 19.07 20.18 L 18.83 20.42 Q 17.75 21.50 15.55 21.50 L 9.55 21.50 Q 7.35 21.50 6.27 20.42 L 6.03 20.18 Q 4.95 19.10 4.95 16.90 Z',
          fill: 'url(#gicon-cooking-pot-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cooking-pot-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cooking-pot-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.70 2.40 L 13.30 2.40 A 1.10 1.10 0 0 1 14.40 3.50 L 14.40 3.70 A 1.10 1.10 0 0 1 13.30 4.80 L 10.70 4.80 A 1.10 1.10 0 0 1 9.60 3.70 L 9.60 3.50 A 1.10 1.10 0 0 1 10.70 2.40 Z M 5.40 7.40 Q 4.20 7.40 4.91 6.43 L 5.69 5.37 Q 6.40 4.40 7.60 4.40 L 16.40 4.40 Q 17.60 4.40 18.31 5.37 L 19.09 6.43 Q 19.80 7.40 18.60 7.40 Z M 3.10 10.00 L 4.10 10.00 A 1.10 1.10 0 0 1 5.20 11.10 L 5.20 11.10 A 1.10 1.10 0 0 1 4.10 12.20 L 3.10 12.20 A 1.10 1.10 0 0 1 2.00 11.10 L 2.00 11.10 A 1.10 1.10 0 0 1 3.10 10.00 Z M 19.90 10.00 L 20.90 10.00 A 1.10 1.10 0 0 1 22.00 11.10 L 22.00 11.10 A 1.10 1.10 0 0 1 20.90 12.20 L 19.90 12.20 A 1.10 1.10 0 0 1 18.80 11.10 L 18.80 11.10 A 1.10 1.10 0 0 1 19.90 10.00 Z M 4.95 10.70 Q 4.95 9.50 6.15 9.50 L 18.95 9.50 Q 20.15 9.50 20.15 10.70 L 20.15 16.90 Q 20.15 19.10 19.07 20.18 L 18.83 20.42 Q 17.75 21.50 15.55 21.50 L 9.55 21.50 Q 7.35 21.50 6.27 20.42 L 6.03 20.18 Q 4.95 19.10 4.95 16.90 Z',
              fill: 'url(#gicon-cooking-pot-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 10.00 Q 4.40 8.80 5.60 8.80 L 18.40 8.80 Q 19.60 8.80 19.60 10.00 L 19.60 16.20 Q 19.60 18.40 18.52 19.48 L 18.28 19.72 Q 17.20 20.80 15.00 20.80 L 9.00 20.80 Q 6.80 20.80 5.72 19.72 L 5.48 19.48 Q 4.40 18.40 4.40 16.20 Z',
      fill: 'url(#gicon-cooking-pot-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 10.00 Q 4.40 8.80 5.60 8.80 L 18.40 8.80 Q 19.60 8.80 19.60 10.00 L 19.60 16.20 Q 19.60 18.40 18.52 19.48 L 18.28 19.72 Q 17.20 20.80 15.00 20.80 L 9.00 20.80 Q 6.80 20.80 5.72 19.72 L 5.48 19.48 Q 4.40 18.40 4.40 16.20 Z M 5.15 16.41 Q 5.15 18.09 6.03 18.97 L 6.23 19.17 Q 7.11 20.05 8.79 20.05 L 15.21 20.05 Q 16.89 20.05 17.77 19.17 L 17.97 18.97 Q 18.85 18.09 18.85 16.41 L 18.85 10.23 Q 18.85 9.55 18.18 9.55 L 5.83 9.55 Q 5.15 9.55 5.15 10.23 Z',
      fill: 'url(#gicon-cooking-pot-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
