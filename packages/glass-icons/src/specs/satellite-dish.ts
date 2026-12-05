import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'satellite-dish',
  name: 'Satellite dish',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-satellite-dish-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-satellite-dish-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.39 9.39 Q 4.40 8.40 5.39 7.41 L 6.61 6.19 Q 7.60 5.20 8.59 6.19 L 17.81 15.41 Q 18.80 16.40 17.81 17.39 L 16.59 18.61 Q 15.60 19.60 14.61 18.61 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-satellite-dish-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.39 9.39 Q 4.40 8.40 5.39 7.41 L 6.61 6.19 Q 7.60 5.20 8.59 6.19 L 17.81 15.41 Q 18.80 16.40 17.81 17.39 L 16.59 18.61 Q 15.60 19.60 14.61 18.61 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-satellite-dish-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-satellite-dish-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-satellite-dish-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 14.13,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-satellite-dish-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.95,
      x2: 0,
      y2: 7.85,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-satellite-dish-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.90 18.80 L 13.10 18.80 A 1.30 1.30 0 0 1 14.40 20.10 L 14.40 20.10 A 1.30 1.30 0 0 1 13.10 21.40 L 6.90 21.40 A 1.30 1.30 0 0 1 5.60 20.10 L 5.60 20.10 A 1.30 1.30 0 0 1 6.90 18.80 Z M 9.90 14.80 L 10.10 14.80 A 1.10 1.10 0 0 1 11.20 15.90 L 11.20 18.90 A 1.10 1.10 0 0 1 10.10 20.00 L 9.90 20.00 A 1.10 1.10 0 0 1 8.80 18.90 L 8.80 15.90 A 1.10 1.10 0 0 1 9.90 14.80 Z M 9.93 10.73 L 14.93 5.73 A 0.95 0.95 0 0 1 16.27 7.07 L 11.27 12.07 A 0.95 0.95 0 0 1 9.93 10.73 Z M 15.86 1.19 A 6.10 6.10 0 0 1 20.81 8.26 A 0.90 0.90 0 0 1 19.03 7.95 A 4.30 4.30 0 0 0 15.55 2.97 A 0.90 0.90 0 0 1 15.86 1.19 Z M 5.94 10.04 Q 4.95 9.05 5.94 8.06 L 7.16 6.84 Q 8.15 5.85 9.14 6.84 L 18.36 16.06 Q 19.35 17.05 18.36 18.04 L 17.14 19.26 Q 16.15 20.25 15.16 19.26 Z',
          fill: 'url(#gicon-satellite-dish-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-satellite-dish-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-satellite-dish-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.90 18.80 L 13.10 18.80 A 1.30 1.30 0 0 1 14.40 20.10 L 14.40 20.10 A 1.30 1.30 0 0 1 13.10 21.40 L 6.90 21.40 A 1.30 1.30 0 0 1 5.60 20.10 L 5.60 20.10 A 1.30 1.30 0 0 1 6.90 18.80 Z M 9.90 14.80 L 10.10 14.80 A 1.10 1.10 0 0 1 11.20 15.90 L 11.20 18.90 A 1.10 1.10 0 0 1 10.10 20.00 L 9.90 20.00 A 1.10 1.10 0 0 1 8.80 18.90 L 8.80 15.90 A 1.10 1.10 0 0 1 9.90 14.80 Z M 9.93 10.73 L 14.93 5.73 A 0.95 0.95 0 0 1 16.27 7.07 L 11.27 12.07 A 0.95 0.95 0 0 1 9.93 10.73 Z M 15.86 1.19 A 6.10 6.10 0 0 1 20.81 8.26 A 0.90 0.90 0 0 1 19.03 7.95 A 4.30 4.30 0 0 0 15.55 2.97 A 0.90 0.90 0 0 1 15.86 1.19 Z M 5.94 10.04 Q 4.95 9.05 5.94 8.06 L 7.16 6.84 Q 8.15 5.85 9.14 6.84 L 18.36 16.06 Q 19.35 17.05 18.36 18.04 L 17.14 19.26 Q 16.15 20.25 15.16 19.26 Z',
              fill: 'url(#gicon-satellite-dish-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.39 9.39 Q 4.40 8.40 5.39 7.41 L 6.61 6.19 Q 7.60 5.20 8.59 6.19 L 17.81 15.41 Q 18.80 16.40 17.81 17.39 L 16.59 18.61 Q 15.60 19.60 14.61 18.61 Z',
      fill: 'url(#gicon-satellite-dish-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.39 9.39 Q 4.40 8.40 5.39 7.41 L 6.61 6.19 Q 7.60 5.20 8.59 6.19 L 17.81 15.41 Q 18.80 16.40 17.81 17.39 L 16.59 18.61 Q 15.60 19.60 14.61 18.61 Z M 14.98 17.92 Q 15.60 18.54 16.22 17.92 L 17.12 17.02 Q 17.74 16.40 17.12 15.78 L 8.22 6.88 Q 7.60 6.26 6.98 6.88 L 6.08 7.78 Q 5.46 8.40 6.08 9.02 Z',
      fill: 'url(#gicon-satellite-dish-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.15 6.40 A 1.45 1.45 0 1 1 17.05 6.40 A 1.45 1.45 0 1 1 14.15 6.40 Z',
      fill: 'url(#gicon-satellite-dish-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
