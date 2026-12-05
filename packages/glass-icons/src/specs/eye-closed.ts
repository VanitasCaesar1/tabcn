import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'eye-closed',
  name: 'Eye closed',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-eye-closed-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-eye-closed-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.43 8.07 L 4.59 8.92 L 5.73 9.72 L 6.85 10.45 L 7.94 11.07 L 9.00 11.56 L 10.03 11.91 L 11.02 12.13 L 12.00 12.20 L 12.98 12.13 L 13.97 11.91 L 15.00 11.56 L 16.06 11.07 L 17.15 10.45 L 18.27 9.72 L 19.41 8.92 L 20.57 8.07 A 1.40 1.40 0 0 1 22.23 10.33 L 21.04 11.20 L 19.83 12.04 L 18.60 12.84 L 17.34 13.56 L 16.05 14.16 L 14.73 14.62 L 13.37 14.90 L 12.00 15.00 L 10.63 14.90 L 9.27 14.62 L 7.95 14.16 L 6.66 13.56 L 5.40 12.84 L 4.17 12.04 L 2.96 11.20 L 1.77 10.33 A 1.40 1.40 0 0 1 3.43 8.07 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-eye-closed-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.43 8.07 L 4.59 8.92 L 5.73 9.72 L 6.85 10.45 L 7.94 11.07 L 9.00 11.56 L 10.03 11.91 L 11.02 12.13 L 12.00 12.20 L 12.98 12.13 L 13.97 11.91 L 15.00 11.56 L 16.06 11.07 L 17.15 10.45 L 18.27 9.72 L 19.41 8.92 L 20.57 8.07 A 1.40 1.40 0 0 1 22.23 10.33 L 21.04 11.20 L 19.83 12.04 L 18.60 12.84 L 17.34 13.56 L 16.05 14.16 L 14.73 14.62 L 13.37 14.90 L 12.00 15.00 L 10.63 14.90 L 9.27 14.62 L 7.95 14.16 L 6.66 13.56 L 5.40 12.84 L 4.17 12.04 L 2.96 11.20 L 1.77 10.33 A 1.40 1.40 0 0 1 3.43 8.07 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eye-closed-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 17.55,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eye-closed-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eye-closed-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 12.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-eye-closed-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.43 8.07 L 4.59 8.92 L 5.73 9.72 L 6.85 10.45 L 7.94 11.07 L 9.00 11.56 L 10.03 11.91 L 11.02 12.13 L 12.00 12.20 L 12.98 12.13 L 13.97 11.91 L 15.00 11.56 L 16.06 11.07 L 17.15 10.45 L 18.27 9.72 L 19.41 8.92 L 20.57 8.07 A 1.40 1.40 0 0 1 22.23 10.33 L 21.04 11.20 L 19.83 12.04 L 18.60 12.84 L 17.34 13.56 L 16.05 14.16 L 14.73 14.62 L 13.37 14.90 L 12.00 15.00 L 10.63 14.90 L 9.27 14.62 L 7.95 14.16 L 6.66 13.56 L 5.40 12.84 L 4.17 12.04 L 2.96 11.20 L 1.77 10.33 A 1.40 1.40 0 0 1 3.43 8.07 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-eye-closed-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.90 8.76 L 5.06 9.61 L 6.21 10.41 L 7.33 11.14 L 8.42 11.76 L 9.48 12.26 L 10.51 12.61 L 11.52 12.83 L 12.50 12.90 L 13.48 12.83 L 14.49 12.61 L 15.52 12.26 L 16.58 11.76 L 17.67 11.14 L 18.79 10.41 L 19.94 9.61 L 21.10 8.76 A 1.35 1.35 0 0 1 22.70 10.94 L 21.51 11.81 L 20.31 12.65 L 19.08 13.45 L 17.82 14.16 L 16.53 14.76 L 15.21 15.22 L 13.87 15.51 L 12.50 15.60 L 11.13 15.51 L 9.79 15.22 L 8.47 14.76 L 7.18 14.16 L 5.92 13.45 L 4.69 12.65 L 3.49 11.81 L 2.30 10.94 A 1.35 1.35 0 0 1 3.90 8.76 Z M 5.26 11.80 L 3.86 14.80 A 0.95 0.95 0 0 1 2.14 14.00 L 3.54 11.00 A 0.95 0.95 0 0 1 5.26 11.80 Z M 9.93 13.21 L 9.13 16.81 A 0.95 0.95 0 0 1 7.27 16.39 L 8.07 12.79 A 0.95 0.95 0 0 1 9.93 13.21 Z M 15.93 12.79 L 16.73 16.39 A 0.95 0.95 0 0 1 14.87 16.81 L 14.07 13.21 A 0.95 0.95 0 0 1 15.93 12.79 Z M 20.46 11.00 L 21.86 14.00 A 0.95 0.95 0 0 1 20.14 14.80 L 18.74 11.80 A 0.95 0.95 0 0 1 20.46 11.00 Z',
          fill: 'url(#gicon-eye-closed-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-eye-closed-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-eye-closed-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.90 8.76 L 5.06 9.61 L 6.21 10.41 L 7.33 11.14 L 8.42 11.76 L 9.48 12.26 L 10.51 12.61 L 11.52 12.83 L 12.50 12.90 L 13.48 12.83 L 14.49 12.61 L 15.52 12.26 L 16.58 11.76 L 17.67 11.14 L 18.79 10.41 L 19.94 9.61 L 21.10 8.76 A 1.35 1.35 0 0 1 22.70 10.94 L 21.51 11.81 L 20.31 12.65 L 19.08 13.45 L 17.82 14.16 L 16.53 14.76 L 15.21 15.22 L 13.87 15.51 L 12.50 15.60 L 11.13 15.51 L 9.79 15.22 L 8.47 14.76 L 7.18 14.16 L 5.92 13.45 L 4.69 12.65 L 3.49 11.81 L 2.30 10.94 A 1.35 1.35 0 0 1 3.90 8.76 Z M 5.26 11.80 L 3.86 14.80 A 0.95 0.95 0 0 1 2.14 14.00 L 3.54 11.00 A 0.95 0.95 0 0 1 5.26 11.80 Z M 9.93 13.21 L 9.13 16.81 A 0.95 0.95 0 0 1 7.27 16.39 L 8.07 12.79 A 0.95 0.95 0 0 1 9.93 13.21 Z M 15.93 12.79 L 16.73 16.39 A 0.95 0.95 0 0 1 14.87 16.81 L 14.07 13.21 A 0.95 0.95 0 0 1 15.93 12.79 Z M 20.46 11.00 L 21.86 14.00 A 0.95 0.95 0 0 1 20.14 14.80 L 18.74 11.80 A 0.95 0.95 0 0 1 20.46 11.00 Z',
              fill: 'url(#gicon-eye-closed-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.43 8.07 L 4.59 8.92 L 5.73 9.72 L 6.85 10.45 L 7.94 11.07 L 9.00 11.56 L 10.03 11.91 L 11.02 12.13 L 12.00 12.20 L 12.98 12.13 L 13.97 11.91 L 15.00 11.56 L 16.06 11.07 L 17.15 10.45 L 18.27 9.72 L 19.41 8.92 L 20.57 8.07 A 1.40 1.40 0 0 1 22.23 10.33 L 21.04 11.20 L 19.83 12.04 L 18.60 12.84 L 17.34 13.56 L 16.05 14.16 L 14.73 14.62 L 13.37 14.90 L 12.00 15.00 L 10.63 14.90 L 9.27 14.62 L 7.95 14.16 L 6.66 13.56 L 5.40 12.84 L 4.17 12.04 L 2.96 11.20 L 1.77 10.33 A 1.40 1.40 0 0 1 3.43 8.07 Z',
      fill: 'url(#gicon-eye-closed-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-eye-closed-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 3.43 8.07 L 4.59 8.92 L 5.73 9.72 L 6.85 10.45 L 7.94 11.07 L 9.00 11.56 L 10.03 11.91 L 11.02 12.13 L 12.00 12.20 L 12.98 12.13 L 13.97 11.91 L 15.00 11.56 L 16.06 11.07 L 17.15 10.45 L 18.27 9.72 L 19.41 8.92 L 20.57 8.07 A 1.40 1.40 0 0 1 22.23 10.33 L 21.04 11.20 L 19.83 12.04 L 18.60 12.84 L 17.34 13.56 L 16.05 14.16 L 14.73 14.62 L 13.37 14.90 L 12.00 15.00 L 10.63 14.90 L 9.27 14.62 L 7.95 14.16 L 6.66 13.56 L 5.40 12.84 L 4.17 12.04 L 2.96 11.20 L 1.77 10.33 A 1.40 1.40 0 0 1 3.43 8.07 Z',
          fill: 'none',
          stroke: 'url(#gicon-eye-closed-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
