import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hammer',
  name: 'Hammer',
  category: 'Tools',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hammer-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hammer-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.10 6.69 Q 8.60 5.60 9.45 4.75 L 10.41 3.79 Q 11.40 2.80 12.68 3.37 L 14.12 4.03 Q 15.40 4.60 16.39 5.59 L 18.47 7.67 Q 19.60 8.80 18.47 9.93 L 17.53 10.87 Q 16.40 12.00 15.27 10.87 L 13.04 8.64 Q 12.40 8.00 11.50 8.07 L 10.90 8.12 Q 9.80 8.20 9.34 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hammer-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.10 6.69 Q 8.60 5.60 9.45 4.75 L 10.41 3.79 Q 11.40 2.80 12.68 3.37 L 14.12 4.03 Q 15.40 4.60 16.39 5.59 L 18.47 7.67 Q 19.60 8.80 18.47 9.93 L 17.53 10.87 Q 16.40 12.00 15.27 10.87 L 13.04 8.64 Q 12.40 8.00 11.50 8.07 L 10.90 8.12 Q 9.80 8.20 9.34 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hammer-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hammer-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 12,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hammer-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 8.5,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hammer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.51 21.11 L 15.11 11.51 A 1.85 1.85 0 0 0 12.49 8.89 L 2.89 18.49 A 1.85 1.85 0 0 0 5.51 21.11 Z M 9.75 7.39 Q 9.25 6.30 10.10 5.45 L 11.06 4.49 Q 12.05 3.50 13.33 4.07 L 14.77 4.73 Q 16.05 5.30 17.04 6.29 L 19.12 8.37 Q 20.25 9.50 19.12 10.63 L 18.18 11.57 Q 17.05 12.70 15.92 11.57 L 13.69 9.34 Q 13.05 8.70 12.15 8.77 L 11.55 8.82 Q 10.45 8.90 9.99 7.90 Z',
          fill: 'url(#gicon-hammer-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hammer-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hammer-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.51 21.11 L 15.11 11.51 A 1.85 1.85 0 0 0 12.49 8.89 L 2.89 18.49 A 1.85 1.85 0 0 0 5.51 21.11 Z M 9.75 7.39 Q 9.25 6.30 10.10 5.45 L 11.06 4.49 Q 12.05 3.50 13.33 4.07 L 14.77 4.73 Q 16.05 5.30 17.04 6.29 L 19.12 8.37 Q 20.25 9.50 19.12 10.63 L 18.18 11.57 Q 17.05 12.70 15.92 11.57 L 13.69 9.34 Q 13.05 8.70 12.15 8.77 L 11.55 8.82 Q 10.45 8.90 9.99 7.90 Z',
              fill: 'url(#gicon-hammer-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.10 6.69 Q 8.60 5.60 9.45 4.75 L 10.41 3.79 Q 11.40 2.80 12.68 3.37 L 14.12 4.03 Q 15.40 4.60 16.39 5.59 L 18.47 7.67 Q 19.60 8.80 18.47 9.93 L 17.53 10.87 Q 16.40 12.00 15.27 10.87 L 13.04 8.64 Q 12.40 8.00 11.50 8.07 L 10.90 8.12 Q 9.80 8.20 9.34 7.20 Z',
      fill: 'url(#gicon-hammer-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.10 6.69 Q 8.60 5.60 9.45 4.75 L 10.41 3.79 Q 11.40 2.80 12.68 3.37 L 14.12 4.03 Q 15.40 4.60 16.39 5.59 L 18.47 7.67 Q 19.60 8.80 18.47 9.93 L 17.53 10.87 Q 16.40 12.00 15.27 10.87 L 13.04 8.64 Q 12.40 8.00 11.50 8.07 L 10.90 8.12 Q 9.80 8.20 9.34 7.20 Z M 10.02 6.89 Q 10.26 7.41 10.84 7.37 L 12.31 7.25 Q 12.69 7.23 12.95 7.49 L 15.64 10.18 Q 16.40 10.94 17.16 10.18 L 17.78 9.56 Q 18.54 8.80 17.78 8.04 L 15.59 5.85 Q 14.97 5.23 14.17 4.87 L 12.36 4.06 Q 11.56 3.70 10.95 4.32 L 9.98 5.28 Q 9.50 5.76 9.78 6.37 Z',
      fill: 'url(#gicon-hammer-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
