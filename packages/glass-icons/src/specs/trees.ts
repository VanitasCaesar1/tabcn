import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'trees',
  name: 'Trees',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-trees-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-trees-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.36 3.61 Q 9.00 2.60 9.64 3.61 L 14.06 10.56 Q 14.60 11.40 13.60 11.40 L 12.60 11.40 Q 12.20 11.40 12.38 11.76 L 14.82 16.64 Q 15.40 17.80 14.10 17.80 L 3.90 17.80 Q 2.60 17.80 3.18 16.64 L 5.62 11.76 Q 5.80 11.40 5.40 11.40 L 4.40 11.40 Q 3.40 11.40 3.94 10.56 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-trees-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.36 3.61 Q 9.00 2.60 9.64 3.61 L 14.06 10.56 Q 14.60 11.40 13.60 11.40 L 12.60 11.40 Q 12.20 11.40 12.38 11.76 L 14.82 16.64 Q 15.40 17.80 14.10 17.80 L 3.90 17.80 Q 2.60 17.80 3.18 16.64 L 5.62 11.76 Q 5.80 11.40 5.40 11.40 L 4.40 11.40 Q 3.40 11.40 3.94 10.56 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trees-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trees-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.8,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trees-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-trees-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 12.02,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-trees-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.45 5.76 Q 16.00 4.80 16.55 5.76 L 21.15 13.82 Q 21.60 14.60 20.70 14.60 L 19.40 14.60 Q 19.00 14.60 19.20 14.95 L 21.01 18.16 Q 21.60 19.20 20.40 19.20 L 11.60 19.20 Q 10.40 19.20 10.99 18.16 L 12.80 14.95 Q 13.00 14.60 12.60 14.60 L 11.30 14.60 Q 10.40 14.60 10.85 13.82 Z M 15.80 17.40 L 16.20 17.40 A 1.00 1.00 0 0 1 17.20 18.40 L 17.20 20.80 A 1.00 1.00 0 0 1 16.20 21.80 L 15.80 21.80 A 1.00 1.00 0 0 1 14.80 20.80 L 14.80 18.40 A 1.00 1.00 0 0 1 15.80 17.40 Z M 9.01 4.36 Q 9.65 3.35 10.29 4.36 L 14.71 11.31 Q 15.25 12.15 14.25 12.15 L 13.25 12.15 Q 12.85 12.15 13.03 12.51 L 15.47 17.39 Q 16.05 18.55 14.75 18.55 L 4.55 18.55 Q 3.25 18.55 3.83 17.39 L 6.27 12.51 Q 6.45 12.15 6.05 12.15 L 5.05 12.15 Q 4.05 12.15 4.59 11.31 Z',
          fill: 'url(#gicon-trees-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-trees-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 16.80 L 9.20 16.80 A 1.10 1.10 0 0 1 10.30 17.90 L 10.30 20.70 A 1.10 1.10 0 0 1 9.20 21.80 L 8.80 21.80 A 1.10 1.10 0 0 1 7.70 20.70 L 7.70 17.90 A 1.10 1.10 0 0 1 8.80 16.80 Z',
          fill: 'url(#gicon-trees-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-trees-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-trees-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 15.45 5.76 Q 16.00 4.80 16.55 5.76 L 21.15 13.82 Q 21.60 14.60 20.70 14.60 L 19.40 14.60 Q 19.00 14.60 19.20 14.95 L 21.01 18.16 Q 21.60 19.20 20.40 19.20 L 11.60 19.20 Q 10.40 19.20 10.99 18.16 L 12.80 14.95 Q 13.00 14.60 12.60 14.60 L 11.30 14.60 Q 10.40 14.60 10.85 13.82 Z M 15.80 17.40 L 16.20 17.40 A 1.00 1.00 0 0 1 17.20 18.40 L 17.20 20.80 A 1.00 1.00 0 0 1 16.20 21.80 L 15.80 21.80 A 1.00 1.00 0 0 1 14.80 20.80 L 14.80 18.40 A 1.00 1.00 0 0 1 15.80 17.40 Z M 9.01 4.36 Q 9.65 3.35 10.29 4.36 L 14.71 11.31 Q 15.25 12.15 14.25 12.15 L 13.25 12.15 Q 12.85 12.15 13.03 12.51 L 15.47 17.39 Q 16.05 18.55 14.75 18.55 L 4.55 18.55 Q 3.25 18.55 3.83 17.39 L 6.27 12.51 Q 6.45 12.15 6.05 12.15 L 5.05 12.15 Q 4.05 12.15 4.59 11.31 Z',
              fill: 'url(#gicon-trees-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 8.80 16.80 L 9.20 16.80 A 1.10 1.10 0 0 1 10.30 17.90 L 10.30 20.70 A 1.10 1.10 0 0 1 9.20 21.80 L 8.80 21.80 A 1.10 1.10 0 0 1 7.70 20.70 L 7.70 17.90 A 1.10 1.10 0 0 1 8.80 16.80 Z',
              fill: 'url(#gicon-trees-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.36 3.61 Q 9.00 2.60 9.64 3.61 L 14.06 10.56 Q 14.60 11.40 13.60 11.40 L 12.60 11.40 Q 12.20 11.40 12.38 11.76 L 14.82 16.64 Q 15.40 17.80 14.10 17.80 L 3.90 17.80 Q 2.60 17.80 3.18 16.64 L 5.62 11.76 Q 5.80 11.40 5.40 11.40 L 4.40 11.40 Q 3.40 11.40 3.94 10.56 Z',
      fill: 'url(#gicon-trees-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.36 3.61 Q 9.00 2.60 9.64 3.61 L 14.06 10.56 Q 14.60 11.40 13.60 11.40 L 12.60 11.40 Q 12.20 11.40 12.38 11.76 L 14.82 16.64 Q 15.40 17.80 14.10 17.80 L 3.90 17.80 Q 2.60 17.80 3.18 16.64 L 5.62 11.76 Q 5.80 11.40 5.40 11.40 L 4.40 11.40 Q 3.40 11.40 3.94 10.56 Z M 5.02 10.25 Q 4.77 10.65 5.24 10.65 L 6.66 10.65 Q 7.01 10.65 6.86 10.96 L 4.16 16.36 Q 3.81 17.05 4.59 17.05 L 13.41 17.05 Q 14.19 17.05 13.84 16.36 L 11.14 10.96 Q 10.99 10.65 11.34 10.65 L 12.76 10.65 Q 13.23 10.65 12.98 10.25 L 9.36 4.57 Q 9.00 4.00 8.64 4.57 Z',
      fill: 'url(#gicon-trees-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
