import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'telescope',
  name: 'Telescope',
  category: 'Science',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-telescope-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-telescope-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.17 12.34 Q 4.60 11.40 5.54 10.83 L 15.92 4.57 Q 17.20 3.80 17.96 5.09 L 19.64 7.91 Q 20.40 9.20 18.99 9.72 L 7.43 14.02 Q 6.40 14.40 5.83 13.46 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-telescope-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.17 12.34 Q 4.60 11.40 5.54 10.83 L 15.92 4.57 Q 17.20 3.80 17.96 5.09 L 19.64 7.91 Q 20.40 9.20 18.99 9.72 L 7.43 14.02 Q 6.40 14.40 5.83 13.46 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-telescope-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-telescope-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 14.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-telescope-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 10.37,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-telescope-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.98 11.67 L 6.18 20.87 A 1.15 1.15 0 0 0 8.22 21.93 L 13.02 12.73 A 1.15 1.15 0 0 0 10.98 11.67 Z M 10.98 12.73 L 15.78 21.93 A 1.15 1.15 0 0 0 17.82 20.87 L 13.02 11.67 A 1.15 1.15 0 0 0 10.98 12.73 Z M 3.14 15.22 L 6.94 13.22 A 1.15 1.15 0 0 0 5.86 11.18 L 2.06 13.18 A 1.15 1.15 0 0 0 3.14 15.22 Z M 5.77 13.04 Q 5.20 12.10 6.14 11.53 L 16.52 5.27 Q 17.80 4.50 18.56 5.79 L 20.24 8.61 Q 21.00 9.90 19.59 10.42 L 8.03 14.72 Q 7.00 15.10 6.43 14.16 Z',
          fill: 'url(#gicon-telescope-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-telescope-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-telescope-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.98 11.67 L 6.18 20.87 A 1.15 1.15 0 0 0 8.22 21.93 L 13.02 12.73 A 1.15 1.15 0 0 0 10.98 11.67 Z M 10.98 12.73 L 15.78 21.93 A 1.15 1.15 0 0 0 17.82 20.87 L 13.02 11.67 A 1.15 1.15 0 0 0 10.98 12.73 Z M 3.14 15.22 L 6.94 13.22 A 1.15 1.15 0 0 0 5.86 11.18 L 2.06 13.18 A 1.15 1.15 0 0 0 3.14 15.22 Z M 5.77 13.04 Q 5.20 12.10 6.14 11.53 L 16.52 5.27 Q 17.80 4.50 18.56 5.79 L 20.24 8.61 Q 21.00 9.90 19.59 10.42 L 8.03 14.72 Q 7.00 15.10 6.43 14.16 Z',
              fill: 'url(#gicon-telescope-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.17 12.34 Q 4.60 11.40 5.54 10.83 L 15.92 4.57 Q 17.20 3.80 17.96 5.09 L 19.64 7.91 Q 20.40 9.20 18.99 9.72 L 7.43 14.02 Q 6.40 14.40 5.83 13.46 Z',
      fill: 'url(#gicon-telescope-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.17 12.34 Q 4.60 11.40 5.54 10.83 L 15.92 4.57 Q 17.20 3.80 17.96 5.09 L 19.64 7.91 Q 20.40 9.20 18.99 9.72 L 7.43 14.02 Q 6.40 14.40 5.83 13.46 Z M 6.43 12.99 Q 6.72 13.48 7.26 13.28 L 18.38 9.15 Q 19.30 8.81 18.80 7.97 L 17.44 5.67 Q 16.94 4.83 16.11 5.34 L 6.12 11.36 Q 5.63 11.66 5.92 12.15 Z',
      fill: 'url(#gicon-telescope-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
