import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'heart-crack',
  name: 'Heart crack',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-heart-crack-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-heart-crack-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.05 5.57 Q 12.00 6.60 12.95 5.57 L 13.43 5.06 Q 14.60 3.80 16.31 3.80 L 16.69 3.80 Q 18.40 3.80 19.57 5.15 L 19.83 5.45 Q 21.00 6.80 20.91 8.87 L 20.89 9.33 Q 20.80 11.40 19.35 13.05 L 17.59 15.05 Q 16.40 16.40 15.04 17.58 L 13.06 19.28 Q 12.00 20.20 10.94 19.28 L 8.96 17.58 Q 7.60 16.40 6.41 15.05 L 4.65 13.05 Q 3.20 11.40 3.11 9.33 L 3.09 8.87 Q 3.00 6.80 4.17 5.45 L 4.43 5.15 Q 5.60 3.80 7.31 3.80 L 7.69 3.80 Q 9.40 3.80 10.57 5.06 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-heart-crack-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.05 5.57 Q 12.00 6.60 12.95 5.57 L 13.43 5.06 Q 14.60 3.80 16.31 3.80 L 16.69 3.80 Q 18.40 3.80 19.57 5.15 L 19.83 5.45 Q 21.00 6.80 20.91 8.87 L 20.89 9.33 Q 20.80 11.40 19.35 13.05 L 17.59 15.05 Q 16.40 16.40 15.04 17.58 L 13.06 19.28 Q 12.00 20.20 10.94 19.28 L 8.96 17.58 Q 7.60 16.40 6.41 15.05 L 4.65 13.05 Q 3.20 11.40 3.11 9.33 L 3.09 8.87 Q 3.00 6.80 4.17 5.45 L 4.43 5.15 Q 5.60 3.80 7.31 3.80 L 7.69 3.80 Q 9.40 3.80 10.57 5.06 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-crack-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 20.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-crack-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-crack-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-crack-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.9,
      x2: 0,
      y2: 18.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-heart-crack-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.65 6.27 Q 12.60 7.30 13.55 6.27 L 14.03 5.76 Q 15.20 4.50 16.91 4.50 L 17.29 4.50 Q 19.00 4.50 20.17 5.85 L 20.43 6.15 Q 21.60 7.50 21.51 9.57 L 21.49 10.03 Q 21.40 12.10 19.95 13.75 L 18.19 15.75 Q 17.00 17.10 15.64 18.28 L 13.66 19.98 Q 12.60 20.90 11.54 19.98 L 9.56 18.28 Q 8.20 17.10 7.01 15.75 L 5.25 13.75 Q 3.80 12.10 3.71 10.03 L 3.69 9.57 Q 3.60 7.50 4.77 6.15 L 5.03 5.85 Q 6.20 4.50 7.91 4.50 L 8.29 4.50 Q 10.00 4.50 11.17 5.76 Z',
          fill: 'url(#gicon-heart-crack-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-heart-crack-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-heart-crack-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.65 6.27 Q 12.60 7.30 13.55 6.27 L 14.03 5.76 Q 15.20 4.50 16.91 4.50 L 17.29 4.50 Q 19.00 4.50 20.17 5.85 L 20.43 6.15 Q 21.60 7.50 21.51 9.57 L 21.49 10.03 Q 21.40 12.10 19.95 13.75 L 18.19 15.75 Q 17.00 17.10 15.64 18.28 L 13.66 19.98 Q 12.60 20.90 11.54 19.98 L 9.56 18.28 Q 8.20 17.10 7.01 15.75 L 5.25 13.75 Q 3.80 12.10 3.71 10.03 L 3.69 9.57 Q 3.60 7.50 4.77 6.15 L 5.03 5.85 Q 6.20 4.50 7.91 4.50 L 8.29 4.50 Q 10.00 4.50 11.17 5.76 Z',
              fill: 'url(#gicon-heart-crack-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.05 5.57 Q 12.00 6.60 12.95 5.57 L 13.43 5.06 Q 14.60 3.80 16.31 3.80 L 16.69 3.80 Q 18.40 3.80 19.57 5.15 L 19.83 5.45 Q 21.00 6.80 20.91 8.87 L 20.89 9.33 Q 20.80 11.40 19.35 13.05 L 17.59 15.05 Q 16.40 16.40 15.04 17.58 L 13.06 19.28 Q 12.00 20.20 10.94 19.28 L 8.96 17.58 Q 7.60 16.40 6.41 15.05 L 4.65 13.05 Q 3.20 11.40 3.11 9.33 L 3.09 8.87 Q 3.00 6.80 4.17 5.45 L 4.43 5.15 Q 5.60 3.80 7.31 3.80 L 7.69 3.80 Q 9.40 3.80 10.57 5.06 Z',
      fill: 'url(#gicon-heart-crack-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.05 5.57 Q 12.00 6.60 12.95 5.57 L 13.43 5.06 Q 14.60 3.80 16.31 3.80 L 16.69 3.80 Q 18.40 3.80 19.57 5.15 L 19.83 5.45 Q 21.00 6.80 20.91 8.87 L 20.89 9.33 Q 20.80 11.40 19.35 13.05 L 17.59 15.05 Q 16.40 16.40 15.04 17.58 L 13.06 19.28 Q 12.00 20.20 10.94 19.28 L 8.96 17.58 Q 7.60 16.40 6.41 15.05 L 4.65 13.05 Q 3.20 11.40 3.11 9.33 L 3.09 8.87 Q 3.00 6.80 4.17 5.45 L 4.43 5.15 Q 5.60 3.80 7.31 3.80 L 7.69 3.80 Q 9.40 3.80 10.57 5.06 Z M 9.94 5.48 Q 9.07 4.55 7.80 4.55 L 7.35 4.55 Q 5.94 4.55 4.96 5.68 L 4.74 5.93 Q 3.76 7.07 3.84 8.74 L 3.87 9.43 Q 3.94 11.10 5.04 12.36 L 7.29 14.91 Q 8.13 15.87 9.09 16.70 L 11.34 18.64 Q 12.00 19.21 12.66 18.64 L 14.91 16.70 Q 15.87 15.87 16.71 14.91 L 18.96 12.36 Q 20.06 11.10 20.13 9.43 L 20.16 8.74 Q 20.24 7.07 19.26 5.93 L 19.04 5.68 Q 18.06 4.55 16.65 4.55 L 16.20 4.55 Q 14.93 4.55 14.06 5.48 L 12.60 7.06 Q 12.00 7.70 11.40 7.06 Z',
      fill: 'url(#gicon-heart-crack-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.00 7.20 L 11.20 10.81 L 14.97 12.80 L 12.42 18.37 A 0.90 0.90 0 0 1 10.78 17.63 L 12.63 13.60 L 8.80 11.59 L 11.40 6.40 A 0.90 0.90 0 0 1 13.00 7.20 Z',
      fill: 'url(#gicon-heart-crack-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
