import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'receipt-text',
  name: 'Receipt text',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-receipt-text-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-receipt-text-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.20 5.00 Q 4.20 2.60 6.60 2.60 L 17.40 2.60 Q 19.80 2.60 19.80 5.00 L 19.80 20.30 Q 19.80 21.00 19.27 20.55 L 17.73 19.25 Q 17.20 18.80 16.67 19.25 L 15.13 20.55 Q 14.60 21.00 14.07 20.55 L 12.53 19.25 Q 12.00 18.80 11.47 19.25 L 9.93 20.55 Q 9.40 21.00 8.87 20.55 L 7.33 19.25 Q 6.80 18.80 6.27 19.25 L 4.73 20.55 Q 4.20 21.00 4.20 20.30 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-receipt-text-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.20 5.00 Q 4.20 2.60 6.60 2.60 L 17.40 2.60 Q 19.80 2.60 19.80 5.00 L 19.80 20.30 Q 19.80 21.00 19.27 20.55 L 17.73 19.25 Q 17.20 18.80 16.67 19.25 L 15.13 20.55 Q 14.60 21.00 14.07 20.55 L 12.53 19.25 Q 12.00 18.80 11.47 19.25 L 9.93 20.55 Q 9.40 21.00 8.87 20.55 L 7.33 19.25 Q 6.80 18.80 6.27 19.25 L 4.73 20.55 Q 4.20 21.00 4.20 20.30 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-receipt-text-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-receipt-text-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-receipt-text-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14.01,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-receipt-text-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-receipt-text-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.10 5.90 Q 5.10 3.50 7.50 3.50 L 18.30 3.50 Q 20.70 3.50 20.70 5.90 L 20.70 21.20 Q 20.70 21.90 20.17 21.45 L 18.63 20.15 Q 18.10 19.70 17.57 20.15 L 16.03 21.45 Q 15.50 21.90 14.97 21.45 L 13.43 20.15 Q 12.90 19.70 12.37 20.15 L 10.83 21.45 Q 10.30 21.90 9.77 21.45 L 8.23 20.15 Q 7.70 19.70 7.17 20.15 L 5.63 21.45 Q 5.10 21.90 5.10 21.20 Z',
          fill: 'url(#gicon-receipt-text-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-receipt-text-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-receipt-text-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.10 5.90 Q 5.10 3.50 7.50 3.50 L 18.30 3.50 Q 20.70 3.50 20.70 5.90 L 20.70 21.20 Q 20.70 21.90 20.17 21.45 L 18.63 20.15 Q 18.10 19.70 17.57 20.15 L 16.03 21.45 Q 15.50 21.90 14.97 21.45 L 13.43 20.15 Q 12.90 19.70 12.37 20.15 L 10.83 21.45 Q 10.30 21.90 9.77 21.45 L 8.23 20.15 Q 7.70 19.70 7.17 20.15 L 5.63 21.45 Q 5.10 21.90 5.10 21.20 Z',
              fill: 'url(#gicon-receipt-text-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.20 5.00 Q 4.20 2.60 6.60 2.60 L 17.40 2.60 Q 19.80 2.60 19.80 5.00 L 19.80 20.30 Q 19.80 21.00 19.27 20.55 L 17.73 19.25 Q 17.20 18.80 16.67 19.25 L 15.13 20.55 Q 14.60 21.00 14.07 20.55 L 12.53 19.25 Q 12.00 18.80 11.47 19.25 L 9.93 20.55 Q 9.40 21.00 8.87 20.55 L 7.33 19.25 Q 6.80 18.80 6.27 19.25 L 4.73 20.55 Q 4.20 21.00 4.20 20.30 Z',
      fill: 'url(#gicon-receipt-text-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.20 5.00 Q 4.20 2.60 6.60 2.60 L 17.40 2.60 Q 19.80 2.60 19.80 5.00 L 19.80 20.30 Q 19.80 21.00 19.27 20.55 L 17.73 19.25 Q 17.20 18.80 16.67 19.25 L 15.13 20.55 Q 14.60 21.00 14.07 20.55 L 12.53 19.25 Q 12.00 18.80 11.47 19.25 L 9.93 20.55 Q 9.40 21.00 8.87 20.55 L 7.33 19.25 Q 6.80 18.80 6.27 19.25 L 4.73 20.55 Q 4.20 21.00 4.20 20.30 Z M 4.95 19.03 Q 4.95 19.38 5.22 19.16 L 6.53 18.04 Q 6.80 17.82 7.07 18.04 L 9.13 19.79 Q 9.40 20.02 9.67 19.79 L 11.73 18.04 Q 12.00 17.82 12.27 18.04 L 14.33 19.79 Q 14.60 20.02 14.87 19.79 L 16.93 18.04 Q 17.20 17.82 17.47 18.04 L 18.78 19.16 Q 19.05 19.38 19.05 19.03 L 19.05 5.22 Q 19.05 3.35 17.18 3.35 L 6.83 3.35 Q 4.95 3.35 4.95 5.23 Z',
      fill: 'url(#gicon-receipt-text-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.30 6.80 L 15.70 6.80 A 0.90 0.90 0 0 1 16.60 7.70 L 16.60 7.70 A 0.90 0.90 0 0 1 15.70 8.60 L 8.30 8.60 A 0.90 0.90 0 0 1 7.40 7.70 L 7.40 7.70 A 0.90 0.90 0 0 1 8.30 6.80 Z M 8.30 10.40 L 15.70 10.40 A 0.90 0.90 0 0 1 16.60 11.30 L 16.60 11.30 A 0.90 0.90 0 0 1 15.70 12.20 L 8.30 12.20 A 0.90 0.90 0 0 1 7.40 11.30 L 7.40 11.30 A 0.90 0.90 0 0 1 8.30 10.40 Z M 8.30 14.00 L 12.50 14.00 A 0.90 0.90 0 0 1 13.40 14.90 L 13.40 14.90 A 0.90 0.90 0 0 1 12.50 15.80 L 8.30 15.80 A 0.90 0.90 0 0 1 7.40 14.90 L 7.40 14.90 A 0.90 0.90 0 0 1 8.30 14.00 Z',
      fill: 'url(#gicon-receipt-text-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
