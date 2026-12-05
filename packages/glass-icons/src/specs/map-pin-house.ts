import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'map-pin-house',
  name: 'Map pin house',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-map-pin-house-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-map-pin-house-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.91 12.93 Q 4.03 11.36 4.11 9.56 L 4.13 9.07 Q 4.21 7.27 5.31 5.85 L 5.60 5.46 Q 6.70 4.03 8.42 3.49 L 8.88 3.34 Q 10.60 2.80 12.32 3.34 L 12.78 3.49 Q 14.50 4.03 15.60 5.46 L 15.89 5.85 Q 16.99 7.27 17.07 9.07 L 17.09 9.56 Q 17.17 11.36 16.29 12.93 L 14.04 16.95 Q 13.46 18.00 12.57 18.81 L 11.23 20.03 Q 10.60 20.60 9.97 20.03 L 8.63 18.81 Q 7.74 18.00 7.16 16.95 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-map-pin-house-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.91 12.93 Q 4.03 11.36 4.11 9.56 L 4.13 9.07 Q 4.21 7.27 5.31 5.85 L 5.60 5.46 Q 6.70 4.03 8.42 3.49 L 8.88 3.34 Q 10.60 2.80 12.32 3.34 L 12.78 3.49 Q 14.50 4.03 15.60 5.46 L 15.89 5.85 Q 16.99 7.27 17.07 9.07 L 17.09 9.56 Q 17.17 11.36 16.29 12.93 L 14.04 16.95 Q 13.46 18.00 12.57 18.81 L 11.23 20.03 Q 10.60 20.60 9.97 20.03 L 8.63 18.81 Q 7.74 18.00 7.16 16.95 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-map-pin-house-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-map-pin-house-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-map-pin-house-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 13.84,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-map-pin-house-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.05,
      x2: 0,
      y2: 12.15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-map-pin-house-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.2,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-map-pin-house-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.51 13.63 Q 4.63 12.06 4.71 10.26 L 4.73 9.77 Q 4.81 7.97 5.91 6.55 L 6.20 6.16 Q 7.30 4.73 9.02 4.19 L 9.48 4.04 Q 11.20 3.50 12.92 4.04 L 13.38 4.19 Q 15.10 4.73 16.20 6.16 L 16.49 6.55 Q 17.59 7.97 17.67 9.77 L 17.69 10.26 Q 17.77 12.06 16.89 13.63 L 14.64 17.65 Q 14.06 18.70 13.17 19.51 L 11.83 20.73 Q 11.20 21.30 10.57 20.73 L 9.23 19.51 Q 8.34 18.70 7.76 17.65 Z',
          fill: 'url(#gicon-map-pin-house-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-map-pin-house-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-map-pin-house-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.51 13.63 Q 4.63 12.06 4.71 10.26 L 4.73 9.77 Q 4.81 7.97 5.91 6.55 L 6.20 6.16 Q 7.30 4.73 9.02 4.19 L 9.48 4.04 Q 11.20 3.50 12.92 4.04 L 13.38 4.19 Q 15.10 4.73 16.20 6.16 L 16.49 6.55 Q 17.59 7.97 17.67 9.77 L 17.69 10.26 Q 17.77 12.06 16.89 13.63 L 14.64 17.65 Q 14.06 18.70 13.17 19.51 L 11.83 20.73 Q 11.20 21.30 10.57 20.73 L 9.23 19.51 Q 8.34 18.70 7.76 17.65 Z',
              fill: 'url(#gicon-map-pin-house-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.91 12.93 Q 4.03 11.36 4.11 9.56 L 4.13 9.07 Q 4.21 7.27 5.31 5.85 L 5.60 5.46 Q 6.70 4.03 8.42 3.49 L 8.88 3.34 Q 10.60 2.80 12.32 3.34 L 12.78 3.49 Q 14.50 4.03 15.60 5.46 L 15.89 5.85 Q 16.99 7.27 17.07 9.07 L 17.09 9.56 Q 17.17 11.36 16.29 12.93 L 14.04 16.95 Q 13.46 18.00 12.57 18.81 L 11.23 20.03 Q 10.60 20.60 9.97 20.03 L 8.63 18.81 Q 7.74 18.00 7.16 16.95 Z',
      fill: 'url(#gicon-map-pin-house-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.91 12.93 Q 4.03 11.36 4.11 9.56 L 4.13 9.07 Q 4.21 7.27 5.31 5.85 L 5.60 5.46 Q 6.70 4.03 8.42 3.49 L 8.88 3.34 Q 10.60 2.80 12.32 3.34 L 12.78 3.49 Q 14.50 4.03 15.60 5.46 L 15.89 5.85 Q 16.99 7.27 17.07 9.07 L 17.09 9.56 Q 17.17 11.36 16.29 12.93 L 14.04 16.95 Q 13.46 18.00 12.57 18.81 L 11.23 20.03 Q 10.60 20.60 9.97 20.03 L 8.63 18.81 Q 7.74 18.00 7.16 16.95 Z M 8.01 16.94 Q 8.34 17.53 8.84 17.98 L 10.34 19.35 Q 10.60 19.59 10.86 19.35 L 12.36 17.98 Q 12.86 17.53 13.19 16.94 L 15.79 12.29 Q 16.41 11.18 16.35 9.91 L 16.31 8.82 Q 16.25 7.54 15.47 6.53 L 14.83 5.69 Q 14.05 4.67 12.83 4.29 L 11.82 3.97 Q 10.60 3.59 9.38 3.97 L 8.37 4.29 Q 7.15 4.67 6.37 5.69 L 5.73 6.53 Q 4.95 7.54 4.89 8.82 L 4.85 9.91 Q 4.79 11.18 5.41 12.29 Z',
      fill: 'url(#gicon-map-pin-house-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.05 9.60 A 2.55 2.55 0 1 1 13.15 9.60 A 2.55 2.55 0 1 1 8.05 9.60 Z',
      fill: 'url(#gicon-map-pin-house-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.54 15.59 Q 18.00 15.20 18.46 15.59 L 20.50 17.34 Q 20.80 17.60 20.80 18.00 L 20.80 19.90 Q 20.80 20.40 20.30 20.40 L 15.70 20.40 Q 15.20 20.40 15.20 19.90 L 15.20 18.00 Q 15.20 17.60 15.50 17.34 Z',
      fill: 'url(#gicon-map-pin-house-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
