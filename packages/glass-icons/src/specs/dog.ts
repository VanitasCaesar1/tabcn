import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'dog',
  name: 'Dog',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-dog-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-dog-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.67 13.55 Q 5.20 11.20 6.17 9.01 L 6.71 7.81 Q 7.60 5.80 9.80 5.80 L 14.20 5.80 Q 16.40 5.80 17.29 7.81 L 17.83 9.01 Q 18.80 11.20 18.33 13.55 L 17.75 16.45 Q 17.20 19.20 14.86 19.83 L 14.32 19.98 Q 12.00 20.60 9.68 19.98 L 9.14 19.83 Q 6.80 19.20 6.25 16.45 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-dog-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.67 13.55 Q 5.20 11.20 6.17 9.01 L 6.71 7.81 Q 7.60 5.80 9.80 5.80 L 14.20 5.80 Q 16.40 5.80 17.29 7.81 L 17.83 9.01 Q 18.80 11.20 18.33 13.55 L 17.75 16.45 Q 17.20 19.20 14.86 19.83 L 14.32 19.98 Q 12.00 20.60 9.68 19.98 L 9.14 19.83 Q 6.80 19.20 6.25 16.45 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dog-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 21.25,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dog-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dog-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 14.98,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dog-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.25,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-dog-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.85 7.66 Q 4.20 6.20 5.59 6.77 L 6.21 7.03 Q 7.60 7.60 7.34 9.08 L 6.46 13.92 Q 6.20 15.40 4.84 14.76 L 3.76 14.24 Q 2.40 13.60 2.75 12.14 Z M 20.15 7.66 Q 19.80 6.20 18.41 6.77 L 17.79 7.03 Q 16.40 7.60 16.66 9.08 L 17.54 13.92 Q 17.80 15.40 19.16 14.76 L 20.24 14.24 Q 21.60 13.60 21.25 12.14 Z M 6.22 14.20 Q 5.75 11.85 6.72 9.66 L 7.26 8.46 Q 8.15 6.45 10.35 6.45 L 14.75 6.45 Q 16.95 6.45 17.84 8.46 L 18.38 9.66 Q 19.35 11.85 18.88 14.20 L 18.30 17.10 Q 17.75 19.85 15.41 20.48 L 14.87 20.63 Q 12.55 21.25 10.23 20.63 L 9.69 20.48 Q 7.35 19.85 6.80 17.10 Z',
          fill: 'url(#gicon-dog-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-dog-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-dog-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.85 7.66 Q 4.20 6.20 5.59 6.77 L 6.21 7.03 Q 7.60 7.60 7.34 9.08 L 6.46 13.92 Q 6.20 15.40 4.84 14.76 L 3.76 14.24 Q 2.40 13.60 2.75 12.14 Z M 20.15 7.66 Q 19.80 6.20 18.41 6.77 L 17.79 7.03 Q 16.40 7.60 16.66 9.08 L 17.54 13.92 Q 17.80 15.40 19.16 14.76 L 20.24 14.24 Q 21.60 13.60 21.25 12.14 Z M 6.22 14.20 Q 5.75 11.85 6.72 9.66 L 7.26 8.46 Q 8.15 6.45 10.35 6.45 L 14.75 6.45 Q 16.95 6.45 17.84 8.46 L 18.38 9.66 Q 19.35 11.85 18.88 14.20 L 18.30 17.10 Q 17.75 19.85 15.41 20.48 L 14.87 20.63 Q 12.55 21.25 10.23 20.63 L 9.69 20.48 Q 7.35 19.85 6.80 17.10 Z',
              fill: 'url(#gicon-dog-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.67 13.55 Q 5.20 11.20 6.17 9.01 L 6.71 7.81 Q 7.60 5.80 9.80 5.80 L 14.20 5.80 Q 16.40 5.80 17.29 7.81 L 17.83 9.01 Q 18.80 11.20 18.33 13.55 L 17.75 16.45 Q 17.20 19.20 14.86 19.83 L 14.32 19.98 Q 12.00 20.60 9.68 19.98 L 9.14 19.83 Q 6.80 19.20 6.25 16.45 Z',
      fill: 'url(#gicon-dog-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.67 13.55 Q 5.20 11.20 6.17 9.01 L 6.71 7.81 Q 7.60 5.80 9.80 5.80 L 14.20 5.80 Q 16.40 5.80 17.29 7.81 L 17.83 9.01 Q 18.80 11.20 18.33 13.55 L 17.75 16.45 Q 17.20 19.20 14.86 19.83 L 14.32 19.98 Q 12.00 20.60 9.68 19.98 L 9.14 19.83 Q 6.80 19.20 6.25 16.45 Z M 7.00 16.37 Q 7.44 18.60 9.49 19.15 L 10.19 19.34 Q 12.00 19.82 13.81 19.34 L 14.51 19.15 Q 16.56 18.60 17.00 16.37 L 17.65 13.13 Q 18.02 11.29 17.26 9.57 L 16.59 8.08 Q 15.91 6.55 14.24 6.55 L 9.76 6.55 Q 8.09 6.55 7.41 8.08 L 6.74 9.57 Q 5.98 11.29 6.35 13.13 Z',
      fill: 'url(#gicon-dog-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.85 11.40 A 1.15 1.15 0 1 1 10.15 11.40 A 1.15 1.15 0 1 1 7.85 11.40 Z M 13.85 11.40 A 1.15 1.15 0 1 1 16.15 11.40 A 1.15 1.15 0 1 1 13.85 11.40 Z M 11.30 14.20 L 12.70 14.20 A 1.30 1.30 0 0 1 14.00 15.50 L 14.00 15.50 A 1.30 1.30 0 0 1 12.70 16.80 L 11.30 16.80 A 1.30 1.30 0 0 1 10.00 15.50 L 10.00 15.50 A 1.30 1.30 0 0 1 11.30 14.20 Z',
      fill: 'url(#gicon-dog-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
