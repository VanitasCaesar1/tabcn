import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'flame',
  name: 'Flame',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-flame-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-flame-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.36 5.10 Q 12.00 4.20 12.76 5.00 L 14.56 6.90 Q 15.80 8.20 16.54 9.84 L 16.90 10.62 Q 17.80 12.60 17.53 14.58 L 17.47 15.02 Q 17.20 17.00 15.94 18.44 L 15.66 18.76 Q 14.40 20.20 13.32 20.47 L 13.08 20.53 Q 12.00 20.80 10.92 20.53 L 10.68 20.47 Q 9.60 20.20 8.34 18.76 L 8.06 18.44 Q 6.80 17.00 6.53 15.02 L 6.47 14.58 Q 6.20 12.60 7.28 10.98 L 7.77 10.25 Q 8.60 9.00 9.47 7.78 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-flame-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.36 5.10 Q 12.00 4.20 12.76 5.00 L 14.56 6.90 Q 15.80 8.20 16.54 9.84 L 16.90 10.62 Q 17.80 12.60 17.53 14.58 L 17.47 15.02 Q 17.20 17.00 15.94 18.44 L 15.66 18.76 Q 14.40 20.20 13.32 20.47 L 13.08 20.53 Q 12.00 20.80 10.92 20.53 L 10.68 20.47 Q 9.60 20.20 8.34 18.76 L 8.06 18.44 Q 6.80 17.00 6.53 15.02 L 6.47 14.58 Q 6.20 12.60 7.28 10.98 L 7.77 10.25 Q 8.60 9.00 9.47 7.78 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flame-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flame-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flame-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14.49,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flame-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-flame-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.26 2.94 Q 12.00 2.00 12.90 2.79 L 15.14 4.75 Q 16.80 6.20 17.84 8.14 L 18.34 9.06 Q 19.60 11.40 19.42 13.65 L 19.38 14.15 Q 19.20 16.40 17.76 18.29 L 17.44 18.71 Q 16.00 20.60 14.20 21.05 L 13.80 21.15 Q 12.00 21.60 10.20 21.15 L 9.80 21.05 Q 8.00 20.60 6.56 18.71 L 6.24 18.29 Q 4.80 16.40 4.62 14.15 L 4.58 13.65 Q 4.40 11.40 5.84 9.69 L 6.44 8.98 Q 7.60 7.60 8.71 6.18 Z',
          fill: 'url(#gicon-flame-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flame-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-flame-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.26 2.94 Q 12.00 2.00 12.90 2.79 L 15.14 4.75 Q 16.80 6.20 17.84 8.14 L 18.34 9.06 Q 19.60 11.40 19.42 13.65 L 19.38 14.15 Q 19.20 16.40 17.76 18.29 L 17.44 18.71 Q 16.00 20.60 14.20 21.05 L 13.80 21.15 Q 12.00 21.60 10.20 21.15 L 9.80 21.05 Q 8.00 20.60 6.56 18.71 L 6.24 18.29 Q 4.80 16.40 4.62 14.15 L 4.58 13.65 Q 4.40 11.40 5.84 9.69 L 6.44 8.98 Q 7.60 7.60 8.71 6.18 Z',
              fill: 'url(#gicon-flame-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.36 5.10 Q 12.00 4.20 12.76 5.00 L 14.56 6.90 Q 15.80 8.20 16.54 9.84 L 16.90 10.62 Q 17.80 12.60 17.53 14.58 L 17.47 15.02 Q 17.20 17.00 15.94 18.44 L 15.66 18.76 Q 14.40 20.20 13.32 20.47 L 13.08 20.53 Q 12.00 20.80 10.92 20.53 L 10.68 20.47 Q 9.60 20.20 8.34 18.76 L 8.06 18.44 Q 6.80 17.00 6.53 15.02 L 6.47 14.58 Q 6.20 12.60 7.28 10.98 L 7.77 10.25 Q 8.60 9.00 9.47 7.78 Z',
      fill: 'url(#gicon-flame-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.36 5.10 Q 12.00 4.20 12.76 5.00 L 14.56 6.90 Q 15.80 8.20 16.54 9.84 L 16.90 10.62 Q 17.80 12.60 17.53 14.58 L 17.47 15.02 Q 17.20 17.00 15.94 18.44 L 15.66 18.76 Q 14.40 20.20 13.32 20.47 L 13.08 20.53 Q 12.00 20.80 10.92 20.53 L 10.68 20.47 Q 9.60 20.20 8.34 18.76 L 8.06 18.44 Q 6.80 17.00 6.53 15.02 L 6.47 14.58 Q 6.20 12.60 7.28 10.98 L 7.77 10.25 Q 8.60 9.00 9.47 7.78 Z M 9.78 8.63 Q 9.22 9.42 8.68 10.24 L 7.99 11.27 Q 6.98 12.78 7.22 14.53 L 7.27 14.92 Q 7.51 16.68 8.64 17.96 L 8.89 18.25 Q 10.01 19.53 10.91 19.75 L 11.10 19.80 Q 12.00 20.03 12.90 19.80 L 13.09 19.75 Q 13.99 19.53 15.11 18.25 L 15.36 17.96 Q 16.49 16.68 16.73 14.89 L 16.78 14.50 Q 17.03 12.71 16.25 11.01 L 15.70 9.79 Q 15.17 8.63 14.29 7.70 L 12.48 5.79 Q 12.08 5.38 11.75 5.85 Z',
      fill: 'url(#gicon-flame-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.53 12.05 Q 12.00 11.40 12.47 12.05 L 13.37 13.27 Q 14.20 14.40 14.06 15.66 L 14.04 15.94 Q 13.90 17.20 13.04 17.74 L 12.86 17.86 Q 12.00 18.40 11.14 17.86 L 10.96 17.74 Q 10.10 17.20 9.96 15.94 L 9.94 15.66 Q 9.80 14.40 10.63 13.27 Z',
      fill: 'url(#gicon-flame-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
