import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'qr-code',
  name: 'QR code',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-qr-code-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-qr-code-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 4.40 L 16.20 4.40 A 3.40 3.40 0 0 1 19.60 7.80 L 19.60 18.20 A 3.40 3.40 0 0 1 16.20 21.60 L 5.80 21.60 A 3.40 3.40 0 0 1 2.40 18.20 L 2.40 7.80 A 3.40 3.40 0 0 1 5.80 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-qr-code-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 4.40 L 16.20 4.40 A 3.40 3.40 0 0 1 19.60 7.80 L 19.60 18.20 A 3.40 3.40 0 0 1 16.20 21.60 L 5.80 21.60 A 3.40 3.40 0 0 1 2.40 18.20 L 2.40 7.80 A 3.40 3.40 0 0 1 5.80 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-qr-code-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-qr-code-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-qr-code-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 15.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-qr-code-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 19.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-qr-code-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.80 2.40 L 18.20 2.40 A 3.40 3.40 0 0 1 21.60 5.80 L 21.60 16.20 A 3.40 3.40 0 0 1 18.20 19.60 L 7.80 19.60 A 3.40 3.40 0 0 1 4.40 16.20 L 4.40 5.80 A 3.40 3.40 0 0 1 7.80 2.40 Z',
          fill: 'url(#gicon-qr-code-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-qr-code-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-qr-code-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.80 2.40 L 18.20 2.40 A 3.40 3.40 0 0 1 21.60 5.80 L 21.60 16.20 A 3.40 3.40 0 0 1 18.20 19.60 L 7.80 19.60 A 3.40 3.40 0 0 1 4.40 16.20 L 4.40 5.80 A 3.40 3.40 0 0 1 7.80 2.40 Z',
              fill: 'url(#gicon-qr-code-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 4.40 L 16.20 4.40 A 3.40 3.40 0 0 1 19.60 7.80 L 19.60 18.20 A 3.40 3.40 0 0 1 16.20 21.60 L 5.80 21.60 A 3.40 3.40 0 0 1 2.40 18.20 L 2.40 7.80 A 3.40 3.40 0 0 1 5.80 4.40 Z',
      fill: 'url(#gicon-qr-code-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 4.40 L 16.20 4.40 A 3.40 3.40 0 0 1 19.60 7.80 L 19.60 18.20 A 3.40 3.40 0 0 1 16.20 21.60 L 5.80 21.60 A 3.40 3.40 0 0 1 2.40 18.20 L 2.40 7.80 A 3.40 3.40 0 0 1 5.80 4.40 Z M 5.80 5.15 A 2.65 2.65 0 0 0 3.15 7.80 L 3.15 18.20 A 2.65 2.65 0 0 0 5.80 20.85 L 16.20 20.85 A 2.65 2.65 0 0 0 18.85 18.20 L 18.85 7.80 A 2.65 2.65 0 0 0 16.20 5.15 Z',
      fill: 'url(#gicon-qr-code-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 6.80 L 8.50 6.80 A 1.20 1.20 0 0 1 9.70 8.00 L 9.70 10.50 A 1.20 1.20 0 0 1 8.50 11.70 L 6.00 11.70 A 1.20 1.20 0 0 1 4.80 10.50 L 4.80 8.00 A 1.20 1.20 0 0 1 6.00 6.80 Z M 6.45 7.80 A 0.65 0.65 0 0 0 5.80 8.45 L 5.80 10.05 A 0.65 0.65 0 0 0 6.45 10.70 L 8.05 10.70 A 0.65 0.65 0 0 0 8.70 10.05 L 8.70 8.45 A 0.65 0.65 0 0 0 8.05 7.80 Z M 6.90 8.45 L 7.60 8.45 A 0.45 0.45 0 0 1 8.05 8.90 L 8.05 9.60 A 0.45 0.45 0 0 1 7.60 10.05 L 6.90 10.05 A 0.45 0.45 0 0 1 6.45 9.60 L 6.45 8.90 A 0.45 0.45 0 0 1 6.90 8.45 Z M 13.40 6.80 L 15.90 6.80 A 1.20 1.20 0 0 1 17.10 8.00 L 17.10 10.50 A 1.20 1.20 0 0 1 15.90 11.70 L 13.40 11.70 A 1.20 1.20 0 0 1 12.20 10.50 L 12.20 8.00 A 1.20 1.20 0 0 1 13.40 6.80 Z M 13.85 7.80 A 0.65 0.65 0 0 0 13.20 8.45 L 13.20 10.05 A 0.65 0.65 0 0 0 13.85 10.70 L 15.45 10.70 A 0.65 0.65 0 0 0 16.10 10.05 L 16.10 8.45 A 0.65 0.65 0 0 0 15.45 7.80 Z M 14.30 8.45 L 15.00 8.45 A 0.45 0.45 0 0 1 15.45 8.90 L 15.45 9.60 A 0.45 0.45 0 0 1 15.00 10.05 L 14.30 10.05 A 0.45 0.45 0 0 1 13.85 9.60 L 13.85 8.90 A 0.45 0.45 0 0 1 14.30 8.45 Z M 6.00 14.20 L 8.50 14.20 A 1.20 1.20 0 0 1 9.70 15.40 L 9.70 17.90 A 1.20 1.20 0 0 1 8.50 19.10 L 6.00 19.10 A 1.20 1.20 0 0 1 4.80 17.90 L 4.80 15.40 A 1.20 1.20 0 0 1 6.00 14.20 Z M 6.45 15.20 A 0.65 0.65 0 0 0 5.80 15.85 L 5.80 17.45 A 0.65 0.65 0 0 0 6.45 18.10 L 8.05 18.10 A 0.65 0.65 0 0 0 8.70 17.45 L 8.70 15.85 A 0.65 0.65 0 0 0 8.05 15.20 Z M 6.90 15.85 L 7.60 15.85 A 0.45 0.45 0 0 1 8.05 16.30 L 8.05 17.00 A 0.45 0.45 0 0 1 7.60 17.45 L 6.90 17.45 A 0.45 0.45 0 0 1 6.45 17.00 L 6.45 16.30 A 0.45 0.45 0 0 1 6.90 15.85 Z M 12.85 14.20 L 13.65 14.20 A 0.65 0.65 0 0 1 14.30 14.85 L 14.30 15.65 A 0.65 0.65 0 0 1 13.65 16.30 L 12.85 16.30 A 0.65 0.65 0 0 1 12.20 15.65 L 12.20 14.85 A 0.65 0.65 0 0 1 12.85 14.20 Z M 15.55 16.90 L 16.35 16.90 A 0.65 0.65 0 0 1 17.00 17.55 L 17.00 18.35 A 0.65 0.65 0 0 1 16.35 19.00 L 15.55 19.00 A 0.65 0.65 0 0 1 14.90 18.35 L 14.90 17.55 A 0.65 0.65 0 0 1 15.55 16.90 Z',
      fill: 'url(#gicon-qr-code-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
