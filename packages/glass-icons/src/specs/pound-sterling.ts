import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pound-sterling',
  name: 'Pound sterling',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pound-sterling-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pound-sterling-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 15.19 7.18 L 14.69 6.33 L 14.10 5.80 L 13.34 5.46 L 12.51 5.37 L 11.68 5.52 L 10.95 5.90 L 10.40 6.47 L 10.07 7.15 L 9.95 8.02 L 9.95 15.84 L 8.47 17.85 L 18.20 17.85 A 1.35 1.35 0 0 1 18.20 20.55 L 5.80 20.55 L 4.71 18.40 L 7.25 14.96 L 7.25 7.85 L 7.44 6.36 L 8.17 4.88 L 9.32 3.71 L 10.78 2.94 L 12.42 2.64 L 14.06 2.83 L 15.58 3.50 L 16.81 4.59 L 17.52 5.82 A 1.35 1.35 0 0 1 15.19 7.18 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pound-sterling-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 15.19 7.18 L 14.69 6.33 L 14.10 5.80 L 13.34 5.46 L 12.51 5.37 L 11.68 5.52 L 10.95 5.90 L 10.40 6.47 L 10.07 7.15 L 9.95 8.02 L 9.95 15.84 L 8.47 17.85 L 18.20 17.85 A 1.35 1.35 0 0 1 18.20 20.55 L 5.80 20.55 L 4.71 18.40 L 7.25 14.96 L 7.25 7.85 L 7.44 6.36 L 8.17 4.88 L 9.32 3.71 L 10.78 2.94 L 12.42 2.64 L 14.06 2.83 L 15.58 3.50 L 16.81 4.59 L 17.52 5.82 A 1.35 1.35 0 0 1 15.19 7.18 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pound-sterling-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 13.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pound-sterling-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pound-sterling-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pound-sterling-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 13.76,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-pound-sterling-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 15.19 7.18 L 14.69 6.33 L 14.10 5.80 L 13.34 5.46 L 12.51 5.37 L 11.68 5.52 L 10.95 5.90 L 10.40 6.47 L 10.07 7.15 L 9.95 8.02 L 9.95 15.84 L 8.47 17.85 L 18.20 17.85 A 1.35 1.35 0 0 1 18.20 20.55 L 5.80 20.55 L 4.71 18.40 L 7.25 14.96 L 7.25 7.85 L 7.44 6.36 L 8.17 4.88 L 9.32 3.71 L 10.78 2.94 L 12.42 2.64 L 14.06 2.83 L 15.58 3.50 L 16.81 4.59 L 17.52 5.82 A 1.35 1.35 0 0 1 15.19 7.18 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pound-sterling-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.20 11.40 L 13.00 11.40 A 1.20 1.20 0 0 1 14.20 12.60 L 14.20 12.60 A 1.20 1.20 0 0 1 13.00 13.80 L 6.20 13.80 A 1.20 1.20 0 0 1 5.00 12.60 L 5.00 12.60 A 1.20 1.20 0 0 1 6.20 11.40 Z',
          fill: 'url(#gicon-pound-sterling-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pound-sterling-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.09 8.06 L 15.58 7.20 L 14.98 6.66 L 14.21 6.32 L 13.35 6.22 L 12.51 6.37 L 11.77 6.76 L 11.21 7.34 L 10.87 8.03 L 10.75 8.92 L 10.75 16.73 L 9.22 18.80 L 19.05 18.80 A 1.30 1.30 0 0 1 19.05 21.40 L 6.65 21.40 L 5.60 19.33 L 8.15 15.87 L 8.15 8.75 L 8.34 7.27 L 9.06 5.81 L 10.20 4.65 L 11.65 3.89 L 13.27 3.59 L 14.90 3.78 L 16.40 4.44 L 17.62 5.53 L 18.33 6.75 A 1.30 1.30 0 0 1 16.09 8.06 Z',
          fill: 'url(#gicon-pound-sterling-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pound-sterling-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pound-sterling-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.20 11.40 L 13.00 11.40 A 1.20 1.20 0 0 1 14.20 12.60 L 14.20 12.60 A 1.20 1.20 0 0 1 13.00 13.80 L 6.20 13.80 A 1.20 1.20 0 0 1 5.00 12.60 L 5.00 12.60 A 1.20 1.20 0 0 1 6.20 11.40 Z',
              fill: 'url(#gicon-pound-sterling-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 16.09 8.06 L 15.58 7.20 L 14.98 6.66 L 14.21 6.32 L 13.35 6.22 L 12.51 6.37 L 11.77 6.76 L 11.21 7.34 L 10.87 8.03 L 10.75 8.92 L 10.75 16.73 L 9.22 18.80 L 19.05 18.80 A 1.30 1.30 0 0 1 19.05 21.40 L 6.65 21.40 L 5.60 19.33 L 8.15 15.87 L 8.15 8.75 L 8.34 7.27 L 9.06 5.81 L 10.20 4.65 L 11.65 3.89 L 13.27 3.59 L 14.90 3.78 L 16.40 4.44 L 17.62 5.53 L 18.33 6.75 A 1.30 1.30 0 0 1 16.09 8.06 Z',
              fill: 'url(#gicon-pound-sterling-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 15.19 7.18 L 14.69 6.33 L 14.10 5.80 L 13.34 5.46 L 12.51 5.37 L 11.68 5.52 L 10.95 5.90 L 10.40 6.47 L 10.07 7.15 L 9.95 8.02 L 9.95 15.84 L 8.47 17.85 L 18.20 17.85 A 1.35 1.35 0 0 1 18.20 20.55 L 5.80 20.55 L 4.71 18.40 L 7.25 14.96 L 7.25 7.85 L 7.44 6.36 L 8.17 4.88 L 9.32 3.71 L 10.78 2.94 L 12.42 2.64 L 14.06 2.83 L 15.58 3.50 L 16.81 4.59 L 17.52 5.82 A 1.35 1.35 0 0 1 15.19 7.18 Z',
      fill: 'url(#gicon-pound-sterling-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pound-sterling-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 15.19 7.18 L 14.69 6.33 L 14.10 5.80 L 13.34 5.46 L 12.51 5.37 L 11.68 5.52 L 10.95 5.90 L 10.40 6.47 L 10.07 7.15 L 9.95 8.02 L 9.95 15.84 L 8.47 17.85 L 18.20 17.85 A 1.35 1.35 0 0 1 18.20 20.55 L 5.80 20.55 L 4.71 18.40 L 7.25 14.96 L 7.25 7.85 L 7.44 6.36 L 8.17 4.88 L 9.32 3.71 L 10.78 2.94 L 12.42 2.64 L 14.06 2.83 L 15.58 3.50 L 16.81 4.59 L 17.52 5.82 A 1.35 1.35 0 0 1 15.19 7.18 Z',
          fill: 'none',
          stroke: 'url(#gicon-pound-sterling-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
