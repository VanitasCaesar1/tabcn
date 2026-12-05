import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'barcode',
  name: 'Barcode',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-barcode-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-barcode-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 5.40 L 17.00 5.40 A 3.20 3.20 0 0 1 20.20 8.60 L 20.20 16.00 A 3.20 3.20 0 0 1 17.00 19.20 L 5.40 19.20 A 3.20 3.20 0 0 1 2.20 16.00 L 2.20 8.60 A 3.20 3.20 0 0 1 5.40 5.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-barcode-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 5.40 L 17.00 5.40 A 3.20 3.20 0 0 1 20.20 8.60 L 20.20 16.00 A 3.20 3.20 0 0 1 17.00 19.20 L 5.40 19.20 A 3.20 3.20 0 0 1 2.20 16.00 L 2.20 8.60 A 3.20 3.20 0 0 1 5.40 5.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-barcode-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-barcode-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-barcode-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.96,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-barcode-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-barcode-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.00 3.80 L 18.60 3.80 A 3.20 3.20 0 0 1 21.80 7.00 L 21.80 14.40 A 3.20 3.20 0 0 1 18.60 17.60 L 7.00 17.60 A 3.20 3.20 0 0 1 3.80 14.40 L 3.80 7.00 A 3.20 3.20 0 0 1 7.00 3.80 Z',
          fill: 'url(#gicon-barcode-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-barcode-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-barcode-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.00 3.80 L 18.60 3.80 A 3.20 3.20 0 0 1 21.80 7.00 L 21.80 14.40 A 3.20 3.20 0 0 1 18.60 17.60 L 7.00 17.60 A 3.20 3.20 0 0 1 3.80 14.40 L 3.80 7.00 A 3.20 3.20 0 0 1 7.00 3.80 Z',
              fill: 'url(#gicon-barcode-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 5.40 L 17.00 5.40 A 3.20 3.20 0 0 1 20.20 8.60 L 20.20 16.00 A 3.20 3.20 0 0 1 17.00 19.20 L 5.40 19.20 A 3.20 3.20 0 0 1 2.20 16.00 L 2.20 8.60 A 3.20 3.20 0 0 1 5.40 5.40 Z',
      fill: 'url(#gicon-barcode-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 5.40 L 17.00 5.40 A 3.20 3.20 0 0 1 20.20 8.60 L 20.20 16.00 A 3.20 3.20 0 0 1 17.00 19.20 L 5.40 19.20 A 3.20 3.20 0 0 1 2.20 16.00 L 2.20 8.60 A 3.20 3.20 0 0 1 5.40 5.40 Z M 5.40 6.15 A 2.45 2.45 0 0 0 2.95 8.60 L 2.95 16.00 A 2.45 2.45 0 0 0 5.40 18.45 L 17.00 18.45 A 2.45 2.45 0 0 0 19.45 16.00 L 19.45 8.60 A 2.45 2.45 0 0 0 17.00 6.15 Z',
      fill: 'url(#gicon-barcode-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 8.20 L 5.40 8.20 A 0.80 0.80 0 0 1 6.20 9.00 L 6.20 15.60 A 0.80 0.80 0 0 1 5.40 16.40 L 5.40 16.40 A 0.80 0.80 0 0 1 4.60 15.60 L 4.60 9.00 A 0.80 0.80 0 0 1 5.40 8.20 Z M 8.30 8.20 L 8.90 8.20 A 0.90 0.90 0 0 1 9.80 9.10 L 9.80 15.50 A 0.90 0.90 0 0 1 8.90 16.40 L 8.30 16.40 A 0.90 0.90 0 0 1 7.40 15.50 L 7.40 9.10 A 0.90 0.90 0 0 1 8.30 8.20 Z M 11.60 8.20 L 11.60 8.20 A 0.60 0.60 0 0 1 12.20 8.80 L 12.20 15.80 A 0.60 0.60 0 0 1 11.60 16.40 L 11.60 16.40 A 0.60 0.60 0 0 1 11.00 15.80 L 11.00 8.80 A 0.60 0.60 0 0 1 11.60 8.20 Z M 14.30 8.20 L 14.90 8.20 A 0.90 0.90 0 0 1 15.80 9.10 L 15.80 15.50 A 0.90 0.90 0 0 1 14.90 16.40 L 14.30 16.40 A 0.90 0.90 0 0 1 13.40 15.50 L 13.40 9.10 A 0.90 0.90 0 0 1 14.30 8.20 Z M 17.70 8.20 L 17.70 8.20 A 0.70 0.70 0 0 1 18.40 8.90 L 18.40 15.70 A 0.70 0.70 0 0 1 17.70 16.40 L 17.70 16.40 A 0.70 0.70 0 0 1 17.00 15.70 L 17.00 8.90 A 0.70 0.70 0 0 1 17.70 8.20 Z',
      fill: 'url(#gicon-barcode-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
