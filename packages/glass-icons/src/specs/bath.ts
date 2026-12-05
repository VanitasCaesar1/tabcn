import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bath',
  name: 'Bath',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bath-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bath-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.49 12.67 Q 2.20 11.20 3.70 11.20 L 20.30 11.20 Q 21.80 11.20 21.51 12.67 L 21.03 15.16 Q 20.40 18.40 16.80 18.40 L 7.20 18.40 Q 3.60 18.40 2.97 15.16 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bath-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.49 12.67 Q 2.20 11.20 3.70 11.20 L 20.30 11.20 Q 21.80 11.20 21.51 12.67 L 21.03 15.16 Q 20.40 18.40 16.80 18.40 L 7.20 18.40 Q 3.60 18.40 2.97 15.16 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bath-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bath-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bath-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 15.66,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bath-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 11.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bath-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.50 8.20 A 4.50 4.50 0 0 1 11.45 5.31 A 1.10 1.10 0 0 1 9.76 6.72 A 2.30 2.30 0 0 0 5.70 8.20 A 1.10 1.10 0 0 1 3.50 8.20 Z M 3.50 8.20 L 3.50 12.00 A 1.10 1.10 0 0 0 5.70 12.00 L 5.70 8.20 A 1.10 1.10 0 0 0 3.50 8.20 Z M 5.78 17.18 L 4.38 20.58 A 1.10 1.10 0 0 0 6.42 21.42 L 7.82 18.02 A 1.10 1.10 0 0 0 5.78 17.18 Z M 16.18 18.02 L 17.58 21.42 A 1.10 1.10 0 0 0 19.62 20.58 L 18.22 17.18 A 1.10 1.10 0 0 0 16.18 18.02 Z M 2.99 13.37 Q 2.70 11.90 4.20 11.90 L 20.80 11.90 Q 22.30 11.90 22.01 13.37 L 21.53 15.86 Q 20.90 19.10 17.30 19.10 L 7.70 19.10 Q 4.10 19.10 3.47 15.86 Z',
          fill: 'url(#gicon-bath-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bath-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bath-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.50 8.20 A 4.50 4.50 0 0 1 11.45 5.31 A 1.10 1.10 0 0 1 9.76 6.72 A 2.30 2.30 0 0 0 5.70 8.20 A 1.10 1.10 0 0 1 3.50 8.20 Z M 3.50 8.20 L 3.50 12.00 A 1.10 1.10 0 0 0 5.70 12.00 L 5.70 8.20 A 1.10 1.10 0 0 0 3.50 8.20 Z M 5.78 17.18 L 4.38 20.58 A 1.10 1.10 0 0 0 6.42 21.42 L 7.82 18.02 A 1.10 1.10 0 0 0 5.78 17.18 Z M 16.18 18.02 L 17.58 21.42 A 1.10 1.10 0 0 0 19.62 20.58 L 18.22 17.18 A 1.10 1.10 0 0 0 16.18 18.02 Z M 2.99 13.37 Q 2.70 11.90 4.20 11.90 L 20.80 11.90 Q 22.30 11.90 22.01 13.37 L 21.53 15.86 Q 20.90 19.10 17.30 19.10 L 7.70 19.10 Q 4.10 19.10 3.47 15.86 Z',
              fill: 'url(#gicon-bath-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.49 12.67 Q 2.20 11.20 3.70 11.20 L 20.30 11.20 Q 21.80 11.20 21.51 12.67 L 21.03 15.16 Q 20.40 18.40 16.80 18.40 L 7.20 18.40 Q 3.60 18.40 2.97 15.16 Z',
      fill: 'url(#gicon-bath-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.49 12.67 Q 2.20 11.20 3.70 11.20 L 20.30 11.20 Q 21.80 11.20 21.51 12.67 L 21.03 15.16 Q 20.40 18.40 16.80 18.40 L 7.20 18.40 Q 3.60 18.40 2.97 15.16 Z M 3.72 15.08 Q 4.22 17.65 7.29 17.65 L 16.71 17.65 Q 19.78 17.65 20.28 15.08 L 20.70 12.91 Q 20.89 11.95 19.92 11.95 L 4.08 11.95 Q 3.11 11.95 3.30 12.91 Z',
      fill: 'url(#gicon-bath-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.20 9.80 L 19.80 9.80 A 1.00 1.00 0 0 1 20.80 10.80 L 20.80 10.80 A 1.00 1.00 0 0 1 19.80 11.80 L 4.20 11.80 A 1.00 1.00 0 0 1 3.20 10.80 L 3.20 10.80 A 1.00 1.00 0 0 1 4.20 9.80 Z',
      fill: 'url(#gicon-bath-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
