import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'umbrella-off',
  name: 'Umbrella off',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-umbrella-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-umbrella-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.00 12.80 Q 2.80 12.80 2.94 11.80 L 3.06 10.97 Q 3.11 10.57 3.28 10.21 L 3.87 8.87 Q 4.03 8.50 4.29 8.19 L 5.24 7.03 Q 5.49 6.72 5.82 6.49 L 7.07 5.59 Q 7.40 5.35 7.77 5.21 L 9.25 4.64 Q 9.62 4.49 10.02 4.44 L 11.60 4.25 Q 12.00 4.20 12.40 4.25 L 13.98 4.44 Q 14.38 4.49 14.75 4.64 L 16.23 5.21 Q 16.60 5.35 16.93 5.59 L 18.18 6.49 Q 18.51 6.72 18.76 7.03 L 19.71 8.19 Q 19.97 8.50 20.13 8.87 L 20.72 10.21 Q 20.89 10.57 20.94 10.97 L 21.06 11.80 Q 21.20 12.80 20.00 12.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-umbrella-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.00 12.80 Q 2.80 12.80 2.94 11.80 L 3.06 10.97 Q 3.11 10.57 3.28 10.21 L 3.87 8.87 Q 4.03 8.50 4.29 8.19 L 5.24 7.03 Q 5.49 6.72 5.82 6.49 L 7.07 5.59 Q 7.40 5.35 7.77 5.21 L 9.25 4.64 Q 9.62 4.49 10.02 4.44 L 11.60 4.25 Q 12.00 4.20 12.40 4.25 L 13.98 4.44 Q 14.38 4.49 14.75 4.64 L 16.23 5.21 Q 16.60 5.35 16.93 5.59 L 18.18 6.49 Q 18.51 6.72 18.76 7.03 L 19.71 8.19 Q 19.97 8.50 20.13 8.87 L 20.72 10.21 Q 20.89 10.57 20.94 10.97 L 21.06 11.80 Q 21.20 12.80 20.00 12.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-umbrella-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.89 4.51 L 19.49 22.11 A 1.85 1.85 0 0 0 22.11 19.49 L 4.51 1.89 A 1.85 1.85 0 0 0 1.89 4.51 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-umbrella-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-umbrella-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 12.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-umbrella-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 9.53,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-umbrella-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-umbrella-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-umbrella-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 10.95 2.40 L 10.95 18.60 A 1.05 1.05 0 0 0 13.05 18.60 L 13.05 2.40 A 1.05 1.05 0 0 0 10.95 2.40 Z M 17.45 18.60 A 3.25 3.25 0 0 1 10.95 18.60 A 1.05 1.05 0 0 1 13.05 18.60 A 1.15 1.15 0 0 0 15.35 18.60 A 1.05 1.05 0 0 1 17.45 18.60 Z M 4.65 13.55 Q 3.45 13.55 3.59 12.55 L 3.71 11.72 Q 3.76 11.32 3.93 10.96 L 4.52 9.62 Q 4.68 9.25 4.94 8.94 L 5.89 7.78 Q 6.14 7.47 6.47 7.24 L 7.72 6.34 Q 8.05 6.10 8.42 5.96 L 9.90 5.39 Q 10.27 5.24 10.67 5.19 L 12.25 5.00 Q 12.65 4.95 13.05 5.00 L 14.63 5.19 Q 15.03 5.24 15.40 5.39 L 16.88 5.96 Q 17.25 6.10 17.58 6.34 L 18.83 7.24 Q 19.16 7.47 19.41 7.78 L 20.36 8.94 Q 20.62 9.25 20.78 9.62 L 21.37 10.96 Q 21.54 11.32 21.59 11.72 L 21.71 12.55 Q 21.85 13.55 20.65 13.55 Z',
              fill: 'url(#gicon-umbrella-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-umbrella-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-umbrella-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 10.95 2.40 L 10.95 18.60 A 1.05 1.05 0 0 0 13.05 18.60 L 13.05 2.40 A 1.05 1.05 0 0 0 10.95 2.40 Z M 17.45 18.60 A 3.25 3.25 0 0 1 10.95 18.60 A 1.05 1.05 0 0 1 13.05 18.60 A 1.15 1.15 0 0 0 15.35 18.60 A 1.05 1.05 0 0 1 17.45 18.60 Z M 4.65 13.55 Q 3.45 13.55 3.59 12.55 L 3.71 11.72 Q 3.76 11.32 3.93 10.96 L 4.52 9.62 Q 4.68 9.25 4.94 8.94 L 5.89 7.78 Q 6.14 7.47 6.47 7.24 L 7.72 6.34 Q 8.05 6.10 8.42 5.96 L 9.90 5.39 Q 10.27 5.24 10.67 5.19 L 12.25 5.00 Q 12.65 4.95 13.05 5.00 L 14.63 5.19 Q 15.03 5.24 15.40 5.39 L 16.88 5.96 Q 17.25 6.10 17.58 6.34 L 18.83 7.24 Q 19.16 7.47 19.41 7.78 L 20.36 8.94 Q 20.62 9.25 20.78 9.62 L 21.37 10.96 Q 21.54 11.32 21.59 11.72 L 21.71 12.55 Q 21.85 13.55 20.65 13.55 Z',
                  fill: 'url(#gicon-umbrella-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 4.00 12.80 Q 2.80 12.80 2.94 11.80 L 3.06 10.97 Q 3.11 10.57 3.28 10.21 L 3.87 8.87 Q 4.03 8.50 4.29 8.19 L 5.24 7.03 Q 5.49 6.72 5.82 6.49 L 7.07 5.59 Q 7.40 5.35 7.77 5.21 L 9.25 4.64 Q 9.62 4.49 10.02 4.44 L 11.60 4.25 Q 12.00 4.20 12.40 4.25 L 13.98 4.44 Q 14.38 4.49 14.75 4.64 L 16.23 5.21 Q 16.60 5.35 16.93 5.59 L 18.18 6.49 Q 18.51 6.72 18.76 7.03 L 19.71 8.19 Q 19.97 8.50 20.13 8.87 L 20.72 10.21 Q 20.89 10.57 20.94 10.97 L 21.06 11.80 Q 21.20 12.80 20.00 12.80 Z',
          fill: 'url(#gicon-umbrella-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 4.00 12.80 Q 2.80 12.80 2.94 11.80 L 3.06 10.97 Q 3.11 10.57 3.28 10.21 L 3.87 8.87 Q 4.03 8.50 4.29 8.19 L 5.24 7.03 Q 5.49 6.72 5.82 6.49 L 7.07 5.59 Q 7.40 5.35 7.77 5.21 L 9.25 4.64 Q 9.62 4.49 10.02 4.44 L 11.60 4.25 Q 12.00 4.20 12.40 4.25 L 13.98 4.44 Q 14.38 4.49 14.75 4.64 L 16.23 5.21 Q 16.60 5.35 16.93 5.59 L 18.18 6.49 Q 18.51 6.72 18.76 7.03 L 19.71 8.19 Q 19.97 8.50 20.13 8.87 L 20.72 10.21 Q 20.89 10.57 20.94 10.97 L 21.06 11.80 Q 21.20 12.80 20.00 12.80 Z M 19.66 12.05 Q 20.34 12.05 20.26 11.48 L 20.21 11.13 Q 20.16 10.78 20.02 10.46 L 19.46 9.22 Q 19.32 8.90 19.10 8.63 L 18.21 7.54 Q 17.99 7.27 17.70 7.07 L 16.52 6.22 Q 16.24 6.02 15.91 5.89 L 14.52 5.35 Q 14.20 5.23 13.85 5.18 L 12.35 5.00 Q 12.00 4.96 11.65 5.00 L 10.15 5.18 Q 9.80 5.23 9.48 5.35 L 8.09 5.89 Q 7.76 6.02 7.48 6.22 L 6.30 7.07 Q 6.01 7.27 5.79 7.54 L 4.90 8.63 Q 4.68 8.90 4.54 9.22 L 3.98 10.46 Q 3.84 10.78 3.79 11.13 L 3.74 11.48 Q 3.66 12.05 4.34 12.05 Z',
          fill: 'url(#gicon-umbrella-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.09 4.51 L 19.49 20.91 A 1.00 1.00 0 0 0 20.91 19.49 L 4.51 3.09 A 1.00 1.00 0 0 0 3.09 4.51 Z',
      fill: 'url(#gicon-umbrella-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
