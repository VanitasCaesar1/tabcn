import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'shopping-basket',
  name: 'Shopping basket',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-shopping-basket-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-shopping-basket-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.70 11.77 Q 3.40 10.20 5.00 10.20 L 19.00 10.20 Q 20.60 10.20 20.30 11.77 L 19.13 17.85 Q 18.60 20.60 15.80 20.60 L 8.20 20.60 Q 5.40 20.60 4.87 17.85 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-shopping-basket-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.70 11.77 Q 3.40 10.20 5.00 10.20 L 19.00 10.20 Q 20.60 10.20 20.30 11.77 L 19.13 17.85 Q 18.60 20.60 15.80 20.60 L 8.20 20.60 Q 5.40 20.60 4.87 17.85 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-basket-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 11.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-basket-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-basket-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.2,
      x2: 0,
      y2: 16.65,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-basket-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-shopping-basket-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.28 10.23 L 9.68 4.43 A 1.25 1.25 0 0 0 7.52 3.17 L 4.12 8.97 A 1.25 1.25 0 0 0 6.28 10.23 Z M 19.88 8.97 L 16.48 3.17 A 1.25 1.25 0 0 0 14.32 4.43 L 17.72 10.23 A 1.25 1.25 0 0 0 19.88 8.97 Z M 3.60 8.60 L 20.40 8.60 A 1.40 1.40 0 0 1 21.80 10.00 L 21.80 10.20 A 1.40 1.40 0 0 1 20.40 11.60 L 3.60 11.60 A 1.40 1.40 0 0 1 2.20 10.20 L 2.20 10.00 A 1.40 1.40 0 0 1 3.60 8.60 Z',
          fill: 'url(#gicon-shopping-basket-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-shopping-basket-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-shopping-basket-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.28 10.23 L 9.68 4.43 A 1.25 1.25 0 0 0 7.52 3.17 L 4.12 8.97 A 1.25 1.25 0 0 0 6.28 10.23 Z M 19.88 8.97 L 16.48 3.17 A 1.25 1.25 0 0 0 14.32 4.43 L 17.72 10.23 A 1.25 1.25 0 0 0 19.88 8.97 Z M 3.60 8.60 L 20.40 8.60 A 1.40 1.40 0 0 1 21.80 10.00 L 21.80 10.20 A 1.40 1.40 0 0 1 20.40 11.60 L 3.60 11.60 A 1.40 1.40 0 0 1 2.20 10.20 L 2.20 10.00 A 1.40 1.40 0 0 1 3.60 8.60 Z',
              fill: 'url(#gicon-shopping-basket-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.70 11.77 Q 3.40 10.20 5.00 10.20 L 19.00 10.20 Q 20.60 10.20 20.30 11.77 L 19.13 17.85 Q 18.60 20.60 15.80 20.60 L 8.20 20.60 Q 5.40 20.60 4.87 17.85 Z',
      fill: 'url(#gicon-shopping-basket-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.70 11.77 Q 3.40 10.20 5.00 10.20 L 19.00 10.20 Q 20.60 10.20 20.30 11.77 L 19.13 17.85 Q 18.60 20.60 15.80 20.60 L 8.20 20.60 Q 5.40 20.60 4.87 17.85 Z M 5.59 17.62 Q 6.02 19.85 8.29 19.85 L 15.71 19.85 Q 17.98 19.85 18.41 17.62 L 19.49 12.01 Q 19.69 10.95 18.62 10.95 L 5.38 10.95 Q 4.31 10.95 4.51 12.01 Z',
      fill: 'url(#gicon-shopping-basket-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.80 13.00 L 8.80 13.00 A 0.80 0.80 0 0 1 9.60 13.80 L 9.60 17.00 A 0.80 0.80 0 0 1 8.80 17.80 L 8.80 17.80 A 0.80 0.80 0 0 1 8.00 17.00 L 8.00 13.80 A 0.80 0.80 0 0 1 8.80 13.00 Z M 12.00 13.00 L 12.00 13.00 A 0.80 0.80 0 0 1 12.80 13.80 L 12.80 17.00 A 0.80 0.80 0 0 1 12.00 17.80 L 12.00 17.80 A 0.80 0.80 0 0 1 11.20 17.00 L 11.20 13.80 A 0.80 0.80 0 0 1 12.00 13.00 Z M 15.20 13.00 L 15.20 13.00 A 0.80 0.80 0 0 1 16.00 13.80 L 16.00 17.00 A 0.80 0.80 0 0 1 15.20 17.80 L 15.20 17.80 A 0.80 0.80 0 0 1 14.40 17.00 L 14.40 13.80 A 0.80 0.80 0 0 1 15.20 13.00 Z',
      fill: 'url(#gicon-shopping-basket-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
