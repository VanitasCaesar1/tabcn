import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'star',
  name: 'Star',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-star-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-star-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'rect',
          x: -12,
          y: -12,
          width: 48,
          height: 48,
          fill: '#fff',
        },
        {
          tag: 'path',
          d: 'M 11.21 3.55 Q 11.65 2.60 12.09 3.55 L 13.95 7.60 Q 14.32 8.42 15.22 8.52 L 19.64 9.04 Q 20.69 9.16 19.91 9.88 L 16.64 12.90 Q 15.98 13.51 16.15 14.39 L 17.03 18.76 Q 17.23 19.79 16.32 19.27 L 12.43 17.09 Q 11.65 16.65 10.87 17.09 L 6.98 19.27 Q 6.07 19.79 6.27 18.76 L 7.15 14.39 Q 7.32 13.51 6.66 12.90 L 3.39 9.88 Q 2.61 9.16 3.66 9.04 L 8.08 8.52 Q 8.98 8.42 9.35 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-star-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.21 3.55 Q 11.65 2.60 12.09 3.55 L 13.95 7.60 Q 14.32 8.42 15.22 8.52 L 19.64 9.04 Q 20.69 9.16 19.91 9.88 L 16.64 12.90 Q 15.98 13.51 16.15 14.39 L 17.03 18.76 Q 17.23 19.79 16.32 19.27 L 12.43 17.09 Q 11.65 16.65 10.87 17.09 L 6.98 19.27 Q 6.07 19.79 6.27 18.76 L 7.15 14.39 Q 7.32 13.51 6.66 12.90 L 3.39 9.88 Q 2.61 9.16 3.66 9.04 L 8.08 8.52 Q 8.98 8.42 9.35 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-star-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.59,
      stops: [
        {
          stopColor: '#6c6c72',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#2d2d32',
          stopOpacity: 1,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-star-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 19.79,
      stops: [
        {
          stopColor: '#e3e3e5',
          stopOpacity: 0.62,
        },
        {
          offset: '1',
          stopColor: '#bbbbc0',
          stopOpacity: 0.62,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-star-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 13.26,
      stops: [
        {
          stopColor: '#fff',
        },
        {
          offset: '1',
          stopColor: '#fff',
          stopOpacity: 0,
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-star-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.96 4.35 Q 12.40 3.40 12.84 4.35 L 14.70 8.40 Q 15.07 9.22 15.97 9.32 L 20.39 9.84 Q 21.44 9.96 20.66 10.68 L 17.39 13.70 Q 16.73 14.31 16.90 15.19 L 17.78 19.56 Q 17.98 20.59 17.07 20.07 L 13.18 17.89 Q 12.40 17.45 11.62 17.89 L 7.73 20.07 Q 6.82 20.59 7.02 19.56 L 7.90 15.19 Q 8.07 14.31 7.41 13.70 L 4.14 10.68 Q 3.36 9.96 4.41 9.84 L 8.83 9.32 Q 9.73 9.22 10.10 8.40 Z',
          fill: 'url(#gicon-star-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-star-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-star-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.96 4.35 Q 12.40 3.40 12.84 4.35 L 14.70 8.40 Q 15.07 9.22 15.97 9.32 L 20.39 9.84 Q 21.44 9.96 20.66 10.68 L 17.39 13.70 Q 16.73 14.31 16.90 15.19 L 17.78 19.56 Q 17.98 20.59 17.07 20.07 L 13.18 17.89 Q 12.40 17.45 11.62 17.89 L 7.73 20.07 Q 6.82 20.59 7.02 19.56 L 7.90 15.19 Q 8.07 14.31 7.41 13.70 L 4.14 10.68 Q 3.36 9.96 4.41 9.84 L 8.83 9.32 Q 9.73 9.22 10.10 8.40 Z',
              fill: 'url(#gicon-star-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.21 3.55 Q 11.65 2.60 12.09 3.55 L 13.95 7.60 Q 14.32 8.42 15.22 8.52 L 19.64 9.04 Q 20.69 9.16 19.91 9.88 L 16.64 12.90 Q 15.98 13.51 16.15 14.39 L 17.03 18.76 Q 17.23 19.79 16.32 19.27 L 12.43 17.09 Q 11.65 16.65 10.87 17.09 L 6.98 19.27 Q 6.07 19.79 6.27 18.76 L 7.15 14.39 Q 7.32 13.51 6.66 12.90 L 3.39 9.88 Q 2.61 9.16 3.66 9.04 L 8.08 8.52 Q 8.98 8.42 9.35 7.60 Z',
      fill: 'url(#gicon-star-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.21 3.55 Q 11.65 2.60 12.09 3.55 L 13.95 7.60 Q 14.32 8.42 15.22 8.52 L 19.64 9.04 Q 20.69 9.16 19.91 9.88 L 16.64 12.90 Q 15.98 13.51 16.15 14.39 L 17.03 18.76 Q 17.23 19.79 16.32 19.27 L 12.43 17.09 Q 11.65 16.65 10.87 17.09 L 6.98 19.27 Q 6.07 19.79 6.27 18.76 L 7.15 14.39 Q 7.32 13.51 6.66 12.90 L 3.39 9.88 Q 2.61 9.16 3.66 9.04 L 8.08 8.52 Q 8.98 8.42 9.35 7.60 Z M 9.67 8.71 Q 9.48 9.11 9.03 9.17 L 4.92 9.65 Q 4.32 9.72 4.76 10.13 L 7.81 12.94 Q 8.14 13.24 8.05 13.68 L 7.24 17.74 Q 7.12 18.33 7.64 18.04 L 11.26 16.01 Q 11.65 15.79 12.04 16.01 L 15.66 18.04 Q 16.18 18.33 16.06 17.74 L 15.25 13.68 Q 15.16 13.24 15.49 12.94 L 18.54 10.13 Q 18.98 9.72 18.38 9.65 L 14.27 9.17 Q 13.82 9.11 13.63 8.71 L 11.90 4.94 Q 11.65 4.40 11.40 4.94 Z',
      fill: 'url(#gicon-star-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
