import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ribbon',
  name: 'Ribbon',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ribbon-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ribbon-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.02 3.50 Q 12.00 2.60 13.98 3.50 L 14.58 3.77 Q 16.40 4.60 16.57 6.59 L 16.63 7.41 Q 16.80 9.40 15.52 10.94 L 12.77 14.28 Q 12.00 15.20 11.23 14.28 L 8.48 10.94 Q 7.20 9.40 7.37 7.41 L 7.43 6.59 Q 7.60 4.60 9.42 3.77 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ribbon-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.02 3.50 Q 12.00 2.60 13.98 3.50 L 14.58 3.77 Q 16.40 4.60 16.57 6.59 L 16.63 7.41 Q 16.80 9.40 15.52 10.94 L 12.77 14.28 Q 12.00 15.20 11.23 14.28 L 8.48 10.94 Q 7.20 9.40 7.37 7.41 L 7.43 6.59 Q 7.60 4.60 9.42 3.77 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ribbon-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ribbon-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ribbon-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 10.41,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ribbon-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 11.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ribbon-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.11 14.86 L 7.71 21.86 A 1.40 1.40 0 0 1 5.49 20.14 L 10.89 13.14 A 1.40 1.40 0 0 1 13.11 14.86 Z M 13.11 13.14 L 18.51 20.14 A 1.40 1.40 0 0 1 16.29 21.86 L 10.89 14.86 A 1.40 1.40 0 0 1 13.11 13.14 Z M 10.62 4.20 Q 12.60 3.30 14.58 4.20 L 15.18 4.47 Q 17.00 5.30 17.17 7.29 L 17.23 8.11 Q 17.40 10.10 16.12 11.64 L 13.37 14.98 Q 12.60 15.90 11.83 14.98 L 9.08 11.64 Q 7.80 10.10 7.97 8.11 L 8.03 7.29 Q 8.20 5.30 10.02 4.47 Z',
          fill: 'url(#gicon-ribbon-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ribbon-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ribbon-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 13.11 14.86 L 7.71 21.86 A 1.40 1.40 0 0 1 5.49 20.14 L 10.89 13.14 A 1.40 1.40 0 0 1 13.11 14.86 Z M 13.11 13.14 L 18.51 20.14 A 1.40 1.40 0 0 1 16.29 21.86 L 10.89 14.86 A 1.40 1.40 0 0 1 13.11 13.14 Z M 10.62 4.20 Q 12.60 3.30 14.58 4.20 L 15.18 4.47 Q 17.00 5.30 17.17 7.29 L 17.23 8.11 Q 17.40 10.10 16.12 11.64 L 13.37 14.98 Q 12.60 15.90 11.83 14.98 L 9.08 11.64 Q 7.80 10.10 7.97 8.11 L 8.03 7.29 Q 8.20 5.30 10.02 4.47 Z',
              fill: 'url(#gicon-ribbon-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.02 3.50 Q 12.00 2.60 13.98 3.50 L 14.58 3.77 Q 16.40 4.60 16.57 6.59 L 16.63 7.41 Q 16.80 9.40 15.52 10.94 L 12.77 14.28 Q 12.00 15.20 11.23 14.28 L 8.48 10.94 Q 7.20 9.40 7.37 7.41 L 7.43 6.59 Q 7.60 4.60 9.42 3.77 Z',
      fill: 'url(#gicon-ribbon-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.02 3.50 Q 12.00 2.60 13.98 3.50 L 14.58 3.77 Q 16.40 4.60 16.57 6.59 L 16.63 7.41 Q 16.80 9.40 15.52 10.94 L 12.77 14.28 Q 12.00 15.20 11.23 14.28 L 8.48 10.94 Q 7.20 9.40 7.37 7.41 L 7.43 6.59 Q 7.60 4.60 9.42 3.77 Z M 9.65 4.49 Q 8.31 5.10 8.19 6.57 L 8.10 7.69 Q 7.97 9.16 8.91 10.29 L 11.57 13.50 Q 12.00 14.02 12.43 13.50 L 15.09 10.29 Q 16.03 9.16 15.90 7.69 L 15.81 6.57 Q 15.69 5.10 14.35 4.49 L 13.66 4.18 Q 12.00 3.42 10.34 4.18 Z',
      fill: 'url(#gicon-ribbon-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.44 6.90 Q 12.00 6.20 12.56 6.90 L 13.04 7.50 Q 13.60 8.20 13.20 9.00 L 12.40 10.60 Q 12.00 11.40 11.60 10.60 L 10.80 9.00 Q 10.40 8.20 10.96 7.50 Z',
      fill: 'url(#gicon-ribbon-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
