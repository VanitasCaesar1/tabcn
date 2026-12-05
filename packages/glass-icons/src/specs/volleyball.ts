import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'volleyball',
  name: 'Volleyball',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-volleyball-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-volleyball-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volleyball-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volleyball-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volleyball-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volleyball-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volleyball-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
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
      mask: 'url(#gicon-volleyball-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 12.60 A 9.00 9.00 0 1 1 21.60 12.60 A 9.00 9.00 0 1 1 3.60 12.60 Z',
          fill: 'url(#gicon-volleyball-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-volleyball-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-volleyball-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 12.60 A 9.00 9.00 0 1 1 21.60 12.60 A 9.00 9.00 0 1 1 3.60 12.60 Z',
              fill: 'url(#gicon-volleyball-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
      fill: 'url(#gicon-volleyball-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z M 3.75 12.00 A 8.25 8.25 0 1 0 20.25 12.00 A 8.25 8.25 0 1 0 3.75 12.00 Z',
      fill: 'url(#gicon-volleyball-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.29 12.14 L 10.37 7.60 L 11.29 3.06 A 0.72 0.72 0 0 1 12.71 3.34 L 11.83 7.60 L 12.71 11.86 A 0.72 0.72 0 0 1 11.29 12.14 Z M 12.31 12.65 L 8.56 14.43 L 4.81 16.99 A 0.72 0.72 0 0 1 3.99 15.81 L 7.84 13.17 L 11.69 11.35 A 0.72 0.72 0 0 1 12.31 12.65 Z M 12.20 11.31 L 16.46 12.56 L 20.09 15.87 A 0.72 0.72 0 0 1 19.11 16.93 L 15.74 13.84 L 11.80 12.69 A 0.72 0.72 0 0 1 12.20 11.31 Z M 11.30 8.84 L 7.70 8.27 L 4.69 9.78 A 0.65 0.65 0 0 1 4.11 8.62 L 7.50 6.93 L 11.50 7.56 A 0.65 0.65 0 0 1 11.30 8.84 Z M 14.79 12.87 L 16.16 9.25 L 16.55 5.34 A 0.65 0.65 0 0 1 17.85 5.46 L 17.44 9.55 L 16.01 13.33 A 0.65 0.65 0 0 1 14.79 12.87 Z M 9.28 13.16 L 12.08 16.16 L 14.89 19.37 A 0.65 0.65 0 0 1 13.91 20.23 L 11.12 17.04 L 8.32 14.04 A 0.65 0.65 0 0 1 9.28 13.16 Z',
      fill: 'url(#gicon-volleyball-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
