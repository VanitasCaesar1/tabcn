import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'stamp',
  name: 'Stamp',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-stamp-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-stamp-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.20 3.61 Q 12.00 2.80 13.80 3.61 L 14.20 3.79 Q 16.00 4.60 15.38 6.92 L 14.83 8.93 Q 14.60 9.80 14.75 10.69 L 15.20 13.42 Q 15.40 14.60 14.20 14.60 L 9.80 14.60 Q 8.60 14.60 8.80 13.42 L 9.25 10.69 Q 9.40 9.80 9.17 8.93 L 8.62 6.92 Q 8.00 4.60 9.80 3.79 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-stamp-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.20 3.61 Q 12.00 2.80 13.80 3.61 L 14.20 3.79 Q 16.00 4.60 15.38 6.92 L 14.83 8.93 Q 14.60 9.80 14.75 10.69 L 15.20 13.42 Q 15.40 14.60 14.20 14.60 L 9.80 14.60 Q 8.60 14.60 8.80 13.42 L 9.25 10.69 Q 9.40 9.80 9.17 8.93 L 8.62 6.92 Q 8.00 4.60 9.80 3.79 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-stamp-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-stamp-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-stamp-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 10.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-stamp-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.80 16.20 L 19.20 16.20 A 1.80 1.80 0 0 1 21.00 18.00 L 21.00 19.20 A 1.80 1.80 0 0 1 19.20 21.00 L 4.80 21.00 A 1.80 1.80 0 0 1 3.00 19.20 L 3.00 18.00 A 1.80 1.80 0 0 1 4.80 16.20 Z M 6.80 14.00 L 17.20 14.00 A 1.20 1.20 0 0 1 18.40 15.20 L 18.40 15.80 A 1.20 1.20 0 0 1 17.20 17.00 L 6.80 17.00 A 1.20 1.20 0 0 1 5.60 15.80 L 5.60 15.20 A 1.20 1.20 0 0 1 6.80 14.00 Z',
          fill: 'url(#gicon-stamp-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-stamp-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-stamp-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.80 16.20 L 19.20 16.20 A 1.80 1.80 0 0 1 21.00 18.00 L 21.00 19.20 A 1.80 1.80 0 0 1 19.20 21.00 L 4.80 21.00 A 1.80 1.80 0 0 1 3.00 19.20 L 3.00 18.00 A 1.80 1.80 0 0 1 4.80 16.20 Z M 6.80 14.00 L 17.20 14.00 A 1.20 1.20 0 0 1 18.40 15.20 L 18.40 15.80 A 1.20 1.20 0 0 1 17.20 17.00 L 6.80 17.00 A 1.20 1.20 0 0 1 5.60 15.80 L 5.60 15.20 A 1.20 1.20 0 0 1 6.80 14.00 Z',
              fill: 'url(#gicon-stamp-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.20 3.61 Q 12.00 2.80 13.80 3.61 L 14.20 3.79 Q 16.00 4.60 15.38 6.92 L 14.83 8.93 Q 14.60 9.80 14.75 10.69 L 15.20 13.42 Q 15.40 14.60 14.20 14.60 L 9.80 14.60 Q 8.60 14.60 8.80 13.42 L 9.25 10.69 Q 9.40 9.80 9.17 8.93 L 8.62 6.92 Q 8.00 4.60 9.80 3.79 Z',
      fill: 'url(#gicon-stamp-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.20 3.61 Q 12.00 2.80 13.80 3.61 L 14.20 3.79 Q 16.00 4.60 15.38 6.92 L 14.83 8.93 Q 14.60 9.80 14.75 10.69 L 15.20 13.42 Q 15.40 14.60 14.20 14.60 L 9.80 14.60 Q 8.60 14.60 8.80 13.42 L 9.25 10.69 Q 9.40 9.80 9.17 8.93 L 8.62 6.92 Q 8.00 4.60 9.80 3.79 Z M 10.29 4.39 Q 8.89 5.02 9.38 6.83 L 10.07 9.40 Q 10.17 9.76 10.10 10.13 L 9.60 13.18 Q 9.49 13.85 10.16 13.85 L 13.84 13.85 Q 14.51 13.85 14.40 13.18 L 13.90 10.13 Q 13.83 9.76 13.93 9.40 L 14.62 6.83 Q 15.11 5.02 13.71 4.39 L 13.40 4.25 Q 12.00 3.62 10.60 4.25 Z',
      fill: 'url(#gicon-stamp-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
