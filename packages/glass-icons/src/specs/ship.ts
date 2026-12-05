import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ship',
  name: 'Ship',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ship-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ship-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.29 12.92 Q 2.80 11.40 4.40 11.40 L 19.60 11.40 Q 21.20 11.40 20.71 12.92 L 19.86 15.54 Q 19.00 18.20 16.20 18.20 L 7.80 18.20 Q 5.00 18.20 4.14 15.54 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ship-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.29 12.92 Q 2.80 11.40 4.40 11.40 L 19.60 11.40 Q 21.20 11.40 20.71 12.92 L 19.86 15.54 Q 19.00 18.20 16.20 18.20 L 7.80 18.20 Q 5.00 18.20 4.14 15.54 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ship-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ship-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ship-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 15.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ship-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.25,
      x2: 0,
      y2: 15.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ship-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.20 2.40 L 12.80 2.40 A 1.20 1.20 0 0 1 14.00 3.60 L 14.00 5.80 A 1.20 1.20 0 0 1 12.80 7.00 L 11.20 7.00 A 1.20 1.20 0 0 1 10.00 5.80 L 10.00 3.60 A 1.20 1.20 0 0 1 11.20 2.40 Z M 8.40 5.60 L 15.60 5.60 A 1.80 1.80 0 0 1 17.40 7.40 L 17.40 9.60 A 1.80 1.80 0 0 1 15.60 11.40 L 8.40 11.40 A 1.80 1.80 0 0 1 6.60 9.60 L 6.60 7.40 A 1.80 1.80 0 0 1 8.40 5.60 Z M 3.89 13.62 Q 3.40 12.10 5.00 12.10 L 20.20 12.10 Q 21.80 12.10 21.31 13.62 L 20.46 16.24 Q 19.60 18.90 16.80 18.90 L 8.40 18.90 Q 5.60 18.90 4.74 16.24 Z M 2.97 18.42 L 5.77 19.47 L 9.01 18.05 L 12.00 19.44 L 14.99 18.05 L 18.23 19.47 L 21.03 18.42 A 1.05 1.05 0 0 1 21.77 20.38 L 18.17 21.73 L 15.01 20.35 L 12.00 21.76 L 8.99 20.35 L 5.83 21.73 L 2.23 20.38 A 1.05 1.05 0 0 1 2.97 18.42 Z',
          fill: 'url(#gicon-ship-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ship-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ship-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.20 2.40 L 12.80 2.40 A 1.20 1.20 0 0 1 14.00 3.60 L 14.00 5.80 A 1.20 1.20 0 0 1 12.80 7.00 L 11.20 7.00 A 1.20 1.20 0 0 1 10.00 5.80 L 10.00 3.60 A 1.20 1.20 0 0 1 11.20 2.40 Z M 8.40 5.60 L 15.60 5.60 A 1.80 1.80 0 0 1 17.40 7.40 L 17.40 9.60 A 1.80 1.80 0 0 1 15.60 11.40 L 8.40 11.40 A 1.80 1.80 0 0 1 6.60 9.60 L 6.60 7.40 A 1.80 1.80 0 0 1 8.40 5.60 Z M 3.89 13.62 Q 3.40 12.10 5.00 12.10 L 20.20 12.10 Q 21.80 12.10 21.31 13.62 L 20.46 16.24 Q 19.60 18.90 16.80 18.90 L 8.40 18.90 Q 5.60 18.90 4.74 16.24 Z M 2.97 18.42 L 5.77 19.47 L 9.01 18.05 L 12.00 19.44 L 14.99 18.05 L 18.23 19.47 L 21.03 18.42 A 1.05 1.05 0 0 1 21.77 20.38 L 18.17 21.73 L 15.01 20.35 L 12.00 21.76 L 8.99 20.35 L 5.83 21.73 L 2.23 20.38 A 1.05 1.05 0 0 1 2.97 18.42 Z',
              fill: 'url(#gicon-ship-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.29 12.92 Q 2.80 11.40 4.40 11.40 L 19.60 11.40 Q 21.20 11.40 20.71 12.92 L 19.86 15.54 Q 19.00 18.20 16.20 18.20 L 7.80 18.20 Q 5.00 18.20 4.14 15.54 Z',
      fill: 'url(#gicon-ship-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.29 12.92 Q 2.80 11.40 4.40 11.40 L 19.60 11.40 Q 21.20 11.40 20.71 12.92 L 19.86 15.54 Q 19.00 18.20 16.20 18.20 L 7.80 18.20 Q 5.00 18.20 4.14 15.54 Z M 4.85 15.29 Q 5.55 17.45 7.82 17.45 L 16.18 17.45 Q 18.45 17.45 19.15 15.29 L 19.84 13.17 Q 20.17 12.15 19.09 12.15 L 4.91 12.15 Q 3.83 12.15 4.16 13.17 Z',
      fill: 'url(#gicon-ship-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.45 14.40 A 1.15 1.15 0 1 1 9.75 14.40 A 1.15 1.15 0 1 1 7.45 14.40 Z M 10.85 14.40 A 1.15 1.15 0 1 1 13.15 14.40 A 1.15 1.15 0 1 1 10.85 14.40 Z M 14.25 14.40 A 1.15 1.15 0 1 1 16.55 14.40 A 1.15 1.15 0 1 1 14.25 14.40 Z',
      fill: 'url(#gicon-ship-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
