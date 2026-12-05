import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gauge',
  name: 'Gauge',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gauge-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gauge-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.98 16.35 A 8.30 8.30 0 1 1 20.02 16.35 A 2.10 2.10 0 0 1 15.96 15.26 A 4.10 4.10 0 1 0 8.04 15.26 A 2.10 2.10 0 0 1 3.98 16.35 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gauge-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.98 16.35 A 8.30 8.30 0 1 1 20.02 16.35 A 2.10 2.10 0 0 1 15.96 15.26 A 4.10 4.10 0 1 0 8.04 15.26 A 2.10 2.10 0 0 1 3.98 16.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gauge-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 23.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gauge-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.9,
      x2: 0,
      y2: 16.35,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gauge-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.9,
      x2: 0,
      y2: 12.38,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gauge-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gauge-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.40 13.80 A 9.60 9.60 0 1 1 21.60 13.80 A 9.60 9.60 0 1 1 2.40 13.80 Z',
          fill: 'url(#gicon-gauge-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gauge-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gauge-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.40 13.80 A 9.60 9.60 0 1 1 21.60 13.80 A 9.60 9.60 0 1 1 2.40 13.80 Z',
              fill: 'url(#gicon-gauge-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.98 16.35 A 8.30 8.30 0 1 1 20.02 16.35 A 2.10 2.10 0 0 1 15.96 15.26 A 4.10 4.10 0 1 0 8.04 15.26 A 2.10 2.10 0 0 1 3.98 16.35 Z',
      fill: 'url(#gicon-gauge-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.98 16.35 A 8.30 8.30 0 1 1 20.02 16.35 A 2.10 2.10 0 0 1 15.96 15.26 A 4.10 4.10 0 1 0 8.04 15.26 A 2.10 2.10 0 0 1 3.98 16.35 Z M 4.71 16.15 A 1.35 1.35 0 0 0 7.32 15.46 A 4.85 4.85 0 1 1 16.68 15.46 A 1.35 1.35 0 0 0 19.29 16.15 A 7.55 7.55 0 1 0 4.71 16.15 Z',
      fill: 'url(#gicon-gauge-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.84 15.35 Q 10.80 15.00 11.56 14.21 L 16.35 9.27 Q 16.80 8.80 16.50 9.38 L 13.70 14.82 Q 13.20 15.80 12.16 15.45 Z M 9.80 14.80 A 2.20 2.20 0 1 1 14.20 14.80 A 2.20 2.20 0 1 1 9.80 14.80 Z',
      fill: 'url(#gicon-gauge-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
