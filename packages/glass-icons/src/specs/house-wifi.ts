import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'house-wifi',
  name: 'House wifi',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-house-wifi-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-house-wifi-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.61 3.94 Q 12.00 2.80 13.39 3.94 L 19.72 9.11 Q 20.80 10.00 20.80 11.40 L 20.80 18.20 Q 20.80 20.60 18.40 20.60 L 5.60 20.60 Q 3.20 20.60 3.20 18.20 L 3.20 11.40 Q 3.20 10.00 4.28 9.11 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-house-wifi-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.61 3.94 Q 12.00 2.80 13.39 3.94 L 19.72 9.11 Q 20.80 10.00 20.80 11.40 L 20.80 18.20 Q 20.80 20.60 18.40 20.60 L 5.60 20.60 Q 3.20 20.60 3.20 18.20 L 3.20 11.40 Q 3.20 10.00 4.28 9.11 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-wifi-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-wifi-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-wifi-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 13.84,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-wifi-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 18.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-house-wifi-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.26 4.64 Q 12.65 3.50 14.04 4.64 L 20.37 9.81 Q 21.45 10.70 21.45 12.10 L 21.45 18.90 Q 21.45 21.30 19.05 21.30 L 6.25 21.30 Q 3.85 21.30 3.85 18.90 L 3.85 12.10 Q 3.85 10.70 4.93 9.81 Z',
          fill: 'url(#gicon-house-wifi-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-house-wifi-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-house-wifi-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.26 4.64 Q 12.65 3.50 14.04 4.64 L 20.37 9.81 Q 21.45 10.70 21.45 12.10 L 21.45 18.90 Q 21.45 21.30 19.05 21.30 L 6.25 21.30 Q 3.85 21.30 3.85 18.90 L 3.85 12.10 Q 3.85 10.70 4.93 9.81 Z',
              fill: 'url(#gicon-house-wifi-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.61 3.94 Q 12.00 2.80 13.39 3.94 L 19.72 9.11 Q 20.80 10.00 20.80 11.40 L 20.80 18.20 Q 20.80 20.60 18.40 20.60 L 5.60 20.60 Q 3.20 20.60 3.20 18.20 L 3.20 11.40 Q 3.20 10.00 4.28 9.11 Z',
      fill: 'url(#gicon-house-wifi-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.61 3.94 Q 12.00 2.80 13.39 3.94 L 19.72 9.11 Q 20.80 10.00 20.80 11.40 L 20.80 18.20 Q 20.80 20.60 18.40 20.60 L 5.60 20.60 Q 3.20 20.60 3.20 18.20 L 3.20 11.40 Q 3.20 10.00 4.28 9.11 Z M 4.63 9.80 Q 3.95 10.36 3.95 11.23 L 3.95 17.98 Q 3.95 19.85 5.82 19.85 L 18.18 19.85 Q 20.05 19.85 20.05 17.98 L 20.05 11.23 Q 20.05 10.36 19.37 9.80 L 12.99 4.58 Q 12.00 3.77 11.01 4.58 Z',
      fill: 'url(#gicon-house-wifi-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.75 17.40 A 1.25 1.25 0 1 1 13.25 17.40 A 1.25 1.25 0 1 1 10.75 17.40 Z M 8.94 14.45 A 4.25 4.25 0 0 1 15.06 14.45 A 0.85 0.85 0 0 1 13.83 15.63 A 2.55 2.55 0 0 0 10.17 15.63 A 0.85 0.85 0 0 1 8.94 14.45 Z M 7.22 12.78 A 6.65 6.65 0 0 1 16.78 12.78 A 0.85 0.85 0 0 1 15.56 13.96 A 4.95 4.95 0 0 0 8.44 13.96 A 0.85 0.85 0 0 1 7.22 12.78 Z',
      fill: 'url(#gicon-house-wifi-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
