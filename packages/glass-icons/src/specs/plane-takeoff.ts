import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'plane-takeoff',
  name: 'Plane takeoff',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-plane-takeoff-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-plane-takeoff-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.90 11.94 Q 2.80 11.20 3.49 10.90 L 3.91 10.70 Q 4.60 10.40 5.20 10.84 L 7.08 12.22 Q 7.60 12.60 8.19 12.32 L 11.61 10.68 Q 12.20 10.40 11.89 9.83 L 9.60 5.55 Q 9.20 4.80 9.99 4.49 L 10.96 4.12 Q 11.80 3.80 12.41 4.46 L 15.96 8.32 Q 16.40 8.80 17.00 8.56 L 19.56 7.53 Q 20.40 7.20 21.03 7.65 L 21.17 7.75 Q 21.80 8.20 21.26 8.92 L 21.14 9.08 Q 20.60 9.80 19.74 10.21 L 12.88 13.48 Q 12.20 13.80 11.50 14.06 L 6.04 16.09 Q 5.20 16.40 4.39 16.04 L 4.18 15.95 Q 3.40 15.60 3.29 14.76 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-plane-takeoff-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.90 11.94 Q 2.80 11.20 3.49 10.90 L 3.91 10.70 Q 4.60 10.40 5.20 10.84 L 7.08 12.22 Q 7.60 12.60 8.19 12.32 L 11.61 10.68 Q 12.20 10.40 11.89 9.83 L 9.60 5.55 Q 9.20 4.80 9.99 4.49 L 10.96 4.12 Q 11.80 3.80 12.41 4.46 L 15.96 8.32 Q 16.40 8.80 17.00 8.56 L 19.56 7.53 Q 20.40 7.20 21.03 7.65 L 21.17 7.75 Q 21.80 8.20 21.26 8.92 L 21.14 9.08 Q 20.60 9.80 19.74 10.21 L 12.88 13.48 Q 12.20 13.80 11.50 14.06 L 6.04 16.09 Q 5.20 16.40 4.39 16.04 L 4.18 15.95 Q 3.40 15.60 3.29 14.76 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-takeoff-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-takeoff-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 19,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-takeoff-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-takeoff-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 11.61,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-plane-takeoff-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.55 12.79 Q 3.45 12.05 4.14 11.75 L 4.56 11.55 Q 5.25 11.25 5.85 11.69 L 7.73 13.07 Q 8.25 13.45 8.84 13.17 L 12.26 11.53 Q 12.85 11.25 12.54 10.68 L 10.25 6.40 Q 9.85 5.65 10.64 5.34 L 11.61 4.97 Q 12.45 4.65 13.06 5.31 L 16.61 9.17 Q 17.05 9.65 17.65 9.41 L 20.21 8.38 Q 21.05 8.05 21.68 8.50 L 21.82 8.60 Q 22.45 9.05 21.91 9.77 L 21.79 9.93 Q 21.25 10.65 20.39 11.06 L 13.53 14.33 Q 12.85 14.65 12.15 14.91 L 6.69 16.94 Q 5.85 17.25 5.04 16.89 L 4.83 16.80 Q 4.05 16.45 3.94 15.61 Z',
          fill: 'url(#gicon-plane-takeoff-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plane-takeoff-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 19.00 L 19.80 19.00 A 1.20 1.20 0 0 1 21.00 20.20 L 21.00 20.20 A 1.20 1.20 0 0 1 19.80 21.40 L 4.20 21.40 A 1.20 1.20 0 0 1 3.00 20.20 L 3.00 20.20 A 1.20 1.20 0 0 1 4.20 19.00 Z',
          fill: 'url(#gicon-plane-takeoff-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plane-takeoff-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-plane-takeoff-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.55 12.79 Q 3.45 12.05 4.14 11.75 L 4.56 11.55 Q 5.25 11.25 5.85 11.69 L 7.73 13.07 Q 8.25 13.45 8.84 13.17 L 12.26 11.53 Q 12.85 11.25 12.54 10.68 L 10.25 6.40 Q 9.85 5.65 10.64 5.34 L 11.61 4.97 Q 12.45 4.65 13.06 5.31 L 16.61 9.17 Q 17.05 9.65 17.65 9.41 L 20.21 8.38 Q 21.05 8.05 21.68 8.50 L 21.82 8.60 Q 22.45 9.05 21.91 9.77 L 21.79 9.93 Q 21.25 10.65 20.39 11.06 L 13.53 14.33 Q 12.85 14.65 12.15 14.91 L 6.69 16.94 Q 5.85 17.25 5.04 16.89 L 4.83 16.80 Q 4.05 16.45 3.94 15.61 Z',
              fill: 'url(#gicon-plane-takeoff-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 4.20 19.00 L 19.80 19.00 A 1.20 1.20 0 0 1 21.00 20.20 L 21.00 20.20 A 1.20 1.20 0 0 1 19.80 21.40 L 4.20 21.40 A 1.20 1.20 0 0 1 3.00 20.20 L 3.00 20.20 A 1.20 1.20 0 0 1 4.20 19.00 Z',
              fill: 'url(#gicon-plane-takeoff-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.90 11.94 Q 2.80 11.20 3.49 10.90 L 3.91 10.70 Q 4.60 10.40 5.20 10.84 L 7.08 12.22 Q 7.60 12.60 8.19 12.32 L 11.61 10.68 Q 12.20 10.40 11.89 9.83 L 9.60 5.55 Q 9.20 4.80 9.99 4.49 L 10.96 4.12 Q 11.80 3.80 12.41 4.46 L 15.96 8.32 Q 16.40 8.80 17.00 8.56 L 19.56 7.53 Q 20.40 7.20 21.03 7.65 L 21.17 7.75 Q 21.80 8.20 21.26 8.92 L 21.14 9.08 Q 20.60 9.80 19.74 10.21 L 12.88 13.48 Q 12.20 13.80 11.50 14.06 L 6.04 16.09 Q 5.20 16.40 4.39 16.04 L 4.18 15.95 Q 3.40 15.60 3.29 14.76 Z',
      fill: 'url(#gicon-plane-takeoff-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.90 11.94 Q 2.80 11.20 3.49 10.90 L 3.91 10.70 Q 4.60 10.40 5.20 10.84 L 7.08 12.22 Q 7.60 12.60 8.19 12.32 L 11.61 10.68 Q 12.20 10.40 11.89 9.83 L 9.60 5.55 Q 9.20 4.80 9.99 4.49 L 10.96 4.12 Q 11.80 3.80 12.41 4.46 L 15.96 8.32 Q 16.40 8.80 17.00 8.56 L 19.56 7.53 Q 20.40 7.20 21.03 7.65 L 21.17 7.75 Q 21.80 8.20 21.26 8.92 L 21.14 9.08 Q 20.60 9.80 19.74 10.21 L 12.88 13.48 Q 12.20 13.80 11.50 14.06 L 6.04 16.09 Q 5.20 16.40 4.39 16.04 L 4.18 15.95 Q 3.40 15.60 3.29 14.76 Z M 4.04 14.74 Q 4.09 15.08 4.41 15.23 L 4.88 15.44 Q 5.23 15.59 5.58 15.46 L 11.58 13.23 Q 11.91 13.11 12.22 12.96 L 19.73 9.38 Q 20.11 9.20 20.37 8.86 L 20.48 8.70 Q 20.74 8.36 20.54 8.22 L 20.50 8.19 Q 20.30 8.05 19.95 8.19 L 16.52 9.56 Q 16.20 9.69 15.96 9.43 L 11.85 4.96 Q 11.59 4.68 11.24 4.82 L 10.59 5.07 Q 10.26 5.19 10.43 5.50 L 13.07 10.43 Q 13.23 10.74 12.92 10.89 L 7.83 13.32 Q 7.52 13.47 7.24 13.26 L 4.79 11.47 Q 4.51 11.26 4.19 11.40 L 3.94 11.51 Q 3.62 11.66 3.67 12.00 Z',
      fill: 'url(#gicon-plane-takeoff-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
