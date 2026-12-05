import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pizza',
  name: 'Pizza',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pizza-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pizza-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.41 8.18 Q 3.60 6.80 5.11 6.26 L 10.30 4.41 Q 12.00 3.80 13.70 4.41 L 18.89 6.26 Q 20.40 6.80 19.59 8.18 L 12.81 19.62 Q 12.00 21.00 11.19 19.62 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pizza-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.41 8.18 Q 3.60 6.80 5.11 6.26 L 10.30 4.41 Q 12.00 3.80 13.70 4.41 L 18.89 6.26 Q 20.40 6.80 19.59 8.18 L 12.81 19.62 Q 12.00 21.00 11.19 19.62 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pizza-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pizza-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pizza-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 14.46,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pizza-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pizza-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.01 6.65 A 17.00 17.00 0 0 1 21.99 6.65 A 1.80 1.80 0 0 1 19.88 9.56 A 13.40 13.40 0 0 0 4.12 9.56 A 1.80 1.80 0 0 1 2.01 6.65 Z M 4.96 8.83 Q 4.15 7.45 5.66 6.91 L 10.85 5.06 Q 12.55 4.45 14.25 5.06 L 19.44 6.91 Q 20.95 7.45 20.14 8.83 L 13.36 20.27 Q 12.55 21.65 11.74 20.27 Z',
          fill: 'url(#gicon-pizza-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pizza-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pizza-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.01 6.65 A 17.00 17.00 0 0 1 21.99 6.65 A 1.80 1.80 0 0 1 19.88 9.56 A 13.40 13.40 0 0 0 4.12 9.56 A 1.80 1.80 0 0 1 2.01 6.65 Z M 4.96 8.83 Q 4.15 7.45 5.66 6.91 L 10.85 5.06 Q 12.55 4.45 14.25 5.06 L 19.44 6.91 Q 20.95 7.45 20.14 8.83 L 13.36 20.27 Q 12.55 21.65 11.74 20.27 Z',
              fill: 'url(#gicon-pizza-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.41 8.18 Q 3.60 6.80 5.11 6.26 L 10.30 4.41 Q 12.00 3.80 13.70 4.41 L 18.89 6.26 Q 20.40 6.80 19.59 8.18 L 12.81 19.62 Q 12.00 21.00 11.19 19.62 Z',
      fill: 'url(#gicon-pizza-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.41 8.18 Q 3.60 6.80 5.11 6.26 L 10.30 4.41 Q 12.00 3.80 13.70 4.41 L 18.89 6.26 Q 20.40 6.80 19.59 8.18 L 12.81 19.62 Q 12.00 21.00 11.19 19.62 Z M 11.45 18.60 Q 12.00 19.53 12.55 18.60 L 18.74 8.13 Q 19.29 7.20 18.28 6.84 L 13.20 5.03 Q 12.00 4.60 10.80 5.03 L 5.72 6.84 Q 4.71 7.20 5.26 8.13 Z',
      fill: 'url(#gicon-pizza-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.40 10.20 A 1.40 1.40 0 1 1 11.20 10.20 A 1.40 1.40 0 1 1 8.40 10.20 Z M 12.80 10.60 A 1.40 1.40 0 1 1 15.60 10.60 A 1.40 1.40 0 1 1 12.80 10.60 Z M 10.60 14.60 A 1.40 1.40 0 1 1 13.40 14.60 A 1.40 1.40 0 1 1 10.60 14.60 Z',
      fill: 'url(#gicon-pizza-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
