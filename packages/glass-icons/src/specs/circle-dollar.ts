import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'circle-dollar',
  name: 'Circle dollar',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-circle-dollar-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-circle-dollar-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-circle-dollar-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-dollar-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.35,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-dollar-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-dollar-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 13.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-dollar-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.5,
      x2: 0,
      y2: 17.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-circle-dollar-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
          fill: 'url(#gicon-circle-dollar-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-circle-dollar-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-circle-dollar-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
              fill: 'url(#gicon-circle-dollar-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
      fill: 'url(#gicon-circle-dollar-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z M 4.65 12.00 A 7.35 7.35 0 1 0 19.35 12.00 A 7.35 7.35 0 1 0 4.65 12.00 Z',
      fill: 'url(#gicon-circle-dollar-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.47 9.66 L 13.18 9.40 L 12.86 9.23 L 12.45 9.11 L 12.00 9.07 L 11.55 9.11 L 11.14 9.23 L 10.82 9.40 L 10.61 9.59 L 10.51 9.76 L 10.48 9.90 L 10.51 10.04 L 10.61 10.21 L 10.82 10.40 L 11.23 10.61 L 12.40 11.30 L 13.31 11.97 L 13.81 12.19 L 14.36 12.60 L 14.76 13.13 L 14.97 13.77 L 14.93 14.45 L 14.65 15.06 L 14.19 15.55 L 13.61 15.92 L 12.95 16.16 L 12.24 16.27 L 11.52 16.24 L 10.83 16.09 L 10.19 15.81 L 9.72 15.46 A 0.72 0.72 0 0 1 10.59 14.31 L 10.92 14.56 L 11.27 14.72 L 11.70 14.81 L 12.15 14.82 L 12.59 14.76 L 12.97 14.62 L 13.26 14.44 L 13.43 14.25 L 13.51 14.09 L 13.51 13.96 L 13.47 13.81 L 13.33 13.63 L 13.08 13.44 L 12.59 13.22 L 11.60 12.50 L 10.52 11.87 L 9.99 11.59 L 9.49 11.14 L 9.14 10.56 L 9.02 9.90 L 9.14 9.24 L 9.49 8.66 L 9.99 8.21 L 10.61 7.89 L 11.29 7.69 L 12.00 7.63 L 12.71 7.69 L 13.39 7.89 L 14.01 8.21 L 14.43 8.59 A 0.72 0.72 0 0 1 13.47 9.66 Z M 11.32 7.20 L 11.32 16.80 A 0.68 0.68 0 0 0 12.68 16.80 L 12.68 7.20 A 0.68 0.68 0 0 0 11.32 7.20 Z',
      fill: 'url(#gicon-circle-dollar-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
