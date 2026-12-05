import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'shuffle',
  name: 'Shuffle',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-shuffle-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-shuffle-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.20 17.32 Q 3.20 18.40 4.30 18.40 L 6.80 18.40 Q 8.40 18.40 9.36 17.12 L 15.28 9.16 Q 16.00 8.20 16.54 8.20 L 16.80 8.20 Q 17.20 8.20 17.20 8.60 L 17.20 9.75 Q 17.20 10.40 17.71 9.99 L 20.74 7.53 Q 21.40 7.00 20.74 6.47 L 17.71 4.01 Q 17.20 3.60 17.20 4.25 L 17.20 5.40 Q 17.20 5.80 16.80 5.80 L 15.66 5.80 Q 14.40 5.80 13.44 7.08 L 7.52 15.04 Q 6.80 16.00 5.60 16.00 L 4.30 16.00 Q 3.20 16.00 3.20 17.08 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-shuffle-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.20 17.32 Q 3.20 18.40 4.30 18.40 L 6.80 18.40 Q 8.40 18.40 9.36 17.12 L 15.28 9.16 Q 16.00 8.20 16.54 8.20 L 16.80 8.20 Q 17.20 8.20 17.20 8.60 L 17.20 9.75 Q 17.20 10.40 17.71 9.99 L 20.74 7.53 Q 21.40 7.00 20.74 6.47 L 17.71 4.01 Q 17.20 3.60 17.20 4.25 L 17.20 5.40 Q 17.20 5.80 16.80 5.80 L 15.66 5.80 Q 14.40 5.80 13.44 7.08 L 7.52 15.04 Q 6.80 16.00 5.60 16.00 L 4.30 16.00 Q 3.20 16.00 3.20 17.08 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shuffle-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shuffle-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shuffle-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 12.78,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-shuffle-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.20 6.68 Q 3.20 5.60 4.30 5.60 L 6.80 5.60 Q 8.40 5.60 9.36 6.88 L 15.28 14.84 Q 16.00 15.80 16.54 15.80 L 16.80 15.80 Q 17.20 15.80 17.20 15.40 L 17.20 14.25 Q 17.20 13.60 17.71 14.01 L 20.74 16.47 Q 21.40 17.00 20.74 17.53 L 17.71 19.99 Q 17.20 20.40 17.20 19.75 L 17.20 18.60 Q 17.20 18.20 16.80 18.20 L 15.66 18.20 Q 14.40 18.20 13.44 16.92 L 7.52 8.96 Q 6.80 8.00 5.60 8.00 L 4.30 8.00 Q 3.20 8.00 3.20 6.92 Z',
          fill: 'url(#gicon-shuffle-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-shuffle-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-shuffle-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.20 6.68 Q 3.20 5.60 4.30 5.60 L 6.80 5.60 Q 8.40 5.60 9.36 6.88 L 15.28 14.84 Q 16.00 15.80 16.54 15.80 L 16.80 15.80 Q 17.20 15.80 17.20 15.40 L 17.20 14.25 Q 17.20 13.60 17.71 14.01 L 20.74 16.47 Q 21.40 17.00 20.74 17.53 L 17.71 19.99 Q 17.20 20.40 17.20 19.75 L 17.20 18.60 Q 17.20 18.20 16.80 18.20 L 15.66 18.20 Q 14.40 18.20 13.44 16.92 L 7.52 8.96 Q 6.80 8.00 5.60 8.00 L 4.30 8.00 Q 3.20 8.00 3.20 6.92 Z',
              fill: 'url(#gicon-shuffle-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.20 17.32 Q 3.20 18.40 4.30 18.40 L 6.80 18.40 Q 8.40 18.40 9.36 17.12 L 15.28 9.16 Q 16.00 8.20 16.54 8.20 L 16.80 8.20 Q 17.20 8.20 17.20 8.60 L 17.20 9.75 Q 17.20 10.40 17.71 9.99 L 20.74 7.53 Q 21.40 7.00 20.74 6.47 L 17.71 4.01 Q 17.20 3.60 17.20 4.25 L 17.20 5.40 Q 17.20 5.80 16.80 5.80 L 15.66 5.80 Q 14.40 5.80 13.44 7.08 L 7.52 15.04 Q 6.80 16.00 5.60 16.00 L 4.30 16.00 Q 3.20 16.00 3.20 17.08 Z',
      fill: 'url(#gicon-shuffle-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.20 17.32 Q 3.20 18.40 4.30 18.40 L 6.80 18.40 Q 8.40 18.40 9.36 17.12 L 15.28 9.16 Q 16.00 8.20 16.54 8.20 L 16.80 8.20 Q 17.20 8.20 17.20 8.60 L 17.20 9.75 Q 17.20 10.40 17.71 9.99 L 20.74 7.53 Q 21.40 7.00 20.74 6.47 L 17.71 4.01 Q 17.20 3.60 17.20 4.25 L 17.20 5.40 Q 17.20 5.80 16.80 5.80 L 15.66 5.80 Q 14.40 5.80 13.44 7.08 L 7.52 15.04 Q 6.80 16.00 5.60 16.00 L 4.30 16.00 Q 3.20 16.00 3.20 17.08 Z M 3.95 17.16 Q 3.95 16.75 4.53 16.75 L 6.50 16.75 Q 7.18 16.75 7.58 16.21 L 14.13 7.41 Q 14.78 6.55 15.85 6.55 L 17.60 6.55 Q 17.95 6.55 17.95 6.20 L 17.95 5.52 Q 17.95 5.17 18.22 5.39 L 19.94 6.78 Q 20.21 7.00 19.94 7.22 L 18.22 8.61 Q 17.95 8.83 17.95 8.48 L 17.95 7.80 Q 17.95 7.45 17.60 7.45 L 16.30 7.45 Q 15.62 7.45 15.22 7.99 L 8.67 16.79 Q 8.02 17.65 6.95 17.65 L 4.53 17.65 Q 3.95 17.65 3.95 17.24 Z',
      fill: 'url(#gicon-shuffle-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
