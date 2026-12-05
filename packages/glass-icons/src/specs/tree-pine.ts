import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tree-pine',
  name: 'Tree pine',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tree-pine-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tree-pine-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.17 3.53 Q 12.00 2.40 12.83 3.53 L 17.01 9.19 Q 17.60 10.00 16.61 10.00 L 15.80 10.00 Q 15.40 10.00 15.60 10.35 L 19.05 16.30 Q 19.80 17.60 18.30 17.60 L 5.70 17.60 Q 4.20 17.60 4.95 16.30 L 8.40 10.35 Q 8.60 10.00 8.20 10.00 L 7.39 10.00 Q 6.40 10.00 6.99 9.19 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tree-pine-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.17 3.53 Q 12.00 2.40 12.83 3.53 L 17.01 9.19 Q 17.60 10.00 16.61 10.00 L 15.80 10.00 Q 15.40 10.00 15.60 10.35 L 19.05 16.30 Q 19.80 17.60 18.30 17.60 L 5.70 17.60 Q 4.20 17.60 4.95 16.30 L 8.40 10.35 Q 8.60 10.00 8.20 10.00 L 7.39 10.00 Q 6.40 10.00 6.99 9.19 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tree-pine-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.1,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tree-pine-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tree-pine-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 11.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tree-pine-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.70 16.60 L 12.30 16.60 A 1.20 1.20 0 0 1 13.50 17.80 L 13.50 20.60 A 1.20 1.20 0 0 1 12.30 21.80 L 11.70 21.80 A 1.20 1.20 0 0 1 10.50 20.60 L 10.50 17.80 A 1.20 1.20 0 0 1 11.70 16.60 Z M 11.77 4.23 Q 12.60 3.10 13.43 4.23 L 17.61 9.89 Q 18.20 10.70 17.21 10.70 L 16.40 10.70 Q 16.00 10.70 16.20 11.05 L 19.65 17.00 Q 20.40 18.30 18.90 18.30 L 6.30 18.30 Q 4.80 18.30 5.55 17.00 L 9.00 11.05 Q 9.20 10.70 8.80 10.70 L 7.99 10.70 Q 7.00 10.70 7.59 9.89 Z',
          fill: 'url(#gicon-tree-pine-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tree-pine-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tree-pine-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.70 16.60 L 12.30 16.60 A 1.20 1.20 0 0 1 13.50 17.80 L 13.50 20.60 A 1.20 1.20 0 0 1 12.30 21.80 L 11.70 21.80 A 1.20 1.20 0 0 1 10.50 20.60 L 10.50 17.80 A 1.20 1.20 0 0 1 11.70 16.60 Z M 11.77 4.23 Q 12.60 3.10 13.43 4.23 L 17.61 9.89 Q 18.20 10.70 17.21 10.70 L 16.40 10.70 Q 16.00 10.70 16.20 11.05 L 19.65 17.00 Q 20.40 18.30 18.90 18.30 L 6.30 18.30 Q 4.80 18.30 5.55 17.00 L 9.00 11.05 Q 9.20 10.70 8.80 10.70 L 7.99 10.70 Q 7.00 10.70 7.59 9.89 Z',
              fill: 'url(#gicon-tree-pine-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.17 3.53 Q 12.00 2.40 12.83 3.53 L 17.01 9.19 Q 17.60 10.00 16.61 10.00 L 15.80 10.00 Q 15.40 10.00 15.60 10.35 L 19.05 16.30 Q 19.80 17.60 18.30 17.60 L 5.70 17.60 Q 4.20 17.60 4.95 16.30 L 8.40 10.35 Q 8.60 10.00 8.20 10.00 L 7.39 10.00 Q 6.40 10.00 6.99 9.19 Z',
      fill: 'url(#gicon-tree-pine-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.17 3.53 Q 12.00 2.40 12.83 3.53 L 17.01 9.19 Q 17.60 10.00 16.61 10.00 L 15.80 10.00 Q 15.40 10.00 15.60 10.35 L 19.05 16.30 Q 19.80 17.60 18.30 17.60 L 5.70 17.60 Q 4.20 17.60 4.95 16.30 L 8.40 10.35 Q 8.60 10.00 8.20 10.00 L 7.39 10.00 Q 6.40 10.00 6.99 9.19 Z M 8.17 8.87 Q 7.88 9.25 8.36 9.25 L 9.55 9.25 Q 9.90 9.25 9.73 9.55 L 5.99 16.01 Q 5.50 16.85 6.48 16.85 L 17.52 16.85 Q 18.50 16.85 18.01 16.01 L 14.27 9.55 Q 14.10 9.25 14.45 9.25 L 15.64 9.25 Q 16.12 9.25 15.83 8.87 L 12.52 4.37 Q 12.00 3.66 11.48 4.37 Z',
      fill: 'url(#gicon-tree-pine-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
