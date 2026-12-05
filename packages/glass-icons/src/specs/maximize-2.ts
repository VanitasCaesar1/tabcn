import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'maximize-2',
  name: 'Maximize 2',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-maximize-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-maximize-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.59 11.19 Q 14.30 11.90 15.00 11.19 L 18.04 8.15 Q 18.36 7.83 18.68 8.15 L 19.70 9.18 Q 20.23 9.71 20.30 8.96 L 20.74 3.95 Q 20.80 3.20 20.05 3.26 L 15.04 3.70 Q 14.29 3.77 14.82 4.30 L 15.85 5.32 Q 16.17 5.64 15.85 5.96 L 12.81 9.00 Q 12.10 9.70 12.81 10.41 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-maximize-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.59 11.19 Q 14.30 11.90 15.00 11.19 L 18.04 8.15 Q 18.36 7.83 18.68 8.15 L 19.70 9.18 Q 20.23 9.71 20.30 8.96 L 20.74 3.95 Q 20.80 3.20 20.05 3.26 L 15.04 3.70 Q 14.29 3.77 14.82 4.30 L 15.85 5.32 Q 16.17 5.64 15.85 5.96 L 12.81 9.00 Q 12.10 9.70 12.81 10.41 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-2-glass-b0',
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
      id: 'gicon-maximize-2-glass-b1',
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
      id: 'gicon-maximize-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 11.9,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 8.59,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.48 12.88 Q 9.77 12.17 9.07 12.88 L 5.89 16.06 Q 5.57 16.38 5.25 16.06 L 4.30 15.11 Q 3.77 14.58 3.70 15.32 L 3.27 20.05 Q 3.20 20.80 3.95 20.73 L 8.68 20.30 Q 9.42 20.23 8.89 19.70 L 7.94 18.75 Q 7.62 18.43 7.94 18.11 L 11.12 14.93 Q 11.83 14.23 11.12 13.52 Z',
          fill: 'url(#gicon-maximize-2-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.25 11.65 Q 14.95 12.35 15.66 11.65 L 18.93 8.38 Q 19.24 8.07 19.56 8.38 L 20.30 9.13 Q 20.83 9.66 20.91 8.91 L 21.33 4.75 Q 21.40 4.00 20.65 4.07 L 16.49 4.49 Q 15.74 4.57 16.27 5.10 L 17.02 5.84 Q 17.33 6.16 17.02 6.47 L 13.75 9.74 Q 13.05 10.45 13.75 11.15 Z',
          fill: 'url(#gicon-maximize-2-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-maximize-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.48 12.88 Q 9.77 12.17 9.07 12.88 L 5.89 16.06 Q 5.57 16.38 5.25 16.06 L 4.30 15.11 Q 3.77 14.58 3.70 15.32 L 3.27 20.05 Q 3.20 20.80 3.95 20.73 L 8.68 20.30 Q 9.42 20.23 8.89 19.70 L 7.94 18.75 Q 7.62 18.43 7.94 18.11 L 11.12 14.93 Q 11.83 14.23 11.12 13.52 Z',
              fill: 'url(#gicon-maximize-2-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 14.25 11.65 Q 14.95 12.35 15.66 11.65 L 18.93 8.38 Q 19.24 8.07 19.56 8.38 L 20.30 9.13 Q 20.83 9.66 20.91 8.91 L 21.33 4.75 Q 21.40 4.00 20.65 4.07 L 16.49 4.49 Q 15.74 4.57 16.27 5.10 L 17.02 5.84 Q 17.33 6.16 17.02 6.47 L 13.75 9.74 Q 13.05 10.45 13.75 11.15 Z',
              fill: 'url(#gicon-maximize-2-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.59 11.19 Q 14.30 11.90 15.00 11.19 L 18.04 8.15 Q 18.36 7.83 18.68 8.15 L 19.70 9.18 Q 20.23 9.71 20.30 8.96 L 20.74 3.95 Q 20.80 3.20 20.05 3.26 L 15.04 3.70 Q 14.29 3.77 14.82 4.30 L 15.85 5.32 Q 16.17 5.64 15.85 5.96 L 12.81 9.00 Q 12.10 9.70 12.81 10.41 Z',
      fill: 'url(#gicon-maximize-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.59 11.19 Q 14.30 11.90 15.00 11.19 L 18.04 8.15 Q 18.36 7.83 18.68 8.15 L 19.70 9.18 Q 20.23 9.71 20.30 8.96 L 20.74 3.95 Q 20.80 3.20 20.05 3.26 L 15.04 3.70 Q 14.29 3.77 14.82 4.30 L 15.85 5.32 Q 16.17 5.64 15.85 5.96 L 12.81 9.00 Q 12.10 9.70 12.81 10.41 Z M 13.50 10.04 Q 13.16 9.70 13.50 9.37 L 16.98 5.89 Q 17.23 5.64 16.98 5.39 L 16.21 4.62 Q 15.96 4.37 16.31 4.34 L 19.63 4.05 Q 19.98 4.02 19.95 4.37 L 19.66 7.69 Q 19.63 8.04 19.38 7.79 L 18.61 7.02 Q 18.36 6.77 18.11 7.02 L 14.63 10.50 Q 14.30 10.84 13.96 10.50 Z',
      fill: 'url(#gicon-maximize-2-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
