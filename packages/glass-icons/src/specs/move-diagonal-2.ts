import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'move-diagonal-2',
  name: 'Move diagonal 2',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-move-diagonal-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-move-diagonal-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.10 4.44 Q 4.40 4.40 4.44 5.10 L 4.71 9.43 Q 4.75 10.13 5.25 9.63 L 6.20 8.68 Q 6.49 8.40 6.77 8.68 L 15.32 17.23 Q 15.60 17.51 15.32 17.80 L 14.37 18.75 Q 13.87 19.25 14.57 19.29 L 18.90 19.56 Q 19.60 19.60 19.56 18.90 L 19.29 14.57 Q 19.25 13.87 18.75 14.37 L 17.80 15.32 Q 17.51 15.60 17.23 15.32 L 8.68 6.77 Q 8.40 6.49 8.68 6.20 L 9.63 5.25 Q 10.13 4.75 9.43 4.71 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-move-diagonal-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.10 4.44 Q 4.40 4.40 4.44 5.10 L 4.71 9.43 Q 4.75 10.13 5.25 9.63 L 6.20 8.68 Q 6.49 8.40 6.77 8.68 L 15.32 17.23 Q 15.60 17.51 15.32 17.80 L 14.37 18.75 Q 13.87 19.25 14.57 19.29 L 18.90 19.56 Q 19.60 19.60 19.56 18.90 L 19.29 14.57 Q 19.25 13.87 18.75 14.37 L 17.80 15.32 Q 17.51 15.60 17.23 15.32 L 8.68 6.77 Q 8.40 6.49 8.68 6.20 L 9.63 5.25 Q 10.13 4.75 9.43 4.71 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-diagonal-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.15,
      x2: 0,
      y2: 20.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-diagonal-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-diagonal-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-move-diagonal-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.75 5.19 Q 5.05 5.15 5.09 5.85 L 5.36 10.18 Q 5.40 10.88 5.90 10.38 L 6.85 9.43 Q 7.14 9.15 7.42 9.43 L 15.97 17.98 Q 16.25 18.26 15.97 18.55 L 15.02 19.50 Q 14.52 20.00 15.22 20.04 L 19.55 20.31 Q 20.25 20.35 20.21 19.65 L 19.94 15.32 Q 19.90 14.62 19.40 15.12 L 18.45 16.07 Q 18.16 16.35 17.88 16.07 L 9.33 7.52 Q 9.05 7.24 9.33 6.95 L 10.28 6.00 Q 10.78 5.50 10.08 5.46 Z',
          fill: 'url(#gicon-move-diagonal-2-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-move-diagonal-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-move-diagonal-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.75 5.19 Q 5.05 5.15 5.09 5.85 L 5.36 10.18 Q 5.40 10.88 5.90 10.38 L 6.85 9.43 Q 7.14 9.15 7.42 9.43 L 15.97 17.98 Q 16.25 18.26 15.97 18.55 L 15.02 19.50 Q 14.52 20.00 15.22 20.04 L 19.55 20.31 Q 20.25 20.35 20.21 19.65 L 19.94 15.32 Q 19.90 14.62 19.40 15.12 L 18.45 16.07 Q 18.16 16.35 17.88 16.07 L 9.33 7.52 Q 9.05 7.24 9.33 6.95 L 10.28 6.00 Q 10.78 5.50 10.08 5.46 Z',
              fill: 'url(#gicon-move-diagonal-2-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.10 4.44 Q 4.40 4.40 4.44 5.10 L 4.71 9.43 Q 4.75 10.13 5.25 9.63 L 6.20 8.68 Q 6.49 8.40 6.77 8.68 L 15.32 17.23 Q 15.60 17.51 15.32 17.80 L 14.37 18.75 Q 13.87 19.25 14.57 19.29 L 18.90 19.56 Q 19.60 19.60 19.56 18.90 L 19.29 14.57 Q 19.25 13.87 18.75 14.37 L 17.80 15.32 Q 17.51 15.60 17.23 15.32 L 8.68 6.77 Q 8.40 6.49 8.68 6.20 L 9.63 5.25 Q 10.13 4.75 9.43 4.71 Z',
      fill: 'url(#gicon-move-diagonal-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.10 4.44 Q 4.40 4.40 4.44 5.10 L 4.71 9.43 Q 4.75 10.13 5.25 9.63 L 6.20 8.68 Q 6.49 8.40 6.77 8.68 L 15.32 17.23 Q 15.60 17.51 15.32 17.80 L 14.37 18.75 Q 13.87 19.25 14.57 19.29 L 18.90 19.56 Q 19.60 19.60 19.56 18.90 L 19.29 14.57 Q 19.25 13.87 18.75 14.37 L 17.80 15.32 Q 17.51 15.60 17.23 15.32 L 8.68 6.77 Q 8.40 6.49 8.68 6.20 L 9.63 5.25 Q 10.13 4.75 9.43 4.71 Z M 8.07 5.38 Q 8.42 5.40 8.17 5.65 L 7.58 6.24 Q 7.33 6.49 7.58 6.73 L 17.27 16.42 Q 17.51 16.67 17.76 16.42 L 18.35 15.83 Q 18.60 15.58 18.62 15.93 L 18.78 18.45 Q 18.80 18.80 18.45 18.78 L 15.93 18.62 Q 15.58 18.60 15.83 18.35 L 16.42 17.76 Q 16.67 17.51 16.42 17.27 L 6.73 7.58 Q 6.49 7.33 6.24 7.58 L 5.65 8.17 Q 5.40 8.42 5.38 8.07 L 5.22 5.55 Q 5.20 5.20 5.55 5.22 Z',
      fill: 'url(#gicon-move-diagonal-2-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
