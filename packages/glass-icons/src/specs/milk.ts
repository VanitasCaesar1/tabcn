import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'milk',
  name: 'Milk',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-milk-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-milk-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.60 9.60 Q 4.60 8.40 5.35 7.46 L 8.33 3.70 Q 9.20 2.60 10.13 3.64 L 13.60 7.51 Q 14.40 8.40 14.40 9.60 L 14.40 19.20 Q 14.40 21.40 12.20 21.40 L 6.80 21.40 Q 4.60 21.40 4.60 19.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-milk-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.60 9.60 Q 4.60 8.40 5.35 7.46 L 8.33 3.70 Q 9.20 2.60 10.13 3.64 L 13.60 7.51 Q 14.40 8.40 14.40 9.60 L 14.40 19.20 Q 14.40 21.40 12.20 21.40 L 6.80 21.40 Q 4.60 21.40 4.60 19.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milk-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milk-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milk-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milk-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.8,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-milk-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 6.80 Q 5.60 5.20 6.83 4.18 L 7.97 3.22 Q 9.20 2.20 10.80 2.20 L 15.20 2.20 Q 16.80 2.20 17.59 3.59 L 18.61 5.41 Q 19.40 6.80 19.40 8.40 L 19.40 18.20 Q 19.40 19.80 17.88 20.31 L 16.12 20.89 Q 14.60 21.40 13.02 21.12 L 7.18 20.08 Q 5.60 19.80 5.60 18.20 Z',
          fill: 'url(#gicon-milk-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-milk-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-milk-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 6.80 Q 5.60 5.20 6.83 4.18 L 7.97 3.22 Q 9.20 2.20 10.80 2.20 L 15.20 2.20 Q 16.80 2.20 17.59 3.59 L 18.61 5.41 Q 19.40 6.80 19.40 8.40 L 19.40 18.20 Q 19.40 19.80 17.88 20.31 L 16.12 20.89 Q 14.60 21.40 13.02 21.12 L 7.18 20.08 Q 5.60 19.80 5.60 18.20 Z',
              fill: 'url(#gicon-milk-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.60 9.60 Q 4.60 8.40 5.35 7.46 L 8.33 3.70 Q 9.20 2.60 10.13 3.64 L 13.60 7.51 Q 14.40 8.40 14.40 9.60 L 14.40 19.20 Q 14.40 21.40 12.20 21.40 L 6.80 21.40 Q 4.60 21.40 4.60 19.20 Z',
      fill: 'url(#gicon-milk-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.60 9.60 Q 4.60 8.40 5.35 7.46 L 8.33 3.70 Q 9.20 2.60 10.13 3.64 L 13.60 7.51 Q 14.40 8.40 14.40 9.60 L 14.40 19.20 Q 14.40 21.40 12.20 21.40 L 6.80 21.40 Q 4.60 21.40 4.60 19.20 Z M 5.35 18.97 Q 5.35 20.65 7.03 20.65 L 11.97 20.65 Q 13.65 20.65 13.65 18.97 L 13.65 9.36 Q 13.65 8.69 13.20 8.18 L 9.82 4.41 Q 9.24 3.76 8.69 4.45 L 5.77 8.13 Q 5.35 8.66 5.35 9.34 Z',
      fill: 'url(#gicon-milk-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.50 11.80 L 10.50 11.80 A 1.40 1.40 0 0 1 11.90 13.20 L 11.90 15.60 A 1.40 1.40 0 0 1 10.50 17.00 L 8.50 17.00 A 1.40 1.40 0 0 1 7.10 15.60 L 7.10 13.20 A 1.40 1.40 0 0 1 8.50 11.80 Z',
      fill: 'url(#gicon-milk-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
