import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'door-open',
  name: 'Door open',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-door-open-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-door-open-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 5.00 Q 6.40 3.60 7.77 3.87 L 14.03 5.13 Q 15.40 5.40 15.40 6.80 L 15.40 19.40 Q 15.40 20.80 14.02 20.55 L 7.78 19.45 Q 6.40 19.20 6.40 17.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-door-open-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 5.00 Q 6.40 3.60 7.77 3.87 L 14.03 5.13 Q 15.40 5.40 15.40 6.80 L 15.40 19.40 Q 15.40 20.80 14.02 20.55 L 7.78 19.45 Q 6.40 19.20 6.40 17.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-open-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-open-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-open-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-open-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.45,
      x2: 0,
      y2: 13.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-door-open-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.40 2.60 L 16.60 2.60 A 2.20 2.20 0 0 1 18.80 4.80 L 18.80 18.20 A 2.20 2.20 0 0 1 16.60 20.40 L 6.40 20.40 A 2.20 2.20 0 0 1 4.20 18.20 L 4.20 4.80 A 2.20 2.20 0 0 1 6.40 2.60 Z M 4.00 19.60 L 20.00 19.60 A 1.00 1.00 0 0 1 21.00 20.60 L 21.00 20.60 A 1.00 1.00 0 0 1 20.00 21.60 L 4.00 21.60 A 1.00 1.00 0 0 1 3.00 20.60 L 3.00 20.60 A 1.00 1.00 0 0 1 4.00 19.60 Z M 6.95 5.65 Q 6.95 4.25 8.32 4.52 L 14.58 5.78 Q 15.95 6.05 15.95 7.45 L 15.95 20.05 Q 15.95 21.45 14.57 21.20 L 8.33 20.10 Q 6.95 19.85 6.95 18.45 Z',
          fill: 'url(#gicon-door-open-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-door-open-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-door-open-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.40 2.60 L 16.60 2.60 A 2.20 2.20 0 0 1 18.80 4.80 L 18.80 18.20 A 2.20 2.20 0 0 1 16.60 20.40 L 6.40 20.40 A 2.20 2.20 0 0 1 4.20 18.20 L 4.20 4.80 A 2.20 2.20 0 0 1 6.40 2.60 Z M 4.00 19.60 L 20.00 19.60 A 1.00 1.00 0 0 1 21.00 20.60 L 21.00 20.60 A 1.00 1.00 0 0 1 20.00 21.60 L 4.00 21.60 A 1.00 1.00 0 0 1 3.00 20.60 L 3.00 20.60 A 1.00 1.00 0 0 1 4.00 19.60 Z M 6.95 5.65 Q 6.95 4.25 8.32 4.52 L 14.58 5.78 Q 15.95 6.05 15.95 7.45 L 15.95 20.05 Q 15.95 21.45 14.57 21.20 L 8.33 20.10 Q 6.95 19.85 6.95 18.45 Z',
              fill: 'url(#gicon-door-open-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 5.00 Q 6.40 3.60 7.77 3.87 L 14.03 5.13 Q 15.40 5.40 15.40 6.80 L 15.40 19.40 Q 15.40 20.80 14.02 20.55 L 7.78 19.45 Q 6.40 19.20 6.40 17.80 Z',
      fill: 'url(#gicon-door-open-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 5.00 Q 6.40 3.60 7.77 3.87 L 14.03 5.13 Q 15.40 5.40 15.40 6.80 L 15.40 19.40 Q 15.40 20.80 14.02 20.55 L 7.78 19.45 Q 6.40 19.20 6.40 17.80 Z M 7.15 17.70 Q 7.15 18.57 8.01 18.72 L 13.79 19.75 Q 14.65 19.90 14.65 19.03 L 14.65 6.89 Q 14.65 6.01 13.79 5.84 L 8.01 4.69 Q 7.15 4.51 7.15 5.39 Z',
      fill: 'url(#gicon-door-open-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.05 12.60 A 1.15 1.15 0 1 1 14.35 12.60 A 1.15 1.15 0 1 1 12.05 12.60 Z',
      fill: 'url(#gicon-door-open-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
