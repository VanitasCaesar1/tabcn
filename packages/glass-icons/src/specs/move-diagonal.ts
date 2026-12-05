import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'move-diagonal',
  name: 'Move diagonal',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-move-diagonal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-move-diagonal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 19.56 5.10 Q 19.60 4.40 18.90 4.44 L 14.57 4.71 Q 13.87 4.75 14.37 5.25 L 15.32 6.20 Q 15.60 6.49 15.32 6.77 L 6.77 15.32 Q 6.49 15.60 6.20 15.32 L 5.25 14.37 Q 4.75 13.87 4.71 14.57 L 4.44 18.90 Q 4.40 19.60 5.10 19.56 L 9.43 19.29 Q 10.13 19.25 9.63 18.75 L 8.68 17.80 Q 8.40 17.51 8.68 17.23 L 17.23 8.68 Q 17.51 8.40 17.80 8.68 L 18.75 9.63 Q 19.25 10.13 19.29 9.43 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-move-diagonal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 19.56 5.10 Q 19.60 4.40 18.90 4.44 L 14.57 4.71 Q 13.87 4.75 14.37 5.25 L 15.32 6.20 Q 15.60 6.49 15.32 6.77 L 6.77 15.32 Q 6.49 15.60 6.20 15.32 L 5.25 14.37 Q 4.75 13.87 4.71 14.57 L 4.44 18.90 Q 4.40 19.60 5.10 19.56 L 9.43 19.29 Q 10.13 19.25 9.63 18.75 L 8.68 17.80 Q 8.40 17.51 8.68 17.23 L 17.23 8.68 Q 17.51 8.40 17.80 8.68 L 18.75 9.63 Q 19.25 10.13 19.29 9.43 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-diagonal-glass-b0',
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
      id: 'gicon-move-diagonal-glass-g0',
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
      id: 'gicon-move-diagonal-glass-r0',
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
      mask: 'url(#gicon-move-diagonal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 20.21 5.85 Q 20.25 5.15 19.55 5.19 L 15.22 5.46 Q 14.52 5.50 15.02 6.00 L 15.97 6.95 Q 16.25 7.24 15.97 7.52 L 7.42 16.07 Q 7.14 16.35 6.85 16.07 L 5.90 15.12 Q 5.40 14.62 5.36 15.32 L 5.09 19.65 Q 5.05 20.35 5.75 20.31 L 10.08 20.04 Q 10.78 20.00 10.28 19.50 L 9.33 18.55 Q 9.05 18.26 9.33 17.98 L 17.88 9.43 Q 18.16 9.15 18.45 9.43 L 19.40 10.38 Q 19.90 10.88 19.94 10.18 Z',
          fill: 'url(#gicon-move-diagonal-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-move-diagonal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-move-diagonal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 20.21 5.85 Q 20.25 5.15 19.55 5.19 L 15.22 5.46 Q 14.52 5.50 15.02 6.00 L 15.97 6.95 Q 16.25 7.24 15.97 7.52 L 7.42 16.07 Q 7.14 16.35 6.85 16.07 L 5.90 15.12 Q 5.40 14.62 5.36 15.32 L 5.09 19.65 Q 5.05 20.35 5.75 20.31 L 10.08 20.04 Q 10.78 20.00 10.28 19.50 L 9.33 18.55 Q 9.05 18.26 9.33 17.98 L 17.88 9.43 Q 18.16 9.15 18.45 9.43 L 19.40 10.38 Q 19.90 10.88 19.94 10.18 Z',
              fill: 'url(#gicon-move-diagonal-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 19.56 5.10 Q 19.60 4.40 18.90 4.44 L 14.57 4.71 Q 13.87 4.75 14.37 5.25 L 15.32 6.20 Q 15.60 6.49 15.32 6.77 L 6.77 15.32 Q 6.49 15.60 6.20 15.32 L 5.25 14.37 Q 4.75 13.87 4.71 14.57 L 4.44 18.90 Q 4.40 19.60 5.10 19.56 L 9.43 19.29 Q 10.13 19.25 9.63 18.75 L 8.68 17.80 Q 8.40 17.51 8.68 17.23 L 17.23 8.68 Q 17.51 8.40 17.80 8.68 L 18.75 9.63 Q 19.25 10.13 19.29 9.43 Z',
      fill: 'url(#gicon-move-diagonal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 19.56 5.10 Q 19.60 4.40 18.90 4.44 L 14.57 4.71 Q 13.87 4.75 14.37 5.25 L 15.32 6.20 Q 15.60 6.49 15.32 6.77 L 6.77 15.32 Q 6.49 15.60 6.20 15.32 L 5.25 14.37 Q 4.75 13.87 4.71 14.57 L 4.44 18.90 Q 4.40 19.60 5.10 19.56 L 9.43 19.29 Q 10.13 19.25 9.63 18.75 L 8.68 17.80 Q 8.40 17.51 8.68 17.23 L 17.23 8.68 Q 17.51 8.40 17.80 8.68 L 18.75 9.63 Q 19.25 10.13 19.29 9.43 Z M 18.62 8.07 Q 18.60 8.42 18.35 8.17 L 17.76 7.58 Q 17.51 7.33 17.27 7.58 L 7.58 17.27 Q 7.33 17.51 7.58 17.76 L 8.17 18.35 Q 8.42 18.60 8.07 18.62 L 5.55 18.78 Q 5.20 18.80 5.22 18.45 L 5.38 15.93 Q 5.40 15.58 5.65 15.83 L 6.24 16.42 Q 6.49 16.67 6.73 16.42 L 16.42 6.73 Q 16.67 6.49 16.42 6.24 L 15.83 5.65 Q 15.58 5.40 15.93 5.38 L 18.45 5.22 Q 18.80 5.20 18.78 5.55 Z',
      fill: 'url(#gicon-move-diagonal-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
