import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'basketball',
  name: 'Basketball',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-basketball-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-basketball-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-basketball-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-basketball-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-basketball-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-basketball-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-basketball-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-basketball-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 12.60 A 9.00 9.00 0 1 1 21.60 12.60 A 9.00 9.00 0 1 1 3.60 12.60 Z',
          fill: 'url(#gicon-basketball-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-basketball-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-basketball-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 12.60 A 9.00 9.00 0 1 1 21.60 12.60 A 9.00 9.00 0 1 1 3.60 12.60 Z',
              fill: 'url(#gicon-basketball-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
      fill: 'url(#gicon-basketball-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z M 3.75 12.00 A 8.25 8.25 0 1 0 20.25 12.00 A 8.25 8.25 0 1 0 3.75 12.00 Z',
      fill: 'url(#gicon-basketball-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.90 11.30 L 20.10 11.30 A 0.70 0.70 0 0 1 20.80 12.00 L 20.80 12.00 A 0.70 0.70 0 0 1 20.10 12.70 L 3.90 12.70 A 0.70 0.70 0 0 1 3.20 12.00 L 3.20 12.00 A 0.70 0.70 0 0 1 3.90 11.30 Z M 12.00 3.20 L 12.00 3.20 A 0.70 0.70 0 0 1 12.70 3.90 L 12.70 20.10 A 0.70 0.70 0 0 1 12.00 20.80 L 12.00 20.80 A 0.70 0.70 0 0 1 11.30 20.10 L 11.30 3.90 A 0.70 0.70 0 0 1 12.00 3.20 Z M 7.88 5.29 A 8.30 8.30 0 0 1 7.88 18.71 A 0.70 0.70 0 0 1 7.06 17.58 A 6.90 6.90 0 0 0 7.06 6.42 A 0.70 0.70 0 0 1 7.88 5.29 Z M 16.12 18.71 A 8.30 8.30 0 0 1 16.12 5.29 A 0.70 0.70 0 0 1 16.94 6.42 A 6.90 6.90 0 0 0 16.94 17.58 A 0.70 0.70 0 0 1 16.12 18.71 Z',
      fill: 'url(#gicon-basketball-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
