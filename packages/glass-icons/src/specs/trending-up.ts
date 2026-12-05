import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'trending-up',
  name: 'Trending up',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-trending-up-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-trending-up-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 4.60 L 16.00 4.60 A 3.60 3.60 0 0 1 19.60 8.20 L 19.60 17.40 A 3.60 3.60 0 0 1 16.00 21.00 L 6.00 21.00 A 3.60 3.60 0 0 1 2.40 17.40 L 2.40 8.20 A 3.60 3.60 0 0 1 6.00 4.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-trending-up-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 4.60 L 16.00 4.60 A 3.60 3.60 0 0 1 19.60 8.20 L 19.60 17.40 A 3.60 3.60 0 0 1 16.00 21.00 L 6.00 21.00 A 3.60 3.60 0 0 1 2.40 17.40 L 2.40 8.20 A 3.60 3.60 0 0 1 6.00 4.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trending-up-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 19,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trending-up-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trending-up-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 14.77,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trending-up-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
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
      mask: 'url(#gicon-trending-up-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.00 2.60 L 18.00 2.60 A 3.60 3.60 0 0 1 21.60 6.20 L 21.60 15.40 A 3.60 3.60 0 0 1 18.00 19.00 L 8.00 19.00 A 3.60 3.60 0 0 1 4.40 15.40 L 4.40 6.20 A 3.60 3.60 0 0 1 8.00 2.60 Z',
          fill: 'url(#gicon-trending-up-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-trending-up-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-trending-up-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.00 2.60 L 18.00 2.60 A 3.60 3.60 0 0 1 21.60 6.20 L 21.60 15.40 A 3.60 3.60 0 0 1 18.00 19.00 L 8.00 19.00 A 3.60 3.60 0 0 1 4.40 15.40 L 4.40 6.20 A 3.60 3.60 0 0 1 8.00 2.60 Z',
              fill: 'url(#gicon-trending-up-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 4.60 L 16.00 4.60 A 3.60 3.60 0 0 1 19.60 8.20 L 19.60 17.40 A 3.60 3.60 0 0 1 16.00 21.00 L 6.00 21.00 A 3.60 3.60 0 0 1 2.40 17.40 L 2.40 8.20 A 3.60 3.60 0 0 1 6.00 4.60 Z',
      fill: 'url(#gicon-trending-up-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 4.60 L 16.00 4.60 A 3.60 3.60 0 0 1 19.60 8.20 L 19.60 17.40 A 3.60 3.60 0 0 1 16.00 21.00 L 6.00 21.00 A 3.60 3.60 0 0 1 2.40 17.40 L 2.40 8.20 A 3.60 3.60 0 0 1 6.00 4.60 Z M 6.00 5.35 A 2.85 2.85 0 0 0 3.15 8.20 L 3.15 17.40 A 2.85 2.85 0 0 0 6.00 20.25 L 16.00 20.25 A 2.85 2.85 0 0 0 18.85 17.40 L 18.85 8.20 A 2.85 2.85 0 0 0 16.00 5.35 Z',
      fill: 'url(#gicon-trending-up-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.39 15.41 L 8.72 10.96 L 11.49 13.13 L 14.96 9.14 A 0.85 0.85 0 0 1 16.24 10.26 L 11.71 15.47 L 8.88 13.24 L 5.61 16.59 A 0.85 0.85 0 0 1 4.39 15.41 Z M 13.74 9.61 Q 13.30 9.20 13.88 9.05 L 16.62 8.35 Q 17.20 8.20 17.08 8.79 L 16.52 11.51 Q 16.40 12.10 15.96 11.69 Z',
      fill: 'url(#gicon-trending-up-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
