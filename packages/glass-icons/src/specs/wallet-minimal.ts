import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wallet-minimal',
  name: 'Wallet minimal',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wallet-minimal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wallet-minimal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 7.00 L 17.80 7.00 A 3.20 3.20 0 0 1 21.00 10.20 L 21.00 17.20 A 3.20 3.20 0 0 1 17.80 20.40 L 5.80 20.40 A 3.20 3.20 0 0 1 2.60 17.20 L 2.60 10.20 A 3.20 3.20 0 0 1 5.80 7.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wallet-minimal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 7.00 L 17.80 7.00 A 3.20 3.20 0 0 1 21.00 10.20 L 21.00 17.20 A 3.20 3.20 0 0 1 17.80 20.40 L 5.80 20.40 A 3.20 3.20 0 0 1 2.60 17.20 L 2.60 10.20 A 3.20 3.20 0 0 1 5.80 7.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-minimal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-minimal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-minimal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 15.31,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-minimal-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12,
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
      mask: 'url(#gicon-wallet-minimal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 7.80 Q 3.60 5.80 5.57 5.46 L 16.63 3.54 Q 18.60 3.20 18.60 5.20 L 18.60 9.40 Q 18.60 10.60 17.40 10.60 L 4.80 10.60 Q 3.60 10.60 3.60 9.40 Z M 6.40 7.60 L 18.40 7.60 A 3.20 3.20 0 0 1 21.60 10.80 L 21.60 17.80 A 3.20 3.20 0 0 1 18.40 21.00 L 6.40 21.00 A 3.20 3.20 0 0 1 3.20 17.80 L 3.20 10.80 A 3.20 3.20 0 0 1 6.40 7.60 Z',
          fill: 'url(#gicon-wallet-minimal-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wallet-minimal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wallet-minimal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 7.80 Q 3.60 5.80 5.57 5.46 L 16.63 3.54 Q 18.60 3.20 18.60 5.20 L 18.60 9.40 Q 18.60 10.60 17.40 10.60 L 4.80 10.60 Q 3.60 10.60 3.60 9.40 Z M 6.40 7.60 L 18.40 7.60 A 3.20 3.20 0 0 1 21.60 10.80 L 21.60 17.80 A 3.20 3.20 0 0 1 18.40 21.00 L 6.40 21.00 A 3.20 3.20 0 0 1 3.20 17.80 L 3.20 10.80 A 3.20 3.20 0 0 1 6.40 7.60 Z',
              fill: 'url(#gicon-wallet-minimal-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 7.00 L 17.80 7.00 A 3.20 3.20 0 0 1 21.00 10.20 L 21.00 17.20 A 3.20 3.20 0 0 1 17.80 20.40 L 5.80 20.40 A 3.20 3.20 0 0 1 2.60 17.20 L 2.60 10.20 A 3.20 3.20 0 0 1 5.80 7.00 Z',
      fill: 'url(#gicon-wallet-minimal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 7.00 L 17.80 7.00 A 3.20 3.20 0 0 1 21.00 10.20 L 21.00 17.20 A 3.20 3.20 0 0 1 17.80 20.40 L 5.80 20.40 A 3.20 3.20 0 0 1 2.60 17.20 L 2.60 10.20 A 3.20 3.20 0 0 1 5.80 7.00 Z M 5.80 7.75 A 2.45 2.45 0 0 0 3.35 10.20 L 3.35 17.20 A 2.45 2.45 0 0 0 5.80 19.65 L 17.80 19.65 A 2.45 2.45 0 0 0 20.25 17.20 L 20.25 10.20 A 2.45 2.45 0 0 0 17.80 7.75 Z',
      fill: 'url(#gicon-wallet-minimal-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.50 12.00 L 19.50 12.00 A 1.70 1.70 0 0 1 21.20 13.70 L 21.20 13.70 A 1.70 1.70 0 0 1 19.50 15.40 L 16.50 15.40 A 1.70 1.70 0 0 1 14.80 13.70 L 14.80 13.70 A 1.70 1.70 0 0 1 16.50 12.00 Z',
      fill: 'url(#gicon-wallet-minimal-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
