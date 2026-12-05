import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'minimize-2',
  name: 'Minimize 2',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-minimize-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-minimize-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 20.41 2.81 Q 19.70 2.10 19.00 2.81 L 16.22 5.59 Q 15.90 5.91 15.58 5.59 L 14.70 4.71 Q 14.17 4.18 14.10 4.92 L 13.67 9.65 Q 13.60 10.40 14.35 10.33 L 19.08 9.90 Q 19.82 9.83 19.29 9.30 L 18.41 8.42 Q 18.09 8.10 18.41 7.78 L 21.19 5.00 Q 21.90 4.30 21.19 3.59 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-minimize-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 20.41 2.81 Q 19.70 2.10 19.00 2.81 L 16.22 5.59 Q 15.90 5.91 15.58 5.59 L 14.70 4.71 Q 14.17 4.18 14.10 4.92 L 13.67 9.65 Q 13.60 10.40 14.35 10.33 L 19.08 9.90 Q 19.82 9.83 19.29 9.30 L 18.41 8.42 Q 18.09 8.10 18.41 7.78 L 21.19 5.00 Q 21.90 4.30 21.19 3.59 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-2-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 12,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.1,
      x2: 0,
      y2: 10.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.1,
      x2: 0,
      y2: 7.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-minimize-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.52 21.12 Q 4.23 21.83 4.93 21.12 L 7.85 18.20 Q 8.17 17.88 8.49 18.20 L 9.34 19.04 Q 9.87 19.58 9.94 18.83 L 10.33 14.35 Q 10.40 13.60 9.65 13.67 L 5.17 14.06 Q 4.42 14.13 4.96 14.66 L 5.80 15.51 Q 6.12 15.83 5.80 16.15 L 2.88 19.07 Q 2.17 19.77 2.88 20.48 Z',
          fill: 'url(#gicon-minimize-2-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-minimize-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 21.15 3.75 Q 20.45 3.05 19.74 3.75 L 16.73 6.76 Q 16.42 7.08 16.10 6.76 L 15.43 6.09 Q 14.89 5.56 14.83 6.30 L 14.47 10.25 Q 14.40 11.00 15.15 10.93 L 19.10 10.57 Q 19.84 10.51 19.31 9.97 L 18.64 9.30 Q 18.32 8.98 18.64 8.67 L 21.65 5.66 Q 22.35 4.95 21.65 4.25 Z',
          fill: 'url(#gicon-minimize-2-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-minimize-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-minimize-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.52 21.12 Q 4.23 21.83 4.93 21.12 L 7.85 18.20 Q 8.17 17.88 8.49 18.20 L 9.34 19.04 Q 9.87 19.58 9.94 18.83 L 10.33 14.35 Q 10.40 13.60 9.65 13.67 L 5.17 14.06 Q 4.42 14.13 4.96 14.66 L 5.80 15.51 Q 6.12 15.83 5.80 16.15 L 2.88 19.07 Q 2.17 19.77 2.88 20.48 Z',
              fill: 'url(#gicon-minimize-2-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 21.15 3.75 Q 20.45 3.05 19.74 3.75 L 16.73 6.76 Q 16.42 7.08 16.10 6.76 L 15.43 6.09 Q 14.89 5.56 14.83 6.30 L 14.47 10.25 Q 14.40 11.00 15.15 10.93 L 19.10 10.57 Q 19.84 10.51 19.31 9.97 L 18.64 9.30 Q 18.32 8.98 18.64 8.67 L 21.65 5.66 Q 22.35 4.95 21.65 4.25 Z',
              fill: 'url(#gicon-minimize-2-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 20.41 2.81 Q 19.70 2.10 19.00 2.81 L 16.22 5.59 Q 15.90 5.91 15.58 5.59 L 14.70 4.71 Q 14.17 4.18 14.10 4.92 L 13.67 9.65 Q 13.60 10.40 14.35 10.33 L 19.08 9.90 Q 19.82 9.83 19.29 9.30 L 18.41 8.42 Q 18.09 8.10 18.41 7.78 L 21.19 5.00 Q 21.90 4.30 21.19 3.59 Z',
      fill: 'url(#gicon-minimize-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 20.41 2.81 Q 19.70 2.10 19.00 2.81 L 16.22 5.59 Q 15.90 5.91 15.58 5.59 L 14.70 4.71 Q 14.17 4.18 14.10 4.92 L 13.67 9.65 Q 13.60 10.40 14.35 10.33 L 19.08 9.90 Q 19.82 9.83 19.29 9.30 L 18.41 8.42 Q 18.09 8.10 18.41 7.78 L 21.19 5.00 Q 21.90 4.30 21.19 3.59 Z M 20.50 3.96 Q 20.84 4.30 20.50 4.63 L 17.28 7.85 Q 17.03 8.10 17.28 8.35 L 17.91 8.98 Q 18.16 9.23 17.81 9.26 L 14.78 9.54 Q 14.43 9.57 14.46 9.22 L 14.74 6.19 Q 14.77 5.84 15.02 6.09 L 15.65 6.72 Q 15.90 6.97 16.15 6.72 L 19.37 3.50 Q 19.70 3.16 20.04 3.50 Z',
      fill: 'url(#gicon-minimize-2-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
