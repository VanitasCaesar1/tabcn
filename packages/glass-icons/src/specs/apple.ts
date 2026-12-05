import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'apple',
  name: 'Apple',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-apple-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-apple-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.87 7.20 Q 12.00 7.60 13.13 7.20 L 13.87 6.94 Q 15.40 6.40 17.29 7.66 L 17.71 7.94 Q 19.60 9.20 19.43 12.20 L 19.38 13.05 Q 19.20 16.20 17.40 18.45 L 16.82 19.17 Q 15.20 21.20 13.76 20.66 L 13.31 20.49 Q 12.00 20.00 10.69 20.49 L 10.24 20.66 Q 8.80 21.20 7.18 19.17 L 6.60 18.45 Q 4.80 16.20 4.62 13.05 L 4.57 12.20 Q 4.40 9.20 6.29 7.94 L 6.71 7.66 Q 8.60 6.40 10.13 6.94 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-apple-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.87 7.20 Q 12.00 7.60 13.13 7.20 L 13.87 6.94 Q 15.40 6.40 17.29 7.66 L 17.71 7.94 Q 19.60 9.20 19.43 12.20 L 19.38 13.05 Q 19.20 16.20 17.40 18.45 L 16.82 19.17 Q 15.20 21.20 13.76 20.66 L 13.31 20.49 Q 12.00 20.00 10.69 20.49 L 10.24 20.66 Q 8.80 21.20 7.18 19.17 L 6.60 18.45 Q 4.80 16.20 4.62 13.05 L 4.57 12.20 Q 4.40 9.20 6.29 7.94 L 6.71 7.66 Q 8.60 6.40 10.13 6.94 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-apple-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-apple-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-apple-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 15.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-apple-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.10 6.80 L 13.10 2.60 A 1.10 1.10 0 0 0 10.90 2.60 L 10.90 6.80 A 1.10 1.10 0 0 0 13.10 6.80 Z M 12.98 5.98 Q 12.20 5.80 12.71 5.18 L 14.11 3.48 Q 15.00 2.40 16.26 2.94 L 16.79 3.17 Q 17.80 3.60 17.00 4.35 L 15.82 5.44 Q 14.80 6.40 13.63 6.13 Z M 11.52 7.95 Q 12.65 8.35 13.78 7.95 L 14.52 7.69 Q 16.05 7.15 17.94 8.41 L 18.36 8.69 Q 20.25 9.95 20.08 12.95 L 20.03 13.80 Q 19.85 16.95 18.05 19.20 L 17.47 19.92 Q 15.85 21.95 14.41 21.41 L 13.96 21.24 Q 12.65 20.75 11.34 21.24 L 10.89 21.41 Q 9.45 21.95 7.83 19.92 L 7.25 19.20 Q 5.45 16.95 5.27 13.80 L 5.22 12.95 Q 5.05 9.95 6.94 8.69 L 7.36 8.41 Q 9.25 7.15 10.78 7.69 Z',
          fill: 'url(#gicon-apple-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-apple-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-apple-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 13.10 6.80 L 13.10 2.60 A 1.10 1.10 0 0 0 10.90 2.60 L 10.90 6.80 A 1.10 1.10 0 0 0 13.10 6.80 Z M 12.98 5.98 Q 12.20 5.80 12.71 5.18 L 14.11 3.48 Q 15.00 2.40 16.26 2.94 L 16.79 3.17 Q 17.80 3.60 17.00 4.35 L 15.82 5.44 Q 14.80 6.40 13.63 6.13 Z M 11.52 7.95 Q 12.65 8.35 13.78 7.95 L 14.52 7.69 Q 16.05 7.15 17.94 8.41 L 18.36 8.69 Q 20.25 9.95 20.08 12.95 L 20.03 13.80 Q 19.85 16.95 18.05 19.20 L 17.47 19.92 Q 15.85 21.95 14.41 21.41 L 13.96 21.24 Q 12.65 20.75 11.34 21.24 L 10.89 21.41 Q 9.45 21.95 7.83 19.92 L 7.25 19.20 Q 5.45 16.95 5.27 13.80 L 5.22 12.95 Q 5.05 9.95 6.94 8.69 L 7.36 8.41 Q 9.25 7.15 10.78 7.69 Z',
              fill: 'url(#gicon-apple-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.87 7.20 Q 12.00 7.60 13.13 7.20 L 13.87 6.94 Q 15.40 6.40 17.29 7.66 L 17.71 7.94 Q 19.60 9.20 19.43 12.20 L 19.38 13.05 Q 19.20 16.20 17.40 18.45 L 16.82 19.17 Q 15.20 21.20 13.76 20.66 L 13.31 20.49 Q 12.00 20.00 10.69 20.49 L 10.24 20.66 Q 8.80 21.20 7.18 19.17 L 6.60 18.45 Q 4.80 16.20 4.62 13.05 L 4.57 12.20 Q 4.40 9.20 6.29 7.94 L 6.71 7.66 Q 8.60 6.40 10.13 6.94 Z',
      fill: 'url(#gicon-apple-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.87 7.20 Q 12.00 7.60 13.13 7.20 L 13.87 6.94 Q 15.40 6.40 17.29 7.66 L 17.71 7.94 Q 19.60 9.20 19.43 12.20 L 19.38 13.05 Q 19.20 16.20 17.40 18.45 L 16.82 19.17 Q 15.20 21.20 13.76 20.66 L 13.31 20.49 Q 12.00 20.00 10.69 20.49 L 10.24 20.66 Q 8.80 21.20 7.18 19.17 L 6.60 18.45 Q 4.80 16.20 4.62 13.05 L 4.57 12.20 Q 4.40 9.20 6.29 7.94 L 6.71 7.66 Q 8.60 6.40 10.13 6.94 Z M 10.19 7.76 Q 8.70 7.23 7.14 8.27 L 6.76 8.53 Q 5.17 9.59 5.31 12.06 L 5.38 13.25 Q 5.54 15.92 7.11 17.89 L 7.75 18.69 Q 9.05 20.31 10.38 19.81 L 11.18 19.51 Q 12.00 19.20 12.82 19.51 L 13.62 19.81 Q 14.95 20.31 16.25 18.69 L 16.89 17.89 Q 18.46 15.92 18.62 13.25 L 18.69 12.06 Q 18.83 9.59 17.24 8.53 L 16.86 8.27 Q 15.30 7.23 13.81 7.76 L 12.64 8.17 Q 12.00 8.40 11.36 8.17 Z',
      fill: 'url(#gicon-apple-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
