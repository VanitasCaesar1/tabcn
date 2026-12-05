import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tent-tree',
  name: 'Tent tree',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tent-tree-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tent-tree-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.20 19.80 Q 2.60 19.80 3.39 18.41 L 8.01 10.19 Q 8.80 8.80 9.59 10.19 L 14.21 18.41 Q 15.00 19.80 13.40 19.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tent-tree-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.20 19.80 Q 2.60 19.80 3.39 18.41 L 8.01 10.19 Q 8.80 8.80 9.59 10.19 L 14.21 18.41 Q 15.00 19.80 13.40 19.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-tree-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-tree-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-tree-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 15.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-tree-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.6,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tent-tree-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 17.30 15.20 L 17.50 15.20 A 0.90 0.90 0 0 1 18.40 16.10 L 18.40 19.70 A 0.90 0.90 0 0 1 17.50 20.60 L 17.30 20.60 A 0.90 0.90 0 0 1 16.40 19.70 L 16.40 16.10 A 0.90 0.90 0 0 1 17.30 15.20 Z M 16.93 3.88 Q 17.40 3.00 17.87 3.88 L 20.73 9.32 Q 21.20 10.20 20.30 10.20 L 20.10 10.20 Q 19.20 10.20 19.59 11.12 L 21.21 14.88 Q 21.60 15.80 20.60 15.80 L 14.20 15.80 Q 13.20 15.80 13.59 14.88 L 15.21 11.12 Q 15.60 10.20 14.70 10.20 L 14.50 10.20 Q 13.60 10.20 14.07 9.32 Z M 4.80 20.50 Q 3.20 20.50 3.99 19.11 L 8.61 10.89 Q 9.40 9.50 10.19 10.89 L 14.81 19.11 Q 15.60 20.50 14.00 20.50 Z',
          fill: 'url(#gicon-tent-tree-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tent-tree-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tent-tree-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 17.30 15.20 L 17.50 15.20 A 0.90 0.90 0 0 1 18.40 16.10 L 18.40 19.70 A 0.90 0.90 0 0 1 17.50 20.60 L 17.30 20.60 A 0.90 0.90 0 0 1 16.40 19.70 L 16.40 16.10 A 0.90 0.90 0 0 1 17.30 15.20 Z M 16.93 3.88 Q 17.40 3.00 17.87 3.88 L 20.73 9.32 Q 21.20 10.20 20.30 10.20 L 20.10 10.20 Q 19.20 10.20 19.59 11.12 L 21.21 14.88 Q 21.60 15.80 20.60 15.80 L 14.20 15.80 Q 13.20 15.80 13.59 14.88 L 15.21 11.12 Q 15.60 10.20 14.70 10.20 L 14.50 10.20 Q 13.60 10.20 14.07 9.32 Z M 4.80 20.50 Q 3.20 20.50 3.99 19.11 L 8.61 10.89 Q 9.40 9.50 10.19 10.89 L 14.81 19.11 Q 15.60 20.50 14.00 20.50 Z',
              fill: 'url(#gicon-tent-tree-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.20 19.80 Q 2.60 19.80 3.39 18.41 L 8.01 10.19 Q 8.80 8.80 9.59 10.19 L 14.21 18.41 Q 15.00 19.80 13.40 19.80 Z',
      fill: 'url(#gicon-tent-tree-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.20 19.80 Q 2.60 19.80 3.39 18.41 L 8.01 10.19 Q 8.80 8.80 9.59 10.19 L 14.21 18.41 Q 15.00 19.80 13.40 19.80 Z M 12.64 19.05 Q 13.72 19.05 13.19 18.11 L 9.33 11.26 Q 8.80 10.33 8.27 11.26 L 4.41 18.11 Q 3.88 19.05 4.96 19.05 Z',
      fill: 'url(#gicon-tent-tree-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.55 19.80 Q 6.80 19.80 7.07 19.10 L 8.53 15.30 Q 8.80 14.60 9.07 15.30 L 10.53 19.10 Q 10.80 19.80 10.05 19.80 Z',
      fill: 'url(#gicon-tent-tree-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
