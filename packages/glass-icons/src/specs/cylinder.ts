import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cylinder',
  name: 'Cylinder',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cylinder-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cylinder-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 7.40 Q 4.40 5.20 6.60 5.20 L 17.40 5.20 Q 19.60 5.20 19.60 7.40 L 19.60 16.80 Q 19.60 18.80 18.07 19.88 L 17.73 20.12 Q 16.20 21.20 14.00 21.20 L 10.00 21.20 Q 7.80 21.20 6.27 20.12 L 5.93 19.88 Q 4.40 18.80 4.40 16.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cylinder-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 7.40 Q 4.40 5.20 6.60 5.20 L 17.40 5.20 Q 19.60 5.20 19.60 7.40 L 19.60 16.80 Q 19.60 18.80 18.07 19.88 L 17.73 20.12 Q 16.20 21.20 14.00 21.20 L 10.00 21.20 Q 7.80 21.20 6.27 20.12 L 5.93 19.88 Q 4.40 18.80 4.40 16.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cylinder-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cylinder-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cylinder-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 15.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cylinder-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 7.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cylinder-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.00 2.60 L 17.00 2.60 A 2.60 2.60 0 0 1 19.60 5.20 L 19.60 5.20 A 2.60 2.60 0 0 1 17.00 7.80 L 7.00 7.80 A 2.60 2.60 0 0 1 4.40 5.20 L 4.40 5.20 A 2.60 2.60 0 0 1 7.00 2.60 Z M 5.00 8.10 Q 5.00 5.90 7.20 5.90 L 18.00 5.90 Q 20.20 5.90 20.20 8.10 L 20.20 17.50 Q 20.20 19.50 18.67 20.58 L 18.33 20.82 Q 16.80 21.90 14.60 21.90 L 10.60 21.90 Q 8.40 21.90 6.87 20.82 L 6.53 20.58 Q 5.00 19.50 5.00 17.50 Z',
          fill: 'url(#gicon-cylinder-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cylinder-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cylinder-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.00 2.60 L 17.00 2.60 A 2.60 2.60 0 0 1 19.60 5.20 L 19.60 5.20 A 2.60 2.60 0 0 1 17.00 7.80 L 7.00 7.80 A 2.60 2.60 0 0 1 4.40 5.20 L 4.40 5.20 A 2.60 2.60 0 0 1 7.00 2.60 Z M 5.00 8.10 Q 5.00 5.90 7.20 5.90 L 18.00 5.90 Q 20.20 5.90 20.20 8.10 L 20.20 17.50 Q 20.20 19.50 18.67 20.58 L 18.33 20.82 Q 16.80 21.90 14.60 21.90 L 10.60 21.90 Q 8.40 21.90 6.87 20.82 L 6.53 20.58 Q 5.00 19.50 5.00 17.50 Z',
              fill: 'url(#gicon-cylinder-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 7.40 Q 4.40 5.20 6.60 5.20 L 17.40 5.20 Q 19.60 5.20 19.60 7.40 L 19.60 16.80 Q 19.60 18.80 18.07 19.88 L 17.73 20.12 Q 16.20 21.20 14.00 21.20 L 10.00 21.20 Q 7.80 21.20 6.27 20.12 L 5.93 19.88 Q 4.40 18.80 4.40 16.80 Z',
      fill: 'url(#gicon-cylinder-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 7.40 Q 4.40 5.20 6.60 5.20 L 17.40 5.20 Q 19.60 5.20 19.60 7.40 L 19.60 16.80 Q 19.60 18.80 18.07 19.88 L 17.73 20.12 Q 16.20 21.20 14.00 21.20 L 10.00 21.20 Q 7.80 21.20 6.27 20.12 L 5.93 19.88 Q 4.40 18.80 4.40 16.80 Z M 5.15 16.94 Q 5.15 18.41 6.36 19.26 L 6.74 19.53 Q 8.04 20.45 9.71 20.45 L 14.29 20.45 Q 15.96 20.45 17.26 19.53 L 17.64 19.26 Q 18.85 18.41 18.85 16.94 L 18.85 7.62 Q 18.85 5.95 17.18 5.95 L 6.83 5.95 Q 5.15 5.95 5.15 7.62 Z',
      fill: 'url(#gicon-cylinder-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 4.20 L 16.70 4.20 A 1.50 1.50 0 0 1 18.20 5.70 L 18.20 5.70 A 1.50 1.50 0 0 1 16.70 7.20 L 7.30 7.20 A 1.50 1.50 0 0 1 5.80 5.70 L 5.80 5.70 A 1.50 1.50 0 0 1 7.30 4.20 Z',
      fill: 'url(#gicon-cylinder-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
