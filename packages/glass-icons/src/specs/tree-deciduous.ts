import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tree-deciduous',
  name: 'Tree deciduous',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tree-deciduous-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tree-deciduous-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.20 16.00 Q 6.40 16.00 5.23 15.19 L 4.97 15.01 Q 3.80 14.20 3.71 12.40 L 3.69 12.00 Q 3.60 10.20 4.77 9.03 L 5.21 8.59 Q 6.20 7.60 6.90 6.39 L 7.41 5.51 Q 8.40 3.80 10.02 3.35 L 10.38 3.25 Q 12.00 2.80 13.62 3.25 L 13.98 3.35 Q 15.60 3.80 16.59 5.51 L 17.10 6.39 Q 17.80 7.60 18.79 8.59 L 19.23 9.03 Q 20.40 10.20 20.31 12.00 L 20.29 12.40 Q 20.20 14.20 19.03 15.01 L 18.77 15.19 Q 17.60 16.00 15.80 16.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tree-deciduous-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.20 16.00 Q 6.40 16.00 5.23 15.19 L 4.97 15.01 Q 3.80 14.20 3.71 12.40 L 3.69 12.00 Q 3.60 10.20 4.77 9.03 L 5.21 8.59 Q 6.20 7.60 6.90 6.39 L 7.41 5.51 Q 8.40 3.80 10.02 3.35 L 10.38 3.25 Q 12.00 2.80 13.62 3.25 L 13.98 3.35 Q 15.60 3.80 16.59 5.51 L 17.10 6.39 Q 17.80 7.60 18.79 8.59 L 19.23 9.03 Q 20.40 10.20 20.31 12.00 L 20.29 12.40 Q 20.20 14.20 19.03 15.01 L 18.77 15.19 Q 17.60 16.00 15.80 16.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tree-deciduous-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tree-deciduous-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tree-deciduous-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 10.98,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tree-deciduous-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.80 14.80 L 12.20 14.80 A 1.40 1.40 0 0 1 13.60 16.20 L 13.60 20.40 A 1.40 1.40 0 0 1 12.20 21.80 L 11.80 21.80 A 1.40 1.40 0 0 1 10.40 20.40 L 10.40 16.20 A 1.40 1.40 0 0 1 11.80 14.80 Z M 8.80 16.70 Q 7.00 16.70 5.83 15.89 L 5.57 15.71 Q 4.40 14.90 4.31 13.10 L 4.29 12.70 Q 4.20 10.90 5.37 9.73 L 5.81 9.29 Q 6.80 8.30 7.50 7.09 L 8.01 6.21 Q 9.00 4.50 10.62 4.05 L 10.98 3.95 Q 12.60 3.50 14.22 3.95 L 14.58 4.05 Q 16.20 4.50 17.19 6.21 L 17.70 7.09 Q 18.40 8.30 19.39 9.29 L 19.83 9.73 Q 21.00 10.90 20.91 12.70 L 20.89 13.10 Q 20.80 14.90 19.63 15.71 L 19.37 15.89 Q 18.20 16.70 16.40 16.70 Z',
          fill: 'url(#gicon-tree-deciduous-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tree-deciduous-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tree-deciduous-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.80 14.80 L 12.20 14.80 A 1.40 1.40 0 0 1 13.60 16.20 L 13.60 20.40 A 1.40 1.40 0 0 1 12.20 21.80 L 11.80 21.80 A 1.40 1.40 0 0 1 10.40 20.40 L 10.40 16.20 A 1.40 1.40 0 0 1 11.80 14.80 Z M 8.80 16.70 Q 7.00 16.70 5.83 15.89 L 5.57 15.71 Q 4.40 14.90 4.31 13.10 L 4.29 12.70 Q 4.20 10.90 5.37 9.73 L 5.81 9.29 Q 6.80 8.30 7.50 7.09 L 8.01 6.21 Q 9.00 4.50 10.62 4.05 L 10.98 3.95 Q 12.60 3.50 14.22 3.95 L 14.58 4.05 Q 16.20 4.50 17.19 6.21 L 17.70 7.09 Q 18.40 8.30 19.39 9.29 L 19.83 9.73 Q 21.00 10.90 20.91 12.70 L 20.89 13.10 Q 20.80 14.90 19.63 15.71 L 19.37 15.89 Q 18.20 16.70 16.40 16.70 Z',
              fill: 'url(#gicon-tree-deciduous-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.20 16.00 Q 6.40 16.00 5.23 15.19 L 4.97 15.01 Q 3.80 14.20 3.71 12.40 L 3.69 12.00 Q 3.60 10.20 4.77 9.03 L 5.21 8.59 Q 6.20 7.60 6.90 6.39 L 7.41 5.51 Q 8.40 3.80 10.02 3.35 L 10.38 3.25 Q 12.00 2.80 13.62 3.25 L 13.98 3.35 Q 15.60 3.80 16.59 5.51 L 17.10 6.39 Q 17.80 7.60 18.79 8.59 L 19.23 9.03 Q 20.40 10.20 20.31 12.00 L 20.29 12.40 Q 20.20 14.20 19.03 15.01 L 18.77 15.19 Q 17.60 16.00 15.80 16.00 Z',
      fill: 'url(#gicon-tree-deciduous-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 16.00 Q 6.40 16.00 5.23 15.19 L 4.97 15.01 Q 3.80 14.20 3.71 12.40 L 3.69 12.00 Q 3.60 10.20 4.77 9.03 L 5.21 8.59 Q 6.20 7.60 6.90 6.39 L 7.41 5.51 Q 8.40 3.80 10.02 3.35 L 10.38 3.25 Q 12.00 2.80 13.62 3.25 L 13.98 3.35 Q 15.60 3.80 16.59 5.51 L 17.10 6.39 Q 17.80 7.60 18.79 8.59 L 19.23 9.03 Q 20.40 10.20 20.31 12.00 L 20.29 12.40 Q 20.20 14.20 19.03 15.01 L 18.77 15.19 Q 17.60 16.00 15.80 16.00 Z M 16.09 15.25 Q 17.37 15.25 18.31 14.59 L 18.52 14.45 Q 19.47 13.79 19.54 12.32 L 19.56 11.98 Q 19.63 10.49 18.54 9.40 L 17.82 8.68 Q 17.20 8.06 16.76 7.30 L 15.84 5.72 Q 15.10 4.44 13.71 4.05 L 13.40 3.97 Q 12.00 3.58 10.60 3.97 L 10.29 4.05 Q 8.90 4.44 8.16 5.72 L 7.24 7.30 Q 6.80 8.06 6.18 8.68 L 5.46 9.40 Q 4.37 10.49 4.44 11.98 L 4.46 12.32 Q 4.53 13.79 5.48 14.45 L 5.69 14.59 Q 6.63 15.25 7.91 15.25 Z',
      fill: 'url(#gicon-tree-deciduous-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
