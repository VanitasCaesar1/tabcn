import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'popcorn',
  name: 'Popcorn',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-popcorn-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-popcorn-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.48 10.77 Q 4.20 9.40 5.60 9.40 L 18.40 9.40 Q 19.80 9.40 19.52 10.77 L 17.84 19.04 Q 17.40 21.20 15.20 21.20 L 8.80 21.20 Q 6.60 21.20 6.16 19.04 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-popcorn-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.48 10.77 Q 4.20 9.40 5.60 9.40 L 18.40 9.40 Q 19.80 9.40 19.52 10.77 L 17.84 19.04 Q 17.40 21.20 15.20 21.20 L 8.80 21.20 Q 6.60 21.20 6.16 19.04 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-popcorn-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.85,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-popcorn-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-popcorn-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 16.72,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-popcorn-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-popcorn-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.40 7.60 A 3.20 3.20 0 1 1 10.80 7.60 A 3.20 3.20 0 1 1 4.40 7.60 Z M 8.40 6.00 A 3.60 3.60 0 1 1 15.60 6.00 A 3.60 3.60 0 1 1 8.40 6.00 Z M 13.20 7.60 A 3.20 3.20 0 1 1 19.60 7.60 A 3.20 3.20 0 1 1 13.20 7.60 Z M 5.08 11.42 Q 4.80 10.05 6.20 10.05 L 19.00 10.05 Q 20.40 10.05 20.12 11.42 L 18.44 19.69 Q 18.00 21.85 15.80 21.85 L 9.40 21.85 Q 7.20 21.85 6.76 19.69 Z',
          fill: 'url(#gicon-popcorn-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-popcorn-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-popcorn-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.40 7.60 A 3.20 3.20 0 1 1 10.80 7.60 A 3.20 3.20 0 1 1 4.40 7.60 Z M 8.40 6.00 A 3.60 3.60 0 1 1 15.60 6.00 A 3.60 3.60 0 1 1 8.40 6.00 Z M 13.20 7.60 A 3.20 3.20 0 1 1 19.60 7.60 A 3.20 3.20 0 1 1 13.20 7.60 Z M 5.08 11.42 Q 4.80 10.05 6.20 10.05 L 19.00 10.05 Q 20.40 10.05 20.12 11.42 L 18.44 19.69 Q 18.00 21.85 15.80 21.85 L 9.40 21.85 Q 7.20 21.85 6.76 19.69 Z',
              fill: 'url(#gicon-popcorn-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.48 10.77 Q 4.20 9.40 5.60 9.40 L 18.40 9.40 Q 19.80 9.40 19.52 10.77 L 17.84 19.04 Q 17.40 21.20 15.20 21.20 L 8.80 21.20 Q 6.60 21.20 6.16 19.04 Z',
      fill: 'url(#gicon-popcorn-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.48 10.77 Q 4.20 9.40 5.60 9.40 L 18.40 9.40 Q 19.80 9.40 19.52 10.77 L 17.84 19.04 Q 17.40 21.20 15.20 21.20 L 8.80 21.20 Q 6.60 21.20 6.16 19.04 Z M 6.88 18.81 Q 7.21 20.45 8.89 20.45 L 15.11 20.45 Q 16.79 20.45 17.12 18.81 L 18.71 11.01 Q 18.88 10.15 18.01 10.15 L 5.99 10.15 Q 5.12 10.15 5.29 11.01 Z',
      fill: 'url(#gicon-popcorn-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.20 11.34 L 10.80 19.14 A 0.80 0.80 0 0 1 9.20 19.26 L 8.60 11.46 A 0.80 0.80 0 0 1 10.20 11.34 Z M 15.40 11.46 L 14.80 19.26 A 0.80 0.80 0 0 1 13.20 19.14 L 13.80 11.34 A 0.80 0.80 0 0 1 15.40 11.46 Z',
      fill: 'url(#gicon-popcorn-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
