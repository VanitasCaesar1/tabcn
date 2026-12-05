import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gem',
  name: 'Gem',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gem-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gem-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.39 5.34 Q 6.20 4.20 7.60 4.20 L 16.40 4.20 Q 17.80 4.20 18.61 5.34 L 20.79 8.46 Q 21.60 9.60 20.68 10.65 L 13.05 19.39 Q 12.00 20.60 10.95 19.39 L 3.32 10.65 Q 2.40 9.60 3.21 8.46 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gem-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.39 5.34 Q 6.20 4.20 7.60 4.20 L 16.40 4.20 Q 17.80 4.20 18.61 5.34 L 20.79 8.46 Q 21.60 9.60 20.68 10.65 L 13.05 19.39 Q 12.00 20.60 10.95 19.39 L 3.32 10.65 Q 2.40 9.60 3.21 8.46 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gem-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.05,
      x2: 0,
      y2: 21.45,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gem-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gem-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14.37,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gem-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gem-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.19 6.19 Q 7.00 5.05 8.40 5.05 L 17.20 5.05 Q 18.60 5.05 19.41 6.19 L 21.59 9.31 Q 22.40 10.45 21.48 11.50 L 13.85 20.24 Q 12.80 21.45 11.75 20.24 L 4.12 11.50 Q 3.20 10.45 4.01 9.31 Z',
          fill: 'url(#gicon-gem-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gem-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gem-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.19 6.19 Q 7.00 5.05 8.40 5.05 L 17.20 5.05 Q 18.60 5.05 19.41 6.19 L 21.59 9.31 Q 22.40 10.45 21.48 11.50 L 13.85 20.24 Q 12.80 21.45 11.75 20.24 L 4.12 11.50 Q 3.20 10.45 4.01 9.31 Z',
              fill: 'url(#gicon-gem-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.39 5.34 Q 6.20 4.20 7.60 4.20 L 16.40 4.20 Q 17.80 4.20 18.61 5.34 L 20.79 8.46 Q 21.60 9.60 20.68 10.65 L 13.05 19.39 Q 12.00 20.60 10.95 19.39 L 3.32 10.65 Q 2.40 9.60 3.21 8.46 Z',
      fill: 'url(#gicon-gem-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.39 5.34 Q 6.20 4.20 7.60 4.20 L 16.40 4.20 Q 17.80 4.20 18.61 5.34 L 20.79 8.46 Q 21.60 9.60 20.68 10.65 L 13.05 19.39 Q 12.00 20.60 10.95 19.39 L 3.32 10.65 Q 2.40 9.60 3.21 8.46 Z M 3.86 8.83 Q 3.35 9.55 3.93 10.21 L 11.29 18.65 Q 12.00 19.46 12.71 18.65 L 20.07 10.21 Q 20.65 9.55 20.14 8.83 L 17.91 5.67 Q 17.41 4.95 16.54 4.95 L 7.46 4.95 Q 6.59 4.95 6.09 5.67 Z',
      fill: 'url(#gicon-gem-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 10.32 L 19.60 10.32 A 0.72 0.72 0 0 0 19.60 8.88 L 4.40 8.88 A 0.72 0.72 0 0 0 4.40 10.32 Z M 8.01 5.47 L 10.01 9.87 A 0.65 0.65 0 0 0 11.19 9.33 L 9.19 4.93 A 0.65 0.65 0 0 0 8.01 5.47 Z M 14.81 4.93 L 12.81 9.33 A 0.65 0.65 0 0 0 13.99 9.87 L 15.99 5.47 A 0.65 0.65 0 0 0 14.81 4.93 Z M 12.63 19.03 L 10.03 9.43 A 0.65 0.65 0 0 0 8.77 9.77 L 11.37 19.37 A 0.65 0.65 0 0 0 12.63 19.03 Z M 12.63 19.37 L 15.23 9.77 A 0.65 0.65 0 0 0 13.97 9.43 L 11.37 19.03 A 0.65 0.65 0 0 0 12.63 19.37 Z',
      fill: 'url(#gicon-gem-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
