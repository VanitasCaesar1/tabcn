import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cloud-rain-wind',
  name: 'Cloud rain wind',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cloud-rain-wind-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cloud-rain-wind-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.60 15.80 Q 6.20 15.80 5.12 15.53 L 4.88 15.47 Q 3.80 15.20 3.35 14.03 L 3.25 13.77 Q 2.80 12.60 3.43 11.52 L 3.57 11.28 Q 4.20 10.20 5.19 9.93 L 5.44 9.86 Q 6.40 9.60 6.70 8.65 L 7.06 7.51 Q 7.60 5.80 9.22 5.17 L 9.58 5.03 Q 11.20 4.40 12.91 5.03 L 13.31 5.18 Q 15.00 5.80 15.63 7.15 L 15.93 7.80 Q 16.40 8.80 17.48 9.00 L 18.16 9.13 Q 19.60 9.40 20.32 10.66 L 20.48 10.94 Q 21.20 12.20 20.75 13.46 L 20.65 13.74 Q 20.20 15.00 19.12 15.36 L 18.88 15.44 Q 17.80 15.80 16.40 15.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cloud-rain-wind-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.60 15.80 Q 6.20 15.80 5.12 15.53 L 4.88 15.47 Q 3.80 15.20 3.35 14.03 L 3.25 13.77 Q 2.80 12.60 3.43 11.52 L 3.57 11.28 Q 4.20 10.20 5.19 9.93 L 5.44 9.86 Q 6.40 9.60 6.70 8.65 L 7.06 7.51 Q 7.60 5.80 9.22 5.17 L 9.58 5.03 Q 11.20 4.40 12.91 5.03 L 13.31 5.18 Q 15.00 5.80 15.63 7.15 L 15.93 7.80 Q 16.40 8.80 17.48 9.00 L 18.16 9.13 Q 19.60 9.40 20.32 10.66 L 20.48 10.94 Q 21.20 12.20 20.75 13.46 L 20.65 13.74 Q 20.20 15.00 19.12 15.36 L 18.88 15.44 Q 17.80 15.80 16.40 15.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cloud-rain-wind-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 16.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cloud-rain-wind-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.8,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cloud-rain-wind-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cloud-rain-wind-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 11.47,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cloud-rain-wind-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.15 16.45 Q 6.75 16.45 5.67 16.18 L 5.43 16.12 Q 4.35 15.85 3.90 14.68 L 3.80 14.42 Q 3.35 13.25 3.98 12.17 L 4.12 11.93 Q 4.75 10.85 5.74 10.58 L 5.99 10.51 Q 6.95 10.25 7.25 9.30 L 7.61 8.16 Q 8.15 6.45 9.77 5.82 L 10.13 5.68 Q 11.75 5.05 13.46 5.68 L 13.86 5.83 Q 15.55 6.45 16.18 7.80 L 16.48 8.45 Q 16.95 9.45 18.03 9.65 L 18.71 9.78 Q 20.15 10.05 20.87 11.31 L 21.03 11.59 Q 21.75 12.85 21.30 14.11 L 21.20 14.39 Q 20.75 15.65 19.67 16.01 L 19.43 16.09 Q 18.35 16.45 16.95 16.45 Z',
          fill: 'url(#gicon-cloud-rain-wind-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cloud-rain-wind-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.10 16.91 L 7.70 20.91 A 0.95 0.95 0 0 1 5.90 20.29 L 7.30 16.29 A 0.95 0.95 0 0 1 9.10 16.91 Z M 13.10 16.91 L 11.70 20.91 A 0.95 0.95 0 0 1 9.90 20.29 L 11.30 16.29 A 0.95 0.95 0 0 1 13.10 16.91 Z M 17.10 16.91 L 15.70 20.91 A 0.95 0.95 0 0 1 13.90 20.29 L 15.30 16.29 A 0.95 0.95 0 0 1 17.10 16.91 Z',
          fill: 'url(#gicon-cloud-rain-wind-glass-b1)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cloud-rain-wind-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cloud-rain-wind-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.15 16.45 Q 6.75 16.45 5.67 16.18 L 5.43 16.12 Q 4.35 15.85 3.90 14.68 L 3.80 14.42 Q 3.35 13.25 3.98 12.17 L 4.12 11.93 Q 4.75 10.85 5.74 10.58 L 5.99 10.51 Q 6.95 10.25 7.25 9.30 L 7.61 8.16 Q 8.15 6.45 9.77 5.82 L 10.13 5.68 Q 11.75 5.05 13.46 5.68 L 13.86 5.83 Q 15.55 6.45 16.18 7.80 L 16.48 8.45 Q 16.95 9.45 18.03 9.65 L 18.71 9.78 Q 20.15 10.05 20.87 11.31 L 21.03 11.59 Q 21.75 12.85 21.30 14.11 L 21.20 14.39 Q 20.75 15.65 19.67 16.01 L 19.43 16.09 Q 18.35 16.45 16.95 16.45 Z',
              fill: 'url(#gicon-cloud-rain-wind-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 9.10 16.91 L 7.70 20.91 A 0.95 0.95 0 0 1 5.90 20.29 L 7.30 16.29 A 0.95 0.95 0 0 1 9.10 16.91 Z M 13.10 16.91 L 11.70 20.91 A 0.95 0.95 0 0 1 9.90 20.29 L 11.30 16.29 A 0.95 0.95 0 0 1 13.10 16.91 Z M 17.10 16.91 L 15.70 20.91 A 0.95 0.95 0 0 1 13.90 20.29 L 15.30 16.29 A 0.95 0.95 0 0 1 17.10 16.91 Z',
              fill: 'url(#gicon-cloud-rain-wind-glass-b1)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.60 15.80 Q 6.20 15.80 5.12 15.53 L 4.88 15.47 Q 3.80 15.20 3.35 14.03 L 3.25 13.77 Q 2.80 12.60 3.43 11.52 L 3.57 11.28 Q 4.20 10.20 5.19 9.93 L 5.44 9.86 Q 6.40 9.60 6.70 8.65 L 7.06 7.51 Q 7.60 5.80 9.22 5.17 L 9.58 5.03 Q 11.20 4.40 12.91 5.03 L 13.31 5.18 Q 15.00 5.80 15.63 7.15 L 15.93 7.80 Q 16.40 8.80 17.48 9.00 L 18.16 9.13 Q 19.60 9.40 20.32 10.66 L 20.48 10.94 Q 21.20 12.20 20.75 13.46 L 20.65 13.74 Q 20.20 15.00 19.12 15.36 L 18.88 15.44 Q 17.80 15.80 16.40 15.80 Z',
      fill: 'url(#gicon-cloud-rain-wind-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 15.80 Q 6.20 15.80 5.12 15.53 L 4.88 15.47 Q 3.80 15.20 3.35 14.03 L 3.25 13.77 Q 2.80 12.60 3.43 11.52 L 3.57 11.28 Q 4.20 10.20 5.19 9.93 L 5.44 9.86 Q 6.40 9.60 6.70 8.65 L 7.06 7.51 Q 7.60 5.80 9.22 5.17 L 9.58 5.03 Q 11.20 4.40 12.91 5.03 L 13.31 5.18 Q 15.00 5.80 15.63 7.15 L 15.93 7.80 Q 16.40 8.80 17.48 9.00 L 18.16 9.13 Q 19.60 9.40 20.32 10.66 L 20.48 10.94 Q 21.20 12.20 20.75 13.46 L 20.65 13.74 Q 20.20 15.00 19.12 15.36 L 18.88 15.44 Q 17.80 15.80 16.40 15.80 Z M 16.80 15.05 Q 17.68 15.05 18.51 14.77 L 18.74 14.69 Q 19.62 14.40 19.96 13.44 L 20.04 13.23 Q 20.38 12.27 19.81 11.28 L 19.60 10.92 Q 19.12 10.07 18.16 9.89 L 16.45 9.57 Q 15.88 9.47 15.64 8.95 L 14.99 7.55 Q 14.45 6.40 13.25 5.96 L 12.67 5.74 Q 11.21 5.20 9.86 5.73 L 9.40 5.91 Q 8.21 6.37 7.82 7.58 L 7.14 9.76 Q 6.99 10.22 6.53 10.34 L 5.54 10.61 Q 4.69 10.84 4.25 11.60 L 4.11 11.85 Q 3.63 12.67 3.96 13.52 L 4.05 13.75 Q 4.36 14.57 5.21 14.78 L 5.44 14.84 Q 6.29 15.05 7.17 15.05 Z',
      fill: 'url(#gicon-cloud-rain-wind-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
