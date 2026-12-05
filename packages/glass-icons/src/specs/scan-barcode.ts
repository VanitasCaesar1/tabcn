import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'scan-barcode',
  name: 'Scan barcode',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-scan-barcode-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-scan-barcode-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.20 6.20 L 15.80 6.20 A 2.60 2.60 0 0 1 18.40 8.80 L 18.40 15.20 A 2.60 2.60 0 0 1 15.80 17.80 L 8.20 17.80 A 2.60 2.60 0 0 1 5.60 15.20 L 5.60 8.80 A 2.60 2.60 0 0 1 8.20 6.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-scan-barcode-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.20 6.20 L 15.80 6.20 A 2.60 2.60 0 0 1 18.40 8.80 L 18.40 15.20 A 2.60 2.60 0 0 1 15.80 17.80 L 8.20 17.80 A 2.60 2.60 0 0 1 5.60 15.20 L 5.60 8.80 A 2.60 2.60 0 0 1 8.20 6.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-barcode-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-barcode-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-barcode-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-barcode-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 13.39,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-barcode-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 15.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-scan-barcode-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
          fill: 'url(#gicon-scan-barcode-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-barcode-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
          fill: 'url(#gicon-scan-barcode-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-barcode-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-scan-barcode-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
              fill: 'url(#gicon-scan-barcode-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
              fill: 'url(#gicon-scan-barcode-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.20 6.20 L 15.80 6.20 A 2.60 2.60 0 0 1 18.40 8.80 L 18.40 15.20 A 2.60 2.60 0 0 1 15.80 17.80 L 8.20 17.80 A 2.60 2.60 0 0 1 5.60 15.20 L 5.60 8.80 A 2.60 2.60 0 0 1 8.20 6.20 Z',
      fill: 'url(#gicon-scan-barcode-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 6.20 L 15.80 6.20 A 2.60 2.60 0 0 1 18.40 8.80 L 18.40 15.20 A 2.60 2.60 0 0 1 15.80 17.80 L 8.20 17.80 A 2.60 2.60 0 0 1 5.60 15.20 L 5.60 8.80 A 2.60 2.60 0 0 1 8.20 6.20 Z M 8.20 6.95 A 1.85 1.85 0 0 0 6.35 8.80 L 6.35 15.20 A 1.85 1.85 0 0 0 8.20 17.05 L 15.80 17.05 A 1.85 1.85 0 0 0 17.65 15.20 L 17.65 8.80 A 1.85 1.85 0 0 0 15.80 6.95 Z',
      fill: 'url(#gicon-scan-barcode-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.10 8.60 L 8.10 8.60 A 0.70 0.70 0 0 1 8.80 9.30 L 8.80 14.70 A 0.70 0.70 0 0 1 8.10 15.40 L 8.10 15.40 A 0.70 0.70 0 0 1 7.40 14.70 L 7.40 9.30 A 0.70 0.70 0 0 1 8.10 8.60 Z M 10.75 8.60 L 11.35 8.60 A 0.75 0.75 0 0 1 12.10 9.35 L 12.10 14.65 A 0.75 0.75 0 0 1 11.35 15.40 L 10.75 15.40 A 0.75 0.75 0 0 1 10.00 14.65 L 10.00 9.35 A 0.75 0.75 0 0 1 10.75 8.60 Z M 13.80 8.60 L 13.80 8.60 A 0.60 0.60 0 0 1 14.40 9.20 L 14.40 14.80 A 0.60 0.60 0 0 1 13.80 15.40 L 13.80 15.40 A 0.60 0.60 0 0 1 13.20 14.80 L 13.20 9.20 A 0.60 0.60 0 0 1 13.80 8.60 Z M 16.10 8.60 L 16.10 8.60 A 0.70 0.70 0 0 1 16.80 9.30 L 16.80 14.70 A 0.70 0.70 0 0 1 16.10 15.40 L 16.10 15.40 A 0.70 0.70 0 0 1 15.40 14.70 L 15.40 9.30 A 0.70 0.70 0 0 1 16.10 8.60 Z',
      fill: 'url(#gicon-scan-barcode-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
