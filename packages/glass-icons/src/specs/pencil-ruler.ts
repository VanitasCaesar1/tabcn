import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pencil-ruler',
  name: 'Pencil ruler',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pencil-ruler-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pencil-ruler-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.27 20.37 Q 3.40 20.60 3.63 19.73 L 4.60 15.97 Q 4.80 15.20 5.37 14.63 L 15.15 4.85 Q 16.00 4.00 16.85 4.85 L 19.15 7.15 Q 20.00 8.00 19.15 8.85 L 9.37 18.63 Q 8.80 19.20 8.03 19.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pencil-ruler-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.27 20.37 Q 3.40 20.60 3.63 19.73 L 4.60 15.97 Q 4.80 15.20 5.37 14.63 L 15.15 4.85 Q 16.00 4.00 16.85 4.85 L 19.15 7.15 Q 20.00 8.00 19.15 8.85 L 9.37 18.63 Q 8.80 19.20 8.03 19.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pencil-ruler-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pencil-ruler-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pencil-ruler-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 14.29,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pencil-ruler-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pencil-ruler-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.92 8.52 Q 3.00 7.60 3.92 6.68 L 6.68 3.92 Q 7.60 3.00 8.52 3.92 L 20.08 15.48 Q 21.00 16.40 20.08 17.32 L 17.32 20.08 Q 16.40 21.00 15.48 20.08 Z M 4.92 21.12 Q 4.05 21.35 4.28 20.48 L 5.25 16.72 Q 5.45 15.95 6.02 15.38 L 15.80 5.60 Q 16.65 4.75 17.50 5.60 L 19.80 7.90 Q 20.65 8.75 19.80 9.60 L 10.02 19.38 Q 9.45 19.95 8.68 20.15 Z',
          fill: 'url(#gicon-pencil-ruler-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pencil-ruler-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pencil-ruler-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.92 8.52 Q 3.00 7.60 3.92 6.68 L 6.68 3.92 Q 7.60 3.00 8.52 3.92 L 20.08 15.48 Q 21.00 16.40 20.08 17.32 L 17.32 20.08 Q 16.40 21.00 15.48 20.08 Z M 4.92 21.12 Q 4.05 21.35 4.28 20.48 L 5.25 16.72 Q 5.45 15.95 6.02 15.38 L 15.80 5.60 Q 16.65 4.75 17.50 5.60 L 19.80 7.90 Q 20.65 8.75 19.80 9.60 L 10.02 19.38 Q 9.45 19.95 8.68 20.15 Z',
              fill: 'url(#gicon-pencil-ruler-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.27 20.37 Q 3.40 20.60 3.63 19.73 L 4.60 15.97 Q 4.80 15.20 5.37 14.63 L 15.15 4.85 Q 16.00 4.00 16.85 4.85 L 19.15 7.15 Q 20.00 8.00 19.15 8.85 L 9.37 18.63 Q 8.80 19.20 8.03 19.40 Z',
      fill: 'url(#gicon-pencil-ruler-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.27 20.37 Q 3.40 20.60 3.63 19.73 L 4.60 15.97 Q 4.80 15.20 5.37 14.63 L 15.15 4.85 Q 16.00 4.00 16.85 4.85 L 19.15 7.15 Q 20.00 8.00 19.15 8.85 L 9.37 18.63 Q 8.80 19.20 8.03 19.40 Z M 8.08 18.61 Q 8.41 18.53 8.66 18.28 L 18.46 8.48 Q 18.94 8.00 18.46 7.52 L 16.48 5.54 Q 16.00 5.06 15.52 5.54 L 5.72 15.34 Q 5.47 15.59 5.39 15.92 L 4.54 19.19 Q 4.45 19.55 4.81 19.46 Z',
      fill: 'url(#gicon-pencil-ruler-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.17 20.40 Q 3.40 20.60 3.60 19.83 L 4.52 16.28 Q 4.70 15.60 5.19 16.09 L 7.91 18.81 Q 8.40 19.30 7.72 19.48 Z',
      fill: 'url(#gicon-pencil-ruler-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
