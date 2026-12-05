import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'croissant',
  name: 'Croissant',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-croissant-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-croissant-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.33 15.92 Q 5.80 15.20 6.02 13.41 L 6.34 10.78 Q 6.60 8.60 8.52 7.53 L 9.90 6.77 Q 12.00 5.60 14.10 6.77 L 15.48 7.53 Q 17.40 8.60 17.66 10.78 L 17.98 13.41 Q 18.20 15.20 16.67 15.92 L 16.07 16.20 Q 14.80 16.80 13.54 16.26 L 12.92 15.99 Q 12.00 15.60 11.08 15.99 L 10.46 16.26 Q 9.20 16.80 7.93 16.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-croissant-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.33 15.92 Q 5.80 15.20 6.02 13.41 L 6.34 10.78 Q 6.60 8.60 8.52 7.53 L 9.90 6.77 Q 12.00 5.60 14.10 6.77 L 15.48 7.53 Q 17.40 8.60 17.66 10.78 L 17.98 13.41 Q 18.20 15.20 16.67 15.92 L 16.07 16.20 Q 14.80 16.80 13.54 16.26 L 12.92 15.99 Q 12.00 15.60 11.08 15.99 L 10.46 16.26 Q 9.20 16.80 7.93 16.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-croissant-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.3,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-croissant-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-croissant-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 12.54,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-croissant-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.5,
      x2: 0,
      y2: 14.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-croissant-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.48 16.92 Q 2.40 16.20 2.78 14.75 L 3.35 12.54 Q 3.80 10.80 5.46 10.10 L 6.31 9.74 Q 7.60 9.20 7.82 10.58 L 8.41 14.41 Q 8.60 15.60 7.56 16.20 L 6.10 17.05 Q 4.80 17.80 3.72 17.08 Z M 20.28 17.08 Q 19.20 17.80 17.90 17.05 L 16.44 16.20 Q 15.40 15.60 15.59 14.41 L 16.18 10.58 Q 16.40 9.20 17.69 9.74 L 18.54 10.10 Q 20.20 10.80 20.65 12.54 L 21.22 14.75 Q 21.60 16.20 20.52 16.92 Z M 7.88 16.62 Q 6.35 15.90 6.57 14.11 L 6.89 11.48 Q 7.15 9.30 9.07 8.23 L 10.45 7.47 Q 12.55 6.30 14.65 7.47 L 16.03 8.23 Q 17.95 9.30 18.21 11.48 L 18.53 14.11 Q 18.75 15.90 17.22 16.62 L 16.62 16.90 Q 15.35 17.50 14.09 16.96 L 13.47 16.69 Q 12.55 16.30 11.63 16.69 L 11.01 16.96 Q 9.75 17.50 8.48 16.90 Z',
          fill: 'url(#gicon-croissant-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-croissant-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-croissant-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.48 16.92 Q 2.40 16.20 2.78 14.75 L 3.35 12.54 Q 3.80 10.80 5.46 10.10 L 6.31 9.74 Q 7.60 9.20 7.82 10.58 L 8.41 14.41 Q 8.60 15.60 7.56 16.20 L 6.10 17.05 Q 4.80 17.80 3.72 17.08 Z M 20.28 17.08 Q 19.20 17.80 17.90 17.05 L 16.44 16.20 Q 15.40 15.60 15.59 14.41 L 16.18 10.58 Q 16.40 9.20 17.69 9.74 L 18.54 10.10 Q 20.20 10.80 20.65 12.54 L 21.22 14.75 Q 21.60 16.20 20.52 16.92 Z M 7.88 16.62 Q 6.35 15.90 6.57 14.11 L 6.89 11.48 Q 7.15 9.30 9.07 8.23 L 10.45 7.47 Q 12.55 6.30 14.65 7.47 L 16.03 8.23 Q 17.95 9.30 18.21 11.48 L 18.53 14.11 Q 18.75 15.90 17.22 16.62 L 16.62 16.90 Q 15.35 17.50 14.09 16.96 L 13.47 16.69 Q 12.55 16.30 11.63 16.69 L 11.01 16.96 Q 9.75 17.50 8.48 16.90 Z',
              fill: 'url(#gicon-croissant-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.33 15.92 Q 5.80 15.20 6.02 13.41 L 6.34 10.78 Q 6.60 8.60 8.52 7.53 L 9.90 6.77 Q 12.00 5.60 14.10 6.77 L 15.48 7.53 Q 17.40 8.60 17.66 10.78 L 17.98 13.41 Q 18.20 15.20 16.67 15.92 L 16.07 16.20 Q 14.80 16.80 13.54 16.26 L 12.92 15.99 Q 12.00 15.60 11.08 15.99 L 10.46 16.26 Q 9.20 16.80 7.93 16.20 Z',
      fill: 'url(#gicon-croissant-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.33 15.92 Q 5.80 15.20 6.02 13.41 L 6.34 10.78 Q 6.60 8.60 8.52 7.53 L 9.90 6.77 Q 12.00 5.60 14.10 6.77 L 15.48 7.53 Q 17.40 8.60 17.66 10.78 L 17.98 13.41 Q 18.20 15.20 16.67 15.92 L 16.07 16.20 Q 14.80 16.80 13.54 16.26 L 12.92 15.99 Q 12.00 15.60 11.08 15.99 L 10.46 16.26 Q 9.20 16.80 7.93 16.20 Z M 8.42 15.61 Q 9.21 15.98 10.02 15.63 L 11.56 14.97 Q 12.00 14.78 12.44 14.97 L 13.98 15.63 Q 14.79 15.98 15.58 15.61 L 16.24 15.30 Q 17.39 14.75 17.24 13.49 L 16.90 10.73 Q 16.70 9.07 15.24 8.26 L 13.64 7.37 Q 12.00 6.46 10.36 7.37 L 8.76 8.26 Q 7.30 9.07 7.10 10.73 L 6.76 13.49 Q 6.61 14.75 7.76 15.30 Z',
      fill: 'url(#gicon-croissant-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.30 8.01 L 10.90 14.01 A 0.72 0.72 0 0 1 9.50 14.39 L 7.90 8.39 A 0.72 0.72 0 0 1 9.30 8.01 Z M 16.10 8.39 L 14.50 14.39 A 0.72 0.72 0 0 1 13.10 14.01 L 14.70 8.01 A 0.72 0.72 0 0 1 16.10 8.39 Z',
      fill: 'url(#gicon-croissant-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
