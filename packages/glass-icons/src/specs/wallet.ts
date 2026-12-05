import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wallet',
  name: 'Wallet',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wallet-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wallet-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 6.80 L 16.80 6.80 A 3.40 3.40 0 0 1 20.20 10.20 L 20.20 17.00 A 3.40 3.40 0 0 1 16.80 20.40 L 5.60 20.40 A 3.40 3.40 0 0 1 2.20 17.00 L 2.20 10.20 A 3.40 3.40 0 0 1 5.60 6.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wallet-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 6.80 L 16.80 6.80 A 3.40 3.40 0 0 1 20.20 10.20 L 20.20 17.00 A 3.40 3.40 0 0 1 16.80 20.40 L 5.60 20.40 A 3.40 3.40 0 0 1 2.20 17.00 L 2.20 10.20 A 3.40 3.40 0 0 1 5.60 6.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 16.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 15.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wallet-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.55,
      x2: 0,
      y2: 14.65,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wallet-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.40 3.60 L 17.80 3.60 A 3.20 3.20 0 0 1 21.00 6.80 L 21.00 13.40 A 3.20 3.20 0 0 1 17.80 16.60 L 7.40 16.60 A 3.20 3.20 0 0 1 4.20 13.40 L 4.20 6.80 A 3.20 3.20 0 0 1 7.40 3.60 Z',
          fill: 'url(#gicon-wallet-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wallet-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wallet-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.40 3.60 L 17.80 3.60 A 3.20 3.20 0 0 1 21.00 6.80 L 21.00 13.40 A 3.20 3.20 0 0 1 17.80 16.60 L 7.40 16.60 A 3.20 3.20 0 0 1 4.20 13.40 L 4.20 6.80 A 3.20 3.20 0 0 1 7.40 3.60 Z',
              fill: 'url(#gicon-wallet-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 6.80 L 16.80 6.80 A 3.40 3.40 0 0 1 20.20 10.20 L 20.20 17.00 A 3.40 3.40 0 0 1 16.80 20.40 L 5.60 20.40 A 3.40 3.40 0 0 1 2.20 17.00 L 2.20 10.20 A 3.40 3.40 0 0 1 5.60 6.80 Z',
      fill: 'url(#gicon-wallet-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 6.80 L 16.80 6.80 A 3.40 3.40 0 0 1 20.20 10.20 L 20.20 17.00 A 3.40 3.40 0 0 1 16.80 20.40 L 5.60 20.40 A 3.40 3.40 0 0 1 2.20 17.00 L 2.20 10.20 A 3.40 3.40 0 0 1 5.60 6.80 Z M 5.60 7.55 A 2.65 2.65 0 0 0 2.95 10.20 L 2.95 17.00 A 2.65 2.65 0 0 0 5.60 19.65 L 16.80 19.65 A 2.65 2.65 0 0 0 19.45 17.00 L 19.45 10.20 A 2.65 2.65 0 0 0 16.80 7.55 Z',
      fill: 'url(#gicon-wallet-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.20 11.20 L 19.20 11.20 A 2.40 2.40 0 0 1 21.60 13.60 L 21.60 13.60 A 2.40 2.40 0 0 1 19.20 16.00 L 17.20 16.00 A 2.40 2.40 0 0 1 14.80 13.60 L 14.80 13.60 A 2.40 2.40 0 0 1 17.20 11.20 Z',
      fill: 'url(#gicon-wallet-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.35 13.60 A 1.05 1.05 0 1 1 18.45 13.60 A 1.05 1.05 0 1 1 16.35 13.60 Z',
      fill: 'url(#gicon-wallet-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
