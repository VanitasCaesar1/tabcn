import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'fingerprint',
  name: 'Fingerprint',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-fingerprint-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-fingerprint-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.00 3.40 L 12.00 3.40 A 7.30 7.30 0 0 1 19.30 10.70 L 19.30 13.30 A 7.30 7.30 0 0 1 12.00 20.60 L 12.00 20.60 A 7.30 7.30 0 0 1 4.70 13.30 L 4.70 10.70 A 7.30 7.30 0 0 1 12.00 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-fingerprint-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.00 3.40 L 12.00 3.40 A 7.30 7.30 0 0 1 19.30 10.70 L 19.30 13.30 A 7.30 7.30 0 0 1 12.00 20.60 L 12.00 20.60 A 7.30 7.30 0 0 1 4.70 13.30 L 4.70 10.70 A 7.30 7.30 0 0 1 12.00 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fingerprint-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fingerprint-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fingerprint-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fingerprint-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.15,
      x2: 0,
      y2: 18.15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-fingerprint-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.20 L 12.00 2.20 A 8.60 8.60 0 0 1 20.60 10.80 L 20.60 13.20 A 8.60 8.60 0 0 1 12.00 21.80 L 12.00 21.80 A 8.60 8.60 0 0 1 3.40 13.20 L 3.40 10.80 A 8.60 8.60 0 0 1 12.00 2.20 Z',
          fill: 'url(#gicon-fingerprint-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-fingerprint-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-fingerprint-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.00 2.20 L 12.00 2.20 A 8.60 8.60 0 0 1 20.60 10.80 L 20.60 13.20 A 8.60 8.60 0 0 1 12.00 21.80 L 12.00 21.80 A 8.60 8.60 0 0 1 3.40 13.20 L 3.40 10.80 A 8.60 8.60 0 0 1 12.00 2.20 Z',
              fill: 'url(#gicon-fingerprint-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.00 3.40 L 12.00 3.40 A 7.30 7.30 0 0 1 19.30 10.70 L 19.30 13.30 A 7.30 7.30 0 0 1 12.00 20.60 L 12.00 20.60 A 7.30 7.30 0 0 1 4.70 13.30 L 4.70 10.70 A 7.30 7.30 0 0 1 12.00 3.40 Z',
      fill: 'url(#gicon-fingerprint-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 3.40 L 12.00 3.40 A 7.30 7.30 0 0 1 19.30 10.70 L 19.30 13.30 A 7.30 7.30 0 0 1 12.00 20.60 L 12.00 20.60 A 7.30 7.30 0 0 1 4.70 13.30 L 4.70 10.70 A 7.30 7.30 0 0 1 12.00 3.40 Z M 12.00 4.15 A 6.55 6.55 0 0 0 5.45 10.70 L 5.45 13.30 A 6.55 6.55 0 0 0 12.00 19.85 L 12.00 19.85 A 6.55 6.55 0 0 0 18.55 13.30 L 18.55 10.70 A 6.55 6.55 0 0 0 12.00 4.15 Z',
      fill: 'url(#gicon-fingerprint-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.08 9.94 A 6.05 6.05 0 0 1 17.75 9.33 A 0.65 0.65 0 0 1 16.52 9.73 A 4.75 4.75 0 0 0 7.35 10.21 A 0.65 0.65 0 0 1 6.08 9.94 Z M 8.07 13.49 A 4.45 4.45 0 1 1 16.03 13.28 A 0.65 0.65 0 0 1 14.85 12.73 A 3.15 3.15 0 1 0 9.22 12.88 A 0.65 0.65 0 0 1 8.07 13.49 Z M 7.75 12.84 L 7.95 16.24 A 0.65 0.65 0 0 0 9.25 16.16 L 9.05 12.76 A 0.65 0.65 0 0 0 7.75 12.84 Z M 17.96 12.45 A 6.05 6.05 0 0 1 16.05 15.90 A 0.65 0.65 0 0 1 15.18 14.93 A 4.75 4.75 0 0 0 16.68 12.22 A 0.65 0.65 0 0 1 17.96 12.45 Z M 9.83 13.12 A 2.65 2.65 0 1 1 14.40 12.72 A 0.65 0.65 0 0 1 13.22 12.17 A 1.35 1.35 0 1 0 10.89 12.37 A 0.65 0.65 0 0 1 9.83 13.12 Z M 11.35 11.57 L 11.05 17.37 A 0.65 0.65 0 0 0 12.35 17.43 L 12.65 11.63 A 0.65 0.65 0 0 0 11.35 11.57 Z M 13.36 14.10 L 12.86 17.40 A 0.65 0.65 0 0 0 14.14 17.60 L 14.64 14.30 A 0.65 0.65 0 0 0 13.36 14.10 Z',
      fill: 'url(#gicon-fingerprint-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
