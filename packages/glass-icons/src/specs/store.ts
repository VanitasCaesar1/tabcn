import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'store',
  name: 'Store',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-store-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-store-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 9.20 L 17.60 9.20 A 2.80 2.80 0 0 1 20.40 12.00 L 20.40 18.20 A 2.80 2.80 0 0 1 17.60 21.00 L 6.40 21.00 A 2.80 2.80 0 0 1 3.60 18.20 L 3.60 12.00 A 2.80 2.80 0 0 1 6.40 9.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-store-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 9.20 L 17.60 9.20 A 2.80 2.80 0 0 1 20.40 12.00 L 20.40 18.20 A 2.80 2.80 0 0 1 17.60 21.00 L 6.40 21.00 A 2.80 2.80 0 0 1 3.60 18.20 L 3.60 12.00 A 2.80 2.80 0 0 1 6.40 9.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-store-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 10.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-store-glass-g0',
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
      id: 'gicon-store-glass-r0',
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
      id: 'gicon-store-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-store-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.49 5.28 Q 4.20 3.20 6.40 3.20 L 17.60 3.20 Q 19.80 3.20 20.51 5.28 L 21.15 7.17 Q 21.60 8.50 20.20 8.50 L 3.80 8.50 Q 2.40 8.50 2.85 7.17 Z M 2.40 8.40 A 2.30 2.30 0 1 1 7.00 8.40 A 2.30 2.30 0 1 1 2.40 8.40 Z M 7.25 8.40 A 2.30 2.30 0 1 1 11.85 8.40 A 2.30 2.30 0 1 1 7.25 8.40 Z M 12.15 8.40 A 2.30 2.30 0 1 1 16.75 8.40 A 2.30 2.30 0 1 1 12.15 8.40 Z M 17.00 8.40 A 2.30 2.30 0 1 1 21.60 8.40 A 2.30 2.30 0 1 1 17.00 8.40 Z',
          fill: 'url(#gicon-store-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-store-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-store-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.49 5.28 Q 4.20 3.20 6.40 3.20 L 17.60 3.20 Q 19.80 3.20 20.51 5.28 L 21.15 7.17 Q 21.60 8.50 20.20 8.50 L 3.80 8.50 Q 2.40 8.50 2.85 7.17 Z M 2.40 8.40 A 2.30 2.30 0 1 1 7.00 8.40 A 2.30 2.30 0 1 1 2.40 8.40 Z M 7.25 8.40 A 2.30 2.30 0 1 1 11.85 8.40 A 2.30 2.30 0 1 1 7.25 8.40 Z M 12.15 8.40 A 2.30 2.30 0 1 1 16.75 8.40 A 2.30 2.30 0 1 1 12.15 8.40 Z M 17.00 8.40 A 2.30 2.30 0 1 1 21.60 8.40 A 2.30 2.30 0 1 1 17.00 8.40 Z',
              fill: 'url(#gicon-store-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 9.20 L 17.60 9.20 A 2.80 2.80 0 0 1 20.40 12.00 L 20.40 18.20 A 2.80 2.80 0 0 1 17.60 21.00 L 6.40 21.00 A 2.80 2.80 0 0 1 3.60 18.20 L 3.60 12.00 A 2.80 2.80 0 0 1 6.40 9.20 Z',
      fill: 'url(#gicon-store-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 9.20 L 17.60 9.20 A 2.80 2.80 0 0 1 20.40 12.00 L 20.40 18.20 A 2.80 2.80 0 0 1 17.60 21.00 L 6.40 21.00 A 2.80 2.80 0 0 1 3.60 18.20 L 3.60 12.00 A 2.80 2.80 0 0 1 6.40 9.20 Z M 6.40 9.95 A 2.05 2.05 0 0 0 4.35 12.00 L 4.35 18.20 A 2.05 2.05 0 0 0 6.40 20.25 L 17.60 20.25 A 2.05 2.05 0 0 0 19.65 18.20 L 19.65 12.00 A 2.05 2.05 0 0 0 17.60 9.95 Z',
      fill: 'url(#gicon-store-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.74 21.00 Q 9.40 21.00 9.40 18.60 L 9.40 16.00 Q 9.40 13.60 11.74 13.60 L 12.26 13.60 Q 14.60 13.60 14.60 16.00 L 14.60 20.40 Q 14.60 21.00 14.00 21.00 Z',
      fill: 'url(#gicon-store-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
