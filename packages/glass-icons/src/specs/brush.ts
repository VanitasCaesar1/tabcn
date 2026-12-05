import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'brush',
  name: 'Brush',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-brush-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-brush-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.98 11.38 Q 11.20 10.60 11.51 9.54 L 11.78 8.64 Q 12.20 7.20 13.42 6.32 L 14.18 5.78 Q 15.40 4.90 16.83 4.45 L 17.45 4.26 Q 18.60 3.90 19.68 3.50 L 20.30 3.26 Q 21.00 3.00 20.74 3.70 L 20.51 4.32 Q 20.10 5.40 19.74 6.55 L 19.55 7.17 Q 19.10 8.60 18.22 9.82 L 17.68 10.58 Q 16.80 11.80 15.36 12.22 L 14.46 12.49 Q 13.40 12.80 12.62 12.02 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-brush-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.98 11.38 Q 11.20 10.60 11.51 9.54 L 11.78 8.64 Q 12.20 7.20 13.42 6.32 L 14.18 5.78 Q 15.40 4.90 16.83 4.45 L 17.45 4.26 Q 18.60 3.90 19.68 3.50 L 20.30 3.26 Q 21.00 3.00 20.74 3.70 L 20.51 4.32 Q 20.10 5.40 19.74 6.55 L 19.55 7.17 Q 19.10 8.60 18.22 9.82 L 17.68 10.58 Q 16.80 11.80 15.36 12.22 L 14.46 12.49 Q 13.40 12.80 12.62 12.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-brush-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.75,
      x2: 0,
      y2: 21.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-brush-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.15,
      x2: 0,
      y2: 15.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-brush-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 12.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-brush-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 9.08,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-brush-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.05 20.58 Q 3.60 20.40 4.27 19.53 L 9.31 13.03 Q 9.80 12.40 10.37 12.97 L 11.03 13.63 Q 11.60 14.20 11.02 14.75 L 5.40 20.05 Q 4.60 20.80 4.15 20.62 Z M 12.63 12.13 Q 11.85 11.35 12.16 10.29 L 12.43 9.39 Q 12.85 7.95 14.07 7.07 L 14.83 6.53 Q 16.05 5.65 17.48 5.20 L 18.10 5.01 Q 19.25 4.65 20.33 4.25 L 20.95 4.01 Q 21.65 3.75 21.39 4.45 L 21.16 5.07 Q 20.75 6.15 20.39 7.30 L 20.20 7.92 Q 19.75 9.35 18.87 10.57 L 18.33 11.33 Q 17.45 12.55 16.01 12.97 L 15.11 13.24 Q 14.05 13.55 13.27 12.77 Z',
          fill: 'url(#gicon-brush-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-brush-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.12 12.28 L 11.72 14.88 A 1.25 1.25 0 0 0 13.48 13.12 L 10.88 10.52 A 1.25 1.25 0 0 0 9.12 12.28 Z',
          fill: 'url(#gicon-brush-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-brush-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-brush-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.05 20.58 Q 3.60 20.40 4.27 19.53 L 9.31 13.03 Q 9.80 12.40 10.37 12.97 L 11.03 13.63 Q 11.60 14.20 11.02 14.75 L 5.40 20.05 Q 4.60 20.80 4.15 20.62 Z M 12.63 12.13 Q 11.85 11.35 12.16 10.29 L 12.43 9.39 Q 12.85 7.95 14.07 7.07 L 14.83 6.53 Q 16.05 5.65 17.48 5.20 L 18.10 5.01 Q 19.25 4.65 20.33 4.25 L 20.95 4.01 Q 21.65 3.75 21.39 4.45 L 21.16 5.07 Q 20.75 6.15 20.39 7.30 L 20.20 7.92 Q 19.75 9.35 18.87 10.57 L 18.33 11.33 Q 17.45 12.55 16.01 12.97 L 15.11 13.24 Q 14.05 13.55 13.27 12.77 Z',
              fill: 'url(#gicon-brush-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 9.12 12.28 L 11.72 14.88 A 1.25 1.25 0 0 0 13.48 13.12 L 10.88 10.52 A 1.25 1.25 0 0 0 9.12 12.28 Z',
              fill: 'url(#gicon-brush-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.98 11.38 Q 11.20 10.60 11.51 9.54 L 11.78 8.64 Q 12.20 7.20 13.42 6.32 L 14.18 5.78 Q 15.40 4.90 16.83 4.45 L 17.45 4.26 Q 18.60 3.90 19.68 3.50 L 20.30 3.26 Q 21.00 3.00 20.74 3.70 L 20.51 4.32 Q 20.10 5.40 19.74 6.55 L 19.55 7.17 Q 19.10 8.60 18.22 9.82 L 17.68 10.58 Q 16.80 11.80 15.36 12.22 L 14.46 12.49 Q 13.40 12.80 12.62 12.02 Z',
      fill: 'url(#gicon-brush-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.98 11.38 Q 11.20 10.60 11.51 9.54 L 11.78 8.64 Q 12.20 7.20 13.42 6.32 L 14.18 5.78 Q 15.40 4.90 16.83 4.45 L 17.45 4.26 Q 18.60 3.90 19.68 3.50 L 20.30 3.26 Q 21.00 3.00 20.74 3.70 L 20.51 4.32 Q 20.10 5.40 19.74 6.55 L 19.55 7.17 Q 19.10 8.60 18.22 9.82 L 17.68 10.58 Q 16.80 11.80 15.36 12.22 L 14.46 12.49 Q 13.40 12.80 12.62 12.02 Z M 13.21 11.55 Q 13.62 11.95 14.17 11.79 L 15.41 11.43 Q 16.34 11.15 16.91 10.36 L 17.85 9.05 Q 18.42 8.26 18.71 7.33 L 19.19 5.80 Q 19.39 5.16 19.54 4.76 L 19.60 4.61 Q 19.72 4.28 19.39 4.40 L 19.24 4.46 Q 18.84 4.61 18.20 4.81 L 16.67 5.29 Q 15.74 5.58 14.95 6.15 L 13.64 7.09 Q 12.85 7.66 12.57 8.59 L 12.21 9.83 Q 12.05 10.38 12.45 10.79 Z',
      fill: 'url(#gicon-brush-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
