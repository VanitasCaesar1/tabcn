import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'weight',
  name: 'Weight',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-weight-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-weight-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.28 16.55 Q 4.80 14.20 5.25 11.95 L 5.35 11.45 Q 5.80 9.20 8.20 9.20 L 15.80 9.20 Q 18.20 9.20 18.65 11.45 L 18.75 11.95 Q 19.20 14.20 18.72 16.55 L 18.28 18.65 Q 17.80 21.00 15.40 21.00 L 8.60 21.00 Q 6.20 21.00 5.72 18.65 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-weight-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.28 16.55 Q 4.80 14.20 5.25 11.95 L 5.35 11.45 Q 5.80 9.20 8.20 9.20 L 15.80 9.20 Q 18.20 9.20 18.65 11.45 L 18.75 11.95 Q 19.20 14.20 18.72 16.55 L 18.28 18.65 Q 17.80 21.00 15.40 21.00 L 8.60 21.00 Q 6.20 21.00 5.72 18.65 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-weight-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.45,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-weight-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-weight-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 16.52,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-weight-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.8,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-weight-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.67 9.27 A 5.35 5.35 0 1 1 17.33 9.27 A 1.35 1.35 0 0 1 14.64 9.03 A 2.65 2.65 0 1 0 9.36 9.03 A 1.35 1.35 0 0 1 6.67 9.27 Z M 5.88 17.25 Q 5.40 14.90 5.85 12.65 L 5.95 12.15 Q 6.40 9.90 8.80 9.90 L 16.40 9.90 Q 18.80 9.90 19.25 12.15 L 19.35 12.65 Q 19.80 14.90 19.32 17.25 L 18.88 19.35 Q 18.40 21.70 16.00 21.70 L 9.20 21.70 Q 6.80 21.70 6.32 19.35 Z',
          fill: 'url(#gicon-weight-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-weight-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-weight-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.67 9.27 A 5.35 5.35 0 1 1 17.33 9.27 A 1.35 1.35 0 0 1 14.64 9.03 A 2.65 2.65 0 1 0 9.36 9.03 A 1.35 1.35 0 0 1 6.67 9.27 Z M 5.88 17.25 Q 5.40 14.90 5.85 12.65 L 5.95 12.15 Q 6.40 9.90 8.80 9.90 L 16.40 9.90 Q 18.80 9.90 19.25 12.15 L 19.35 12.65 Q 19.80 14.90 19.32 17.25 L 18.88 19.35 Q 18.40 21.70 16.00 21.70 L 9.20 21.70 Q 6.80 21.70 6.32 19.35 Z',
              fill: 'url(#gicon-weight-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.28 16.55 Q 4.80 14.20 5.25 11.95 L 5.35 11.45 Q 5.80 9.20 8.20 9.20 L 15.80 9.20 Q 18.20 9.20 18.65 11.45 L 18.75 11.95 Q 19.20 14.20 18.72 16.55 L 18.28 18.65 Q 17.80 21.00 15.40 21.00 L 8.60 21.00 Q 6.20 21.00 5.72 18.65 Z',
      fill: 'url(#gicon-weight-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.28 16.55 Q 4.80 14.20 5.25 11.95 L 5.35 11.45 Q 5.80 9.20 8.20 9.20 L 15.80 9.20 Q 18.20 9.20 18.65 11.45 L 18.75 11.95 Q 19.20 14.20 18.72 16.55 L 18.28 18.65 Q 17.80 21.00 15.40 21.00 L 8.60 21.00 Q 6.20 21.00 5.72 18.65 Z M 6.43 18.41 Q 6.81 20.25 8.69 20.25 L 15.31 20.25 Q 17.19 20.25 17.57 18.41 L 18.06 16.03 Q 18.43 14.20 18.07 12.36 L 17.95 11.79 Q 17.59 9.95 15.71 9.95 L 8.29 9.95 Q 6.41 9.95 6.05 11.79 L 5.93 12.36 Q 5.57 14.20 5.94 16.03 Z',
      fill: 'url(#gicon-weight-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 15.20 A 2.40 2.40 0 1 1 14.40 15.20 A 2.40 2.40 0 1 1 9.60 15.20 Z',
      fill: 'url(#gicon-weight-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
