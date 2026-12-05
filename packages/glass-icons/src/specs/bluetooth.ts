import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bluetooth',
  name: 'Bluetooth',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bluetooth-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bluetooth-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.80 3.00 L 12.20 3.00 A 6.40 6.40 0 0 1 18.60 9.40 L 18.60 14.60 A 6.40 6.40 0 0 1 12.20 21.00 L 11.80 21.00 A 6.40 6.40 0 0 1 5.40 14.60 L 5.40 9.40 A 6.40 6.40 0 0 1 11.80 3.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bluetooth-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.80 3.00 L 12.20 3.00 A 6.40 6.40 0 0 1 18.60 9.40 L 18.60 14.60 A 6.40 6.40 0 0 1 12.20 21.00 L 11.80 21.00 A 6.40 6.40 0 0 1 5.40 14.60 L 5.40 9.40 A 6.40 6.40 0 0 1 11.80 3.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bluetooth-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.7,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bluetooth-glass-g0',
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
      id: 'gicon-bluetooth-glass-r0',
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
      id: 'gicon-bluetooth-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bluetooth-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.45 3.70 L 12.85 3.70 A 6.40 6.40 0 0 1 19.25 10.10 L 19.25 15.30 A 6.40 6.40 0 0 1 12.85 21.70 L 12.45 21.70 A 6.40 6.40 0 0 1 6.05 15.30 L 6.05 10.10 A 6.40 6.40 0 0 1 12.45 3.70 Z',
          fill: 'url(#gicon-bluetooth-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bluetooth-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bluetooth-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.45 3.70 L 12.85 3.70 A 6.40 6.40 0 0 1 19.25 10.10 L 19.25 15.30 A 6.40 6.40 0 0 1 12.85 21.70 L 12.45 21.70 A 6.40 6.40 0 0 1 6.05 15.30 L 6.05 10.10 A 6.40 6.40 0 0 1 12.45 3.70 Z',
              fill: 'url(#gicon-bluetooth-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.80 3.00 L 12.20 3.00 A 6.40 6.40 0 0 1 18.60 9.40 L 18.60 14.60 A 6.40 6.40 0 0 1 12.20 21.00 L 11.80 21.00 A 6.40 6.40 0 0 1 5.40 14.60 L 5.40 9.40 A 6.40 6.40 0 0 1 11.80 3.00 Z',
      fill: 'url(#gicon-bluetooth-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.80 3.00 L 12.20 3.00 A 6.40 6.40 0 0 1 18.60 9.40 L 18.60 14.60 A 6.40 6.40 0 0 1 12.20 21.00 L 11.80 21.00 A 6.40 6.40 0 0 1 5.40 14.60 L 5.40 9.40 A 6.40 6.40 0 0 1 11.80 3.00 Z M 11.80 3.75 A 5.65 5.65 0 0 0 6.15 9.40 L 6.15 14.60 A 5.65 5.65 0 0 0 11.80 20.25 L 12.20 20.25 A 5.65 5.65 0 0 0 17.85 14.60 L 17.85 9.40 A 5.65 5.65 0 0 0 12.20 3.75 Z',
      fill: 'url(#gicon-bluetooth-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.83 13.97 L 14.09 9.30 L 12.38 8.04 L 12.38 15.96 L 14.09 14.70 L 7.83 10.03 A 0.78 0.78 0 0 1 8.77 8.77 L 16.71 14.70 L 12.06 18.13 L 10.82 17.50 L 10.82 6.50 L 12.06 5.87 L 16.71 9.30 L 8.77 15.23 A 0.78 0.78 0 0 1 7.83 13.97 Z',
      fill: 'url(#gicon-bluetooth-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
