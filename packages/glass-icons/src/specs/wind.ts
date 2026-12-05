import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wind',
  name: 'Wind',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wind-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wind-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.60 10.85 L 18.20 10.85 L 18.69 10.76 L 19.03 10.57 L 19.28 10.27 L 19.42 9.90 L 19.42 9.50 L 19.28 9.13 L 19.03 8.83 L 18.69 8.64 L 18.30 8.57 L 17.91 8.64 L 17.57 8.83 L 17.32 9.13 L 17.12 9.69 A 1.15 1.15 0 0 1 14.95 8.91 L 15.30 7.97 L 16.07 7.04 L 17.11 6.44 L 18.30 6.23 L 19.49 6.44 L 20.53 7.04 L 21.30 7.97 L 21.72 9.10 L 21.72 10.30 L 21.30 11.43 L 20.53 12.36 L 19.49 12.96 L 18.40 13.15 L 2.60 13.15 A 1.15 1.15 0 0 1 2.60 10.85 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wind-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.60 10.85 L 18.20 10.85 L 18.69 10.76 L 19.03 10.57 L 19.28 10.27 L 19.42 9.90 L 19.42 9.50 L 19.28 9.13 L 19.03 8.83 L 18.69 8.64 L 18.30 8.57 L 17.91 8.64 L 17.57 8.83 L 17.32 9.13 L 17.12 9.69 A 1.15 1.15 0 0 1 14.95 8.91 L 15.30 7.97 L 16.07 7.04 L 17.11 6.44 L 18.30 6.23 L 19.49 6.44 L 20.53 7.04 L 21.30 7.97 L 21.72 9.10 L 21.72 10.30 L 21.30 11.43 L 20.53 12.36 L 19.49 12.96 L 18.40 13.15 L 2.60 13.15 A 1.15 1.15 0 0 1 2.60 10.85 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wind-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 10.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wind-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wind-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wind-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wind-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 10.84,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-wind-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.60 10.85 L 18.20 10.85 L 18.69 10.76 L 19.03 10.57 L 19.28 10.27 L 19.42 9.90 L 19.42 9.50 L 19.28 9.13 L 19.03 8.83 L 18.69 8.64 L 18.30 8.57 L 17.91 8.64 L 17.57 8.83 L 17.32 9.13 L 17.12 9.69 A 1.15 1.15 0 0 1 14.95 8.91 L 15.30 7.97 L 16.07 7.04 L 17.11 6.44 L 18.30 6.23 L 19.49 6.44 L 20.53 7.04 L 21.30 7.97 L 21.72 9.10 L 21.72 10.30 L 21.30 11.43 L 20.53 12.36 L 19.49 12.96 L 18.40 13.15 L 2.60 13.15 A 1.15 1.15 0 0 1 2.60 10.85 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wind-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 7.15 L 14.91 7.15 L 15.39 7.07 L 15.73 6.87 L 15.98 6.57 L 16.12 6.20 L 16.12 5.80 L 15.98 5.43 L 15.73 5.13 L 15.39 4.93 L 15.00 4.87 L 14.61 4.93 L 14.27 5.13 L 14.02 5.43 L 13.82 5.98 A 1.05 1.05 0 0 1 11.85 5.26 L 12.17 4.37 L 12.90 3.50 L 13.88 2.93 L 15.00 2.73 L 16.12 2.93 L 17.10 3.50 L 17.83 4.37 L 18.22 5.43 L 18.22 6.57 L 17.83 7.63 L 17.10 8.50 L 16.12 9.07 L 15.09 9.25 L 2.60 9.25 A 1.05 1.05 0 0 1 2.60 7.15 Z',
          fill: 'url(#gicon-wind-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wind-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 12.25 L 19.79 12.25 L 20.85 12.44 L 21.86 13.02 L 22.62 13.92 L 23.02 15.02 L 23.02 16.18 L 22.62 17.28 L 21.86 18.18 L 20.85 18.76 L 19.70 18.97 L 18.55 18.76 L 17.54 18.18 L 16.78 17.28 L 16.45 16.36 A 1.05 1.05 0 0 1 18.42 15.64 L 18.63 16.22 L 18.91 16.55 L 19.28 16.76 L 19.70 16.83 L 20.12 16.76 L 20.49 16.55 L 20.77 16.22 L 20.92 15.81 L 20.92 15.39 L 20.77 14.98 L 20.49 14.65 L 20.12 14.44 L 19.61 14.35 L 3.40 14.35 A 1.05 1.05 0 0 1 3.40 12.25 Z',
          fill: 'url(#gicon-wind-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wind-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 15.55 L 13.79 15.55 L 14.78 15.72 L 15.74 16.27 L 16.44 17.12 L 16.82 18.15 L 16.82 19.25 L 16.44 20.28 L 15.74 21.13 L 14.78 21.68 L 13.70 21.87 L 12.62 21.68 L 11.66 21.13 L 10.96 20.28 L 10.65 19.42 A 1.05 1.05 0 0 1 12.62 18.71 L 12.80 19.22 L 13.04 19.49 L 13.35 19.67 L 13.70 19.73 L 14.05 19.67 L 14.36 19.49 L 14.60 19.22 L 14.72 18.88 L 14.72 18.52 L 14.60 18.18 L 14.36 17.91 L 14.05 17.73 L 13.61 17.65 L 2.60 17.65 A 1.05 1.05 0 0 1 2.60 15.55 Z',
          fill: 'url(#gicon-wind-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wind-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wind-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.60 7.15 L 14.91 7.15 L 15.39 7.07 L 15.73 6.87 L 15.98 6.57 L 16.12 6.20 L 16.12 5.80 L 15.98 5.43 L 15.73 5.13 L 15.39 4.93 L 15.00 4.87 L 14.61 4.93 L 14.27 5.13 L 14.02 5.43 L 13.82 5.98 A 1.05 1.05 0 0 1 11.85 5.26 L 12.17 4.37 L 12.90 3.50 L 13.88 2.93 L 15.00 2.73 L 16.12 2.93 L 17.10 3.50 L 17.83 4.37 L 18.22 5.43 L 18.22 6.57 L 17.83 7.63 L 17.10 8.50 L 16.12 9.07 L 15.09 9.25 L 2.60 9.25 A 1.05 1.05 0 0 1 2.60 7.15 Z',
              fill: 'url(#gicon-wind-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.40 12.25 L 19.79 12.25 L 20.85 12.44 L 21.86 13.02 L 22.62 13.92 L 23.02 15.02 L 23.02 16.18 L 22.62 17.28 L 21.86 18.18 L 20.85 18.76 L 19.70 18.97 L 18.55 18.76 L 17.54 18.18 L 16.78 17.28 L 16.45 16.36 A 1.05 1.05 0 0 1 18.42 15.64 L 18.63 16.22 L 18.91 16.55 L 19.28 16.76 L 19.70 16.83 L 20.12 16.76 L 20.49 16.55 L 20.77 16.22 L 20.92 15.81 L 20.92 15.39 L 20.77 14.98 L 20.49 14.65 L 20.12 14.44 L 19.61 14.35 L 3.40 14.35 A 1.05 1.05 0 0 1 3.40 12.25 Z',
              fill: 'url(#gicon-wind-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 2.60 15.55 L 13.79 15.55 L 14.78 15.72 L 15.74 16.27 L 16.44 17.12 L 16.82 18.15 L 16.82 19.25 L 16.44 20.28 L 15.74 21.13 L 14.78 21.68 L 13.70 21.87 L 12.62 21.68 L 11.66 21.13 L 10.96 20.28 L 10.65 19.42 A 1.05 1.05 0 0 1 12.62 18.71 L 12.80 19.22 L 13.04 19.49 L 13.35 19.67 L 13.70 19.73 L 14.05 19.67 L 14.36 19.49 L 14.60 19.22 L 14.72 18.88 L 14.72 18.52 L 14.60 18.18 L 14.36 17.91 L 14.05 17.73 L 13.61 17.65 L 2.60 17.65 A 1.05 1.05 0 0 1 2.60 15.55 Z',
              fill: 'url(#gicon-wind-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.60 10.85 L 18.20 10.85 L 18.69 10.76 L 19.03 10.57 L 19.28 10.27 L 19.42 9.90 L 19.42 9.50 L 19.28 9.13 L 19.03 8.83 L 18.69 8.64 L 18.30 8.57 L 17.91 8.64 L 17.57 8.83 L 17.32 9.13 L 17.12 9.69 A 1.15 1.15 0 0 1 14.95 8.91 L 15.30 7.97 L 16.07 7.04 L 17.11 6.44 L 18.30 6.23 L 19.49 6.44 L 20.53 7.04 L 21.30 7.97 L 21.72 9.10 L 21.72 10.30 L 21.30 11.43 L 20.53 12.36 L 19.49 12.96 L 18.40 13.15 L 2.60 13.15 A 1.15 1.15 0 0 1 2.60 10.85 Z',
      fill: 'url(#gicon-wind-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wind-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 10.85 L 18.20 10.85 L 18.69 10.76 L 19.03 10.57 L 19.28 10.27 L 19.42 9.90 L 19.42 9.50 L 19.28 9.13 L 19.03 8.83 L 18.69 8.64 L 18.30 8.57 L 17.91 8.64 L 17.57 8.83 L 17.32 9.13 L 17.12 9.69 A 1.15 1.15 0 0 1 14.95 8.91 L 15.30 7.97 L 16.07 7.04 L 17.11 6.44 L 18.30 6.23 L 19.49 6.44 L 20.53 7.04 L 21.30 7.97 L 21.72 9.10 L 21.72 10.30 L 21.30 11.43 L 20.53 12.36 L 19.49 12.96 L 18.40 13.15 L 2.60 13.15 A 1.15 1.15 0 0 1 2.60 10.85 Z',
          fill: 'none',
          stroke: 'url(#gicon-wind-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
