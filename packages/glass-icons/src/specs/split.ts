import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'split',
  name: 'Split',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-split-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-split-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.28 13.21 Q 13.07 13.83 13.68 13.03 L 16.90 8.86 Q 17.18 8.51 17.53 8.78 L 18.36 9.42 Q 18.96 9.88 18.94 9.13 L 18.82 4.95 Q 18.80 4.20 18.07 4.37 L 13.99 5.31 Q 13.26 5.48 13.85 5.94 L 14.69 6.58 Q 15.04 6.86 14.77 7.21 L 11.54 11.38 Q 10.93 12.17 11.72 12.79 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-split-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.28 13.21 Q 13.07 13.83 13.68 13.03 L 16.90 8.86 Q 17.18 8.51 17.53 8.78 L 18.36 9.42 Q 18.96 9.88 18.94 9.13 L 18.82 4.95 Q 18.80 4.20 18.07 4.37 L 13.99 5.31 Q 13.26 5.48 13.85 5.94 L 14.69 6.58 Q 15.04 6.86 14.77 7.21 L 11.54 11.38 Q 10.93 12.17 11.72 12.79 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-split-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-split-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-split-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 13.83,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-split-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 10.17,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-split-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.20 12.85 Q 12.99 12.24 12.38 11.44 L 9.03 7.12 Q 8.76 6.76 9.11 6.48 L 9.86 5.90 Q 10.46 5.44 9.73 5.27 L 5.93 4.37 Q 5.20 4.20 5.18 4.95 L 5.09 8.85 Q 5.08 9.60 5.67 9.14 L 6.42 8.56 Q 6.78 8.29 7.05 8.64 L 10.40 12.97 Q 11.01 13.76 11.80 13.15 Z M 13.25 20.60 L 13.25 12.60 A 1.25 1.25 0 0 0 10.75 12.60 L 10.75 20.60 A 1.25 1.25 0 0 0 13.25 20.60 Z',
          fill: 'url(#gicon-split-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-split-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.76 13.72 Q 13.55 14.33 14.16 13.54 L 17.63 9.05 Q 17.90 8.70 18.26 8.97 L 18.97 9.52 Q 19.57 9.98 19.54 9.23 L 19.42 5.55 Q 19.40 4.80 18.67 4.97 L 15.07 5.78 Q 14.34 5.95 14.94 6.41 L 15.65 6.96 Q 16.00 7.23 15.73 7.59 L 12.26 12.07 Q 11.65 12.87 12.44 13.48 Z',
          fill: 'url(#gicon-split-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-split-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-split-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.20 12.85 Q 12.99 12.24 12.38 11.44 L 9.03 7.12 Q 8.76 6.76 9.11 6.48 L 9.86 5.90 Q 10.46 5.44 9.73 5.27 L 5.93 4.37 Q 5.20 4.20 5.18 4.95 L 5.09 8.85 Q 5.08 9.60 5.67 9.14 L 6.42 8.56 Q 6.78 8.29 7.05 8.64 L 10.40 12.97 Q 11.01 13.76 11.80 13.15 Z M 13.25 20.60 L 13.25 12.60 A 1.25 1.25 0 0 0 10.75 12.60 L 10.75 20.60 A 1.25 1.25 0 0 0 13.25 20.60 Z',
              fill: 'url(#gicon-split-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 12.76 13.72 Q 13.55 14.33 14.16 13.54 L 17.63 9.05 Q 17.90 8.70 18.26 8.97 L 18.97 9.52 Q 19.57 9.98 19.54 9.23 L 19.42 5.55 Q 19.40 4.80 18.67 4.97 L 15.07 5.78 Q 14.34 5.95 14.94 6.41 L 15.65 6.96 Q 16.00 7.23 15.73 7.59 L 12.26 12.07 Q 11.65 12.87 12.44 13.48 Z',
              fill: 'url(#gicon-split-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.28 13.21 Q 13.07 13.83 13.68 13.03 L 16.90 8.86 Q 17.18 8.51 17.53 8.78 L 18.36 9.42 Q 18.96 9.88 18.94 9.13 L 18.82 4.95 Q 18.80 4.20 18.07 4.37 L 13.99 5.31 Q 13.26 5.48 13.85 5.94 L 14.69 6.58 Q 15.04 6.86 14.77 7.21 L 11.54 11.38 Q 10.93 12.17 11.72 12.79 Z',
      fill: 'url(#gicon-split-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.28 13.21 Q 13.07 13.83 13.68 13.03 L 16.90 8.86 Q 17.18 8.51 17.53 8.78 L 18.36 9.42 Q 18.96 9.88 18.94 9.13 L 18.82 4.95 Q 18.80 4.20 18.07 4.37 L 13.99 5.31 Q 13.26 5.48 13.85 5.94 L 14.69 6.58 Q 15.04 6.86 14.77 7.21 L 11.54 11.38 Q 10.93 12.17 11.72 12.79 Z M 12.36 12.33 Q 11.98 12.04 12.27 11.66 L 15.88 7.00 Q 16.09 6.72 15.82 6.51 L 15.25 6.07 Q 14.97 5.85 15.31 5.78 L 17.73 5.22 Q 18.08 5.14 18.09 5.49 L 18.15 7.97 Q 18.16 8.32 17.89 8.11 L 17.32 7.67 Q 17.04 7.46 16.83 7.73 L 13.22 12.40 Q 12.93 12.77 12.56 12.48 Z',
      fill: 'url(#gicon-split-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
