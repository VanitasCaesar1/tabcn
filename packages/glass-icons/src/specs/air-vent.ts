import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'air-vent',
  name: 'Air vent',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-air-vent-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-air-vent-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 3.60 L 19.00 3.60 A 2.40 2.40 0 0 1 21.40 6.00 L 21.40 10.00 A 2.40 2.40 0 0 1 19.00 12.40 L 5.00 12.40 A 2.40 2.40 0 0 1 2.60 10.00 L 2.60 6.00 A 2.40 2.40 0 0 1 5.00 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-air-vent-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 3.60 L 19.00 3.60 A 2.40 2.40 0 0 1 21.40 6.00 L 21.40 10.00 A 2.40 2.40 0 0 1 19.00 12.40 L 5.00 12.40 A 2.40 2.40 0 0 1 2.60 10.00 L 2.60 6.00 A 2.40 2.40 0 0 1 5.00 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-air-vent-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-air-vent-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 12.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-air-vent-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 9.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-air-vent-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 10.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-air-vent-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 4.20 L 19.60 4.20 A 2.40 2.40 0 0 1 22.00 6.60 L 22.00 10.60 A 2.40 2.40 0 0 1 19.60 13.00 L 5.60 13.00 A 2.40 2.40 0 0 1 3.20 10.60 L 3.20 6.60 A 2.40 2.40 0 0 1 5.60 4.20 Z M 7.62 14.04 A 3.65 3.65 0 1 1 2.15 17.20 A 0.85 0.85 0 0 1 3.85 17.20 A 1.95 1.95 0 1 0 6.78 15.51 A 0.85 0.85 0 0 1 7.62 14.04 Z M 11.80 14.20 L 11.80 14.20 A 1.00 1.00 0 0 1 12.80 15.20 L 12.80 20.00 A 1.00 1.00 0 0 1 11.80 21.00 L 11.80 21.00 A 1.00 1.00 0 0 1 10.80 20.00 L 10.80 15.20 A 1.00 1.00 0 0 1 11.80 14.20 Z M 21.85 17.20 A 3.65 3.65 0 1 1 16.37 14.04 A 0.85 0.85 0 0 1 17.22 15.51 A 1.95 1.95 0 1 0 20.15 17.20 A 0.85 0.85 0 0 1 21.85 17.20 Z',
          fill: 'url(#gicon-air-vent-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-air-vent-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-air-vent-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 4.20 L 19.60 4.20 A 2.40 2.40 0 0 1 22.00 6.60 L 22.00 10.60 A 2.40 2.40 0 0 1 19.60 13.00 L 5.60 13.00 A 2.40 2.40 0 0 1 3.20 10.60 L 3.20 6.60 A 2.40 2.40 0 0 1 5.60 4.20 Z M 7.62 14.04 A 3.65 3.65 0 1 1 2.15 17.20 A 0.85 0.85 0 0 1 3.85 17.20 A 1.95 1.95 0 1 0 6.78 15.51 A 0.85 0.85 0 0 1 7.62 14.04 Z M 11.80 14.20 L 11.80 14.20 A 1.00 1.00 0 0 1 12.80 15.20 L 12.80 20.00 A 1.00 1.00 0 0 1 11.80 21.00 L 11.80 21.00 A 1.00 1.00 0 0 1 10.80 20.00 L 10.80 15.20 A 1.00 1.00 0 0 1 11.80 14.20 Z M 21.85 17.20 A 3.65 3.65 0 1 1 16.37 14.04 A 0.85 0.85 0 0 1 17.22 15.51 A 1.95 1.95 0 1 0 20.15 17.20 A 0.85 0.85 0 0 1 21.85 17.20 Z',
              fill: 'url(#gicon-air-vent-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 3.60 L 19.00 3.60 A 2.40 2.40 0 0 1 21.40 6.00 L 21.40 10.00 A 2.40 2.40 0 0 1 19.00 12.40 L 5.00 12.40 A 2.40 2.40 0 0 1 2.60 10.00 L 2.60 6.00 A 2.40 2.40 0 0 1 5.00 3.60 Z',
      fill: 'url(#gicon-air-vent-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 3.60 L 19.00 3.60 A 2.40 2.40 0 0 1 21.40 6.00 L 21.40 10.00 A 2.40 2.40 0 0 1 19.00 12.40 L 5.00 12.40 A 2.40 2.40 0 0 1 2.60 10.00 L 2.60 6.00 A 2.40 2.40 0 0 1 5.00 3.60 Z M 5.00 4.35 A 1.65 1.65 0 0 0 3.35 6.00 L 3.35 10.00 A 1.65 1.65 0 0 0 5.00 11.65 L 19.00 11.65 A 1.65 1.65 0 0 0 20.65 10.00 L 20.65 6.00 A 1.65 1.65 0 0 0 19.00 4.35 Z',
      fill: 'url(#gicon-air-vent-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.10 6.20 L 17.90 6.20 A 0.70 0.70 0 0 1 18.60 6.90 L 18.60 6.90 A 0.70 0.70 0 0 1 17.90 7.60 L 6.10 7.60 A 0.70 0.70 0 0 1 5.40 6.90 L 5.40 6.90 A 0.70 0.70 0 0 1 6.10 6.20 Z M 6.10 8.80 L 17.90 8.80 A 0.70 0.70 0 0 1 18.60 9.50 L 18.60 9.50 A 0.70 0.70 0 0 1 17.90 10.20 L 6.10 10.20 A 0.70 0.70 0 0 1 5.40 9.50 L 5.40 9.50 A 0.70 0.70 0 0 1 6.10 8.80 Z',
      fill: 'url(#gicon-air-vent-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
