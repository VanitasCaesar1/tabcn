import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wallet-cards',
  name: 'Wallet cards',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wallet-cards-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wallet-cards-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 7.40 L 17.20 7.40 A 3.40 3.40 0 0 1 20.60 10.80 L 20.60 17.60 A 3.40 3.40 0 0 1 17.20 21.00 L 6.00 21.00 A 3.40 3.40 0 0 1 2.60 17.60 L 2.60 10.80 A 3.40 3.40 0 0 1 6.00 7.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wallet-cards-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 7.40 L 17.20 7.40 A 3.40 3.40 0 0 1 20.60 10.80 L 20.60 17.60 A 3.40 3.40 0 0 1 17.20 21.00 L 6.00 21.00 A 3.40 3.40 0 0 1 2.60 17.60 L 2.60 10.80 A 3.40 3.40 0 0 1 6.00 7.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-cards-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-cards-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-cards-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 15.83,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-cards-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.2,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wallet-cards-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.78 9.09 Q 4.20 7.60 5.69 7.03 L 15.71 3.17 Q 17.20 2.60 17.78 4.09 L 19.02 7.31 Q 19.60 8.80 18.11 9.37 L 8.09 13.23 Q 6.60 13.80 6.02 12.31 Z M 6.60 8.20 L 17.60 8.20 A 3.40 3.40 0 0 1 21.00 11.60 L 21.00 18.20 A 3.40 3.40 0 0 1 17.60 21.60 L 6.60 21.60 A 3.40 3.40 0 0 1 3.20 18.20 L 3.20 11.60 A 3.40 3.40 0 0 1 6.60 8.20 Z',
          fill: 'url(#gicon-wallet-cards-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wallet-cards-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wallet-cards-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.78 9.09 Q 4.20 7.60 5.69 7.03 L 15.71 3.17 Q 17.20 2.60 17.78 4.09 L 19.02 7.31 Q 19.60 8.80 18.11 9.37 L 8.09 13.23 Q 6.60 13.80 6.02 12.31 Z M 6.60 8.20 L 17.60 8.20 A 3.40 3.40 0 0 1 21.00 11.60 L 21.00 18.20 A 3.40 3.40 0 0 1 17.60 21.60 L 6.60 21.60 A 3.40 3.40 0 0 1 3.20 18.20 L 3.20 11.60 A 3.40 3.40 0 0 1 6.60 8.20 Z',
              fill: 'url(#gicon-wallet-cards-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 7.40 L 17.20 7.40 A 3.40 3.40 0 0 1 20.60 10.80 L 20.60 17.60 A 3.40 3.40 0 0 1 17.20 21.00 L 6.00 21.00 A 3.40 3.40 0 0 1 2.60 17.60 L 2.60 10.80 A 3.40 3.40 0 0 1 6.00 7.40 Z',
      fill: 'url(#gicon-wallet-cards-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 7.40 L 17.20 7.40 A 3.40 3.40 0 0 1 20.60 10.80 L 20.60 17.60 A 3.40 3.40 0 0 1 17.20 21.00 L 6.00 21.00 A 3.40 3.40 0 0 1 2.60 17.60 L 2.60 10.80 A 3.40 3.40 0 0 1 6.00 7.40 Z M 6.00 8.15 A 2.65 2.65 0 0 0 3.35 10.80 L 3.35 17.60 A 2.65 2.65 0 0 0 6.00 20.25 L 17.20 20.25 A 2.65 2.65 0 0 0 19.85 17.60 L 19.85 10.80 A 2.65 2.65 0 0 0 17.20 8.15 Z',
      fill: 'url(#gicon-wallet-cards-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.00 12.20 L 19.80 12.20 A 1.80 1.80 0 0 1 21.60 14.00 L 21.60 14.40 A 1.80 1.80 0 0 1 19.80 16.20 L 18.00 16.20 A 1.80 1.80 0 0 1 16.20 14.40 L 16.20 14.00 A 1.80 1.80 0 0 1 18.00 12.20 Z',
      fill: 'url(#gicon-wallet-cards-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
