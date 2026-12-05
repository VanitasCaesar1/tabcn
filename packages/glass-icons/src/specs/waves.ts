import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'waves',
  name: 'Waves',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-waves-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-waves-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.27 10.95 L 4.36 11.64 L 5.24 12.01 L 5.97 12.06 L 6.79 11.80 L 7.81 11.20 L 9.02 10.40 L 10.41 9.68 L 12.00 9.38 L 13.59 9.68 L 14.98 10.40 L 16.19 11.20 L 17.21 11.80 L 18.03 12.06 L 18.76 12.01 L 19.64 11.64 L 20.73 10.95 A 1.25 1.25 0 0 1 22.07 13.05 L 20.81 13.86 L 19.34 14.48 L 17.72 14.59 L 16.19 14.10 L 14.86 13.32 L 13.72 12.56 L 12.76 12.07 L 12.00 11.92 L 11.24 12.07 L 10.28 12.56 L 9.14 13.32 L 7.81 14.10 L 6.28 14.59 L 4.66 14.48 L 3.19 13.86 L 1.93 13.05 A 1.25 1.25 0 0 1 3.27 10.95 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-waves-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.27 10.95 L 4.36 11.64 L 5.24 12.01 L 5.97 12.06 L 6.79 11.80 L 7.81 11.20 L 9.02 10.40 L 10.41 9.68 L 12.00 9.38 L 13.59 9.68 L 14.98 10.40 L 16.19 11.20 L 17.21 11.80 L 18.03 12.06 L 18.76 12.01 L 19.64 11.64 L 20.73 10.95 A 1.25 1.25 0 0 1 22.07 13.05 L 20.81 13.86 L 19.34 14.48 L 17.72 14.59 L 16.19 14.10 L 14.86 13.32 L 13.72 12.56 L 12.76 12.07 L 12.00 11.92 L 11.24 12.07 L 10.28 12.56 L 9.14 13.32 L 7.81 14.10 L 6.28 14.59 L 4.66 14.48 L 3.19 13.86 L 1.93 13.05 A 1.25 1.25 0 0 1 3.27 10.95 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-waves-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 9.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-waves-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-waves-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-waves-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-waves-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 12.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-waves-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.27 10.95 L 4.36 11.64 L 5.24 12.01 L 5.97 12.06 L 6.79 11.80 L 7.81 11.20 L 9.02 10.40 L 10.41 9.68 L 12.00 9.38 L 13.59 9.68 L 14.98 10.40 L 16.19 11.20 L 17.21 11.80 L 18.03 12.06 L 18.76 12.01 L 19.64 11.64 L 20.73 10.95 A 1.25 1.25 0 0 1 22.07 13.05 L 20.81 13.86 L 19.34 14.48 L 17.72 14.59 L 16.19 14.10 L 14.86 13.32 L 13.72 12.56 L 12.76 12.07 L 12.00 11.92 L 11.24 12.07 L 10.28 12.56 L 9.14 13.32 L 7.81 14.10 L 6.28 14.59 L 4.66 14.48 L 3.19 13.86 L 1.93 13.05 A 1.25 1.25 0 0 1 3.27 10.95 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-waves-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.19 5.67 L 4.29 6.37 L 5.21 6.76 L 5.99 6.81 L 6.85 6.54 L 7.89 5.93 L 9.09 5.13 L 10.46 4.43 L 12.00 4.13 L 13.54 4.43 L 14.91 5.13 L 16.11 5.93 L 17.15 6.54 L 18.01 6.81 L 18.79 6.76 L 19.71 6.37 L 20.81 5.67 A 1.10 1.10 0 0 1 21.99 7.53 L 20.74 8.33 L 19.31 8.93 L 17.74 9.04 L 16.25 8.57 L 14.94 7.80 L 13.79 7.03 L 12.81 6.53 L 12.00 6.37 L 11.19 6.53 L 10.21 7.03 L 9.06 7.80 L 7.75 8.57 L 6.26 9.04 L 4.69 8.93 L 3.26 8.33 L 2.01 7.53 A 1.10 1.10 0 0 1 3.19 5.67 Z',
          fill: 'url(#gicon-waves-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-waves-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.96 12.21 L 5.07 12.92 L 6.00 13.31 L 6.80 13.36 L 7.67 13.09 L 8.72 12.47 L 9.92 11.68 L 11.28 10.98 L 12.80 10.68 L 14.32 10.98 L 15.68 11.68 L 16.88 12.47 L 17.93 13.09 L 18.80 13.36 L 19.60 13.31 L 20.53 12.92 L 21.64 12.21 A 1.05 1.05 0 0 1 22.76 13.99 L 21.52 14.78 L 20.10 15.38 L 18.55 15.48 L 17.07 15.02 L 15.77 14.25 L 14.62 13.49 L 13.63 12.98 L 12.80 12.82 L 11.97 12.98 L 10.98 13.49 L 9.83 14.25 L 8.53 15.02 L 7.05 15.48 L 5.50 15.38 L 4.08 14.78 L 2.84 13.99 A 1.05 1.05 0 0 1 3.96 12.21 Z',
          fill: 'url(#gicon-waves-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-waves-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.19 16.47 L 4.29 17.17 L 5.21 17.56 L 5.99 17.61 L 6.85 17.34 L 7.89 16.73 L 9.09 15.93 L 10.46 15.23 L 12.00 14.93 L 13.54 15.23 L 14.91 15.93 L 16.11 16.73 L 17.15 17.34 L 18.01 17.61 L 18.79 17.56 L 19.71 17.17 L 20.81 16.47 A 1.10 1.10 0 0 1 21.99 18.33 L 20.74 19.13 L 19.31 19.73 L 17.74 19.84 L 16.25 19.37 L 14.94 18.60 L 13.79 17.83 L 12.81 17.33 L 12.00 17.17 L 11.19 17.33 L 10.21 17.83 L 9.06 18.60 L 7.75 19.37 L 6.26 19.84 L 4.69 19.73 L 3.26 19.13 L 2.01 18.33 A 1.10 1.10 0 0 1 3.19 16.47 Z',
          fill: 'url(#gicon-waves-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-waves-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-waves-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.19 5.67 L 4.29 6.37 L 5.21 6.76 L 5.99 6.81 L 6.85 6.54 L 7.89 5.93 L 9.09 5.13 L 10.46 4.43 L 12.00 4.13 L 13.54 4.43 L 14.91 5.13 L 16.11 5.93 L 17.15 6.54 L 18.01 6.81 L 18.79 6.76 L 19.71 6.37 L 20.81 5.67 A 1.10 1.10 0 0 1 21.99 7.53 L 20.74 8.33 L 19.31 8.93 L 17.74 9.04 L 16.25 8.57 L 14.94 7.80 L 13.79 7.03 L 12.81 6.53 L 12.00 6.37 L 11.19 6.53 L 10.21 7.03 L 9.06 7.80 L 7.75 8.57 L 6.26 9.04 L 4.69 8.93 L 3.26 8.33 L 2.01 7.53 A 1.10 1.10 0 0 1 3.19 5.67 Z',
              fill: 'url(#gicon-waves-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.96 12.21 L 5.07 12.92 L 6.00 13.31 L 6.80 13.36 L 7.67 13.09 L 8.72 12.47 L 9.92 11.68 L 11.28 10.98 L 12.80 10.68 L 14.32 10.98 L 15.68 11.68 L 16.88 12.47 L 17.93 13.09 L 18.80 13.36 L 19.60 13.31 L 20.53 12.92 L 21.64 12.21 A 1.05 1.05 0 0 1 22.76 13.99 L 21.52 14.78 L 20.10 15.38 L 18.55 15.48 L 17.07 15.02 L 15.77 14.25 L 14.62 13.49 L 13.63 12.98 L 12.80 12.82 L 11.97 12.98 L 10.98 13.49 L 9.83 14.25 L 8.53 15.02 L 7.05 15.48 L 5.50 15.38 L 4.08 14.78 L 2.84 13.99 A 1.05 1.05 0 0 1 3.96 12.21 Z',
              fill: 'url(#gicon-waves-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.19 16.47 L 4.29 17.17 L 5.21 17.56 L 5.99 17.61 L 6.85 17.34 L 7.89 16.73 L 9.09 15.93 L 10.46 15.23 L 12.00 14.93 L 13.54 15.23 L 14.91 15.93 L 16.11 16.73 L 17.15 17.34 L 18.01 17.61 L 18.79 17.56 L 19.71 17.17 L 20.81 16.47 A 1.10 1.10 0 0 1 21.99 18.33 L 20.74 19.13 L 19.31 19.73 L 17.74 19.84 L 16.25 19.37 L 14.94 18.60 L 13.79 17.83 L 12.81 17.33 L 12.00 17.17 L 11.19 17.33 L 10.21 17.83 L 9.06 18.60 L 7.75 19.37 L 6.26 19.84 L 4.69 19.73 L 3.26 19.13 L 2.01 18.33 A 1.10 1.10 0 0 1 3.19 16.47 Z',
              fill: 'url(#gicon-waves-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.27 10.95 L 4.36 11.64 L 5.24 12.01 L 5.97 12.06 L 6.79 11.80 L 7.81 11.20 L 9.02 10.40 L 10.41 9.68 L 12.00 9.38 L 13.59 9.68 L 14.98 10.40 L 16.19 11.20 L 17.21 11.80 L 18.03 12.06 L 18.76 12.01 L 19.64 11.64 L 20.73 10.95 A 1.25 1.25 0 0 1 22.07 13.05 L 20.81 13.86 L 19.34 14.48 L 17.72 14.59 L 16.19 14.10 L 14.86 13.32 L 13.72 12.56 L 12.76 12.07 L 12.00 11.92 L 11.24 12.07 L 10.28 12.56 L 9.14 13.32 L 7.81 14.10 L 6.28 14.59 L 4.66 14.48 L 3.19 13.86 L 1.93 13.05 A 1.25 1.25 0 0 1 3.27 10.95 Z',
      fill: 'url(#gicon-waves-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-waves-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 3.27 10.95 L 4.36 11.64 L 5.24 12.01 L 5.97 12.06 L 6.79 11.80 L 7.81 11.20 L 9.02 10.40 L 10.41 9.68 L 12.00 9.38 L 13.59 9.68 L 14.98 10.40 L 16.19 11.20 L 17.21 11.80 L 18.03 12.06 L 18.76 12.01 L 19.64 11.64 L 20.73 10.95 A 1.25 1.25 0 0 1 22.07 13.05 L 20.81 13.86 L 19.34 14.48 L 17.72 14.59 L 16.19 14.10 L 14.86 13.32 L 13.72 12.56 L 12.76 12.07 L 12.00 11.92 L 11.24 12.07 L 10.28 12.56 L 9.14 13.32 L 7.81 14.10 L 6.28 14.59 L 4.66 14.48 L 3.19 13.86 L 1.93 13.05 A 1.25 1.25 0 0 1 3.27 10.95 Z',
          fill: 'none',
          stroke: 'url(#gicon-waves-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
