import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'memory-stick',
  name: 'Memory stick',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-memory-stick-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-memory-stick-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 5.80 L 18.60 5.80 A 2.20 2.20 0 0 1 20.80 8.00 L 20.80 13.40 A 2.20 2.20 0 0 1 18.60 15.60 L 5.40 15.60 A 2.20 2.20 0 0 1 3.20 13.40 L 3.20 8.00 A 2.20 2.20 0 0 1 5.40 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-memory-stick-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 5.80 L 18.60 5.80 A 2.20 2.20 0 0 1 20.80 8.00 L 20.80 13.40 A 2.20 2.20 0 0 1 18.60 15.60 L 5.40 15.60 A 2.20 2.20 0 0 1 3.20 13.40 L 3.20 8.00 A 2.20 2.20 0 0 1 5.40 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-memory-stick-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-memory-stick-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 15.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-memory-stick-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 11.88,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-memory-stick-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 13,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-memory-stick-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.10 15.20 L 5.30 15.20 A 0.70 0.70 0 0 1 6.00 15.90 L 6.00 18.10 A 0.70 0.70 0 0 1 5.30 18.80 L 5.10 18.80 A 0.70 0.70 0 0 1 4.40 18.10 L 4.40 15.90 A 0.70 0.70 0 0 1 5.10 15.20 Z M 7.70 15.20 L 7.90 15.20 A 0.70 0.70 0 0 1 8.60 15.90 L 8.60 18.10 A 0.70 0.70 0 0 1 7.90 18.80 L 7.70 18.80 A 0.70 0.70 0 0 1 7.00 18.10 L 7.00 15.90 A 0.70 0.70 0 0 1 7.70 15.20 Z M 10.30 15.20 L 10.50 15.20 A 0.70 0.70 0 0 1 11.20 15.90 L 11.20 18.10 A 0.70 0.70 0 0 1 10.50 18.80 L 10.30 18.80 A 0.70 0.70 0 0 1 9.60 18.10 L 9.60 15.90 A 0.70 0.70 0 0 1 10.30 15.20 Z M 12.90 15.20 L 13.10 15.20 A 0.70 0.70 0 0 1 13.80 15.90 L 13.80 18.10 A 0.70 0.70 0 0 1 13.10 18.80 L 12.90 18.80 A 0.70 0.70 0 0 1 12.20 18.10 L 12.20 15.90 A 0.70 0.70 0 0 1 12.90 15.20 Z M 15.50 15.20 L 15.70 15.20 A 0.70 0.70 0 0 1 16.40 15.90 L 16.40 18.10 A 0.70 0.70 0 0 1 15.70 18.80 L 15.50 18.80 A 0.70 0.70 0 0 1 14.80 18.10 L 14.80 15.90 A 0.70 0.70 0 0 1 15.50 15.20 Z M 18.10 15.20 L 18.30 15.20 A 0.70 0.70 0 0 1 19.00 15.90 L 19.00 18.10 A 0.70 0.70 0 0 1 18.30 18.80 L 18.10 18.80 A 0.70 0.70 0 0 1 17.40 18.10 L 17.40 15.90 A 0.70 0.70 0 0 1 18.10 15.20 Z M 4.60 6.60 L 19.40 6.60 A 2.20 2.20 0 0 1 21.60 8.80 L 21.60 14.20 A 2.20 2.20 0 0 1 19.40 16.40 L 4.60 16.40 A 2.20 2.20 0 0 1 2.40 14.20 L 2.40 8.80 A 2.20 2.20 0 0 1 4.60 6.60 Z',
          fill: 'url(#gicon-memory-stick-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-memory-stick-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-memory-stick-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.10 15.20 L 5.30 15.20 A 0.70 0.70 0 0 1 6.00 15.90 L 6.00 18.10 A 0.70 0.70 0 0 1 5.30 18.80 L 5.10 18.80 A 0.70 0.70 0 0 1 4.40 18.10 L 4.40 15.90 A 0.70 0.70 0 0 1 5.10 15.20 Z M 7.70 15.20 L 7.90 15.20 A 0.70 0.70 0 0 1 8.60 15.90 L 8.60 18.10 A 0.70 0.70 0 0 1 7.90 18.80 L 7.70 18.80 A 0.70 0.70 0 0 1 7.00 18.10 L 7.00 15.90 A 0.70 0.70 0 0 1 7.70 15.20 Z M 10.30 15.20 L 10.50 15.20 A 0.70 0.70 0 0 1 11.20 15.90 L 11.20 18.10 A 0.70 0.70 0 0 1 10.50 18.80 L 10.30 18.80 A 0.70 0.70 0 0 1 9.60 18.10 L 9.60 15.90 A 0.70 0.70 0 0 1 10.30 15.20 Z M 12.90 15.20 L 13.10 15.20 A 0.70 0.70 0 0 1 13.80 15.90 L 13.80 18.10 A 0.70 0.70 0 0 1 13.10 18.80 L 12.90 18.80 A 0.70 0.70 0 0 1 12.20 18.10 L 12.20 15.90 A 0.70 0.70 0 0 1 12.90 15.20 Z M 15.50 15.20 L 15.70 15.20 A 0.70 0.70 0 0 1 16.40 15.90 L 16.40 18.10 A 0.70 0.70 0 0 1 15.70 18.80 L 15.50 18.80 A 0.70 0.70 0 0 1 14.80 18.10 L 14.80 15.90 A 0.70 0.70 0 0 1 15.50 15.20 Z M 18.10 15.20 L 18.30 15.20 A 0.70 0.70 0 0 1 19.00 15.90 L 19.00 18.10 A 0.70 0.70 0 0 1 18.30 18.80 L 18.10 18.80 A 0.70 0.70 0 0 1 17.40 18.10 L 17.40 15.90 A 0.70 0.70 0 0 1 18.10 15.20 Z M 4.60 6.60 L 19.40 6.60 A 2.20 2.20 0 0 1 21.60 8.80 L 21.60 14.20 A 2.20 2.20 0 0 1 19.40 16.40 L 4.60 16.40 A 2.20 2.20 0 0 1 2.40 14.20 L 2.40 8.80 A 2.20 2.20 0 0 1 4.60 6.60 Z',
              fill: 'url(#gicon-memory-stick-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 5.80 L 18.60 5.80 A 2.20 2.20 0 0 1 20.80 8.00 L 20.80 13.40 A 2.20 2.20 0 0 1 18.60 15.60 L 5.40 15.60 A 2.20 2.20 0 0 1 3.20 13.40 L 3.20 8.00 A 2.20 2.20 0 0 1 5.40 5.80 Z',
      fill: 'url(#gicon-memory-stick-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 5.80 L 18.60 5.80 A 2.20 2.20 0 0 1 20.80 8.00 L 20.80 13.40 A 2.20 2.20 0 0 1 18.60 15.60 L 5.40 15.60 A 2.20 2.20 0 0 1 3.20 13.40 L 3.20 8.00 A 2.20 2.20 0 0 1 5.40 5.80 Z M 5.40 6.55 A 1.45 1.45 0 0 0 3.95 8.00 L 3.95 13.40 A 1.45 1.45 0 0 0 5.40 14.85 L 18.60 14.85 A 1.45 1.45 0 0 0 20.05 13.40 L 20.05 8.00 A 1.45 1.45 0 0 0 18.60 6.55 Z',
      fill: 'url(#gicon-memory-stick-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 8.20 L 7.60 8.20 A 1.00 1.00 0 0 1 8.60 9.20 L 8.60 12.00 A 1.00 1.00 0 0 1 7.60 13.00 L 6.20 13.00 A 1.00 1.00 0 0 1 5.20 12.00 L 5.20 9.20 A 1.00 1.00 0 0 1 6.20 8.20 Z M 11.30 8.20 L 12.70 8.20 A 1.00 1.00 0 0 1 13.70 9.20 L 13.70 12.00 A 1.00 1.00 0 0 1 12.70 13.00 L 11.30 13.00 A 1.00 1.00 0 0 1 10.30 12.00 L 10.30 9.20 A 1.00 1.00 0 0 1 11.30 8.20 Z M 16.40 8.20 L 17.80 8.20 A 1.00 1.00 0 0 1 18.80 9.20 L 18.80 12.00 A 1.00 1.00 0 0 1 17.80 13.00 L 16.40 13.00 A 1.00 1.00 0 0 1 15.40 12.00 L 15.40 9.20 A 1.00 1.00 0 0 1 16.40 8.20 Z',
      fill: 'url(#gicon-memory-stick-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
