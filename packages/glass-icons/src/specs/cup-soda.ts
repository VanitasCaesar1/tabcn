import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cup-soda',
  name: 'Cup soda',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cup-soda-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cup-soda-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 9.99 Q 5.40 8.60 6.80 8.60 L 17.20 8.60 Q 18.60 8.60 18.40 9.99 L 17.14 18.82 Q 16.80 21.20 14.40 21.20 L 9.60 21.20 Q 7.20 21.20 6.86 18.82 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cup-soda-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 9.99 Q 5.40 8.60 6.80 8.60 L 17.20 8.60 Q 18.60 8.60 18.40 9.99 L 17.14 18.82 Q 16.80 21.20 14.40 21.20 L 9.60 21.20 Q 7.20 21.20 6.86 18.82 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cup-soda-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cup-soda-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cup-soda-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 16.41,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cup-soda-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.9,
      x2: 0,
      y2: 16.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cup-soda-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.90 11.00 L 10.90 3.21 L 15.85 1.56 A 1.10 1.10 0 0 1 16.55 3.64 L 13.10 4.79 L 13.10 11.00 A 1.10 1.10 0 0 1 10.90 11.00 Z M 5.80 6.80 L 18.20 6.80 A 1.40 1.40 0 0 1 19.60 8.20 L 19.60 8.20 A 1.40 1.40 0 0 1 18.20 9.60 L 5.80 9.60 A 1.40 1.40 0 0 1 4.40 8.20 L 4.40 8.20 A 1.40 1.40 0 0 1 5.80 6.80 Z M 6.20 10.64 Q 6.00 9.25 7.40 9.25 L 17.80 9.25 Q 19.20 9.25 19.00 10.64 L 17.74 19.47 Q 17.40 21.85 15.00 21.85 L 10.20 21.85 Q 7.80 21.85 7.46 19.47 Z',
          fill: 'url(#gicon-cup-soda-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cup-soda-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cup-soda-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.90 11.00 L 10.90 3.21 L 15.85 1.56 A 1.10 1.10 0 0 1 16.55 3.64 L 13.10 4.79 L 13.10 11.00 A 1.10 1.10 0 0 1 10.90 11.00 Z M 5.80 6.80 L 18.20 6.80 A 1.40 1.40 0 0 1 19.60 8.20 L 19.60 8.20 A 1.40 1.40 0 0 1 18.20 9.60 L 5.80 9.60 A 1.40 1.40 0 0 1 4.40 8.20 L 4.40 8.20 A 1.40 1.40 0 0 1 5.80 6.80 Z M 6.20 10.64 Q 6.00 9.25 7.40 9.25 L 17.80 9.25 Q 19.20 9.25 19.00 10.64 L 17.74 19.47 Q 17.40 21.85 15.00 21.85 L 10.20 21.85 Q 7.80 21.85 7.46 19.47 Z',
              fill: 'url(#gicon-cup-soda-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 9.99 Q 5.40 8.60 6.80 8.60 L 17.20 8.60 Q 18.60 8.60 18.40 9.99 L 17.14 18.82 Q 16.80 21.20 14.40 21.20 L 9.60 21.20 Q 7.20 21.20 6.86 18.82 Z',
      fill: 'url(#gicon-cup-soda-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 9.99 Q 5.40 8.60 6.80 8.60 L 17.20 8.60 Q 18.60 8.60 18.40 9.99 L 17.14 18.82 Q 16.80 21.20 14.40 21.20 L 9.60 21.20 Q 7.20 21.20 6.86 18.82 Z M 7.59 18.59 Q 7.85 20.45 9.73 20.45 L 14.27 20.45 Q 16.15 20.45 16.41 18.59 L 17.61 10.22 Q 17.74 9.35 16.86 9.35 L 7.14 9.35 Q 6.26 9.35 6.39 10.22 Z',
      fill: 'url(#gicon-cup-soda-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.10 14.80 A 1.90 1.90 0 1 1 13.90 14.80 A 1.90 1.90 0 1 1 10.10 14.80 Z',
      fill: 'url(#gicon-cup-soda-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
