import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'smartphone',
  name: 'Smartphone',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-smartphone-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-smartphone-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.30 3.80 L 14.70 3.80 A 2.10 2.10 0 0 1 16.80 5.90 L 16.80 18.10 A 2.10 2.10 0 0 1 14.70 20.20 L 9.30 20.20 A 2.10 2.10 0 0 1 7.20 18.10 L 7.20 5.90 A 2.10 2.10 0 0 1 9.30 3.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-smartphone-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.30 3.80 L 14.70 3.80 A 2.10 2.10 0 0 1 16.80 5.90 L 16.80 18.10 A 2.10 2.10 0 0 1 14.70 20.20 L 9.30 20.20 A 2.10 2.10 0 0 1 7.20 18.10 L 7.20 5.90 A 2.10 2.10 0 0 1 9.30 3.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-smartphone-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-smartphone-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-smartphone-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-smartphone-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.9,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-smartphone-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.00 2.20 L 15.00 2.20 A 3.20 3.20 0 0 1 18.20 5.40 L 18.20 18.60 A 3.20 3.20 0 0 1 15.00 21.80 L 9.00 21.80 A 3.20 3.20 0 0 1 5.80 18.60 L 5.80 5.40 A 3.20 3.20 0 0 1 9.00 2.20 Z',
          fill: 'url(#gicon-smartphone-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-smartphone-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-smartphone-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.00 2.20 L 15.00 2.20 A 3.20 3.20 0 0 1 18.20 5.40 L 18.20 18.60 A 3.20 3.20 0 0 1 15.00 21.80 L 9.00 21.80 A 3.20 3.20 0 0 1 5.80 18.60 L 5.80 5.40 A 3.20 3.20 0 0 1 9.00 2.20 Z',
              fill: 'url(#gicon-smartphone-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.30 3.80 L 14.70 3.80 A 2.10 2.10 0 0 1 16.80 5.90 L 16.80 18.10 A 2.10 2.10 0 0 1 14.70 20.20 L 9.30 20.20 A 2.10 2.10 0 0 1 7.20 18.10 L 7.20 5.90 A 2.10 2.10 0 0 1 9.30 3.80 Z',
      fill: 'url(#gicon-smartphone-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.30 3.80 L 14.70 3.80 A 2.10 2.10 0 0 1 16.80 5.90 L 16.80 18.10 A 2.10 2.10 0 0 1 14.70 20.20 L 9.30 20.20 A 2.10 2.10 0 0 1 7.20 18.10 L 7.20 5.90 A 2.10 2.10 0 0 1 9.30 3.80 Z M 9.30 4.55 A 1.35 1.35 0 0 0 7.95 5.90 L 7.95 18.10 A 1.35 1.35 0 0 0 9.30 19.45 L 14.70 19.45 A 1.35 1.35 0 0 0 16.05 18.10 L 16.05 5.90 A 1.35 1.35 0 0 0 14.70 4.55 Z',
      fill: 'url(#gicon-smartphone-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.65 4.90 L 13.35 4.90 A 0.65 0.65 0 0 1 14.00 5.55 L 14.00 5.55 A 0.65 0.65 0 0 1 13.35 6.20 L 10.65 6.20 A 0.65 0.65 0 0 1 10.00 5.55 L 10.00 5.55 A 0.65 0.65 0 0 1 10.65 4.90 Z M 11.00 18.20 A 1.00 1.00 0 1 1 13.00 18.20 A 1.00 1.00 0 1 1 11.00 18.20 Z',
      fill: 'url(#gicon-smartphone-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
