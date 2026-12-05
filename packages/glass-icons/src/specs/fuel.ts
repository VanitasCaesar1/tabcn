import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'fuel',
  name: 'Fuel',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-fuel-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-fuel-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 17.40 A 2.40 2.40 0 0 1 12.40 19.80 L 6.20 19.80 A 2.40 2.40 0 0 1 3.80 17.40 L 3.80 5.80 A 2.40 2.40 0 0 1 6.20 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-fuel-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 17.40 A 2.40 2.40 0 0 1 12.40 19.80 L 6.20 19.80 A 2.40 2.40 0 0 1 3.80 17.40 L 3.80 5.80 A 2.40 2.40 0 0 1 6.20 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fuel-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fuel-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fuel-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 13.57,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fuel-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 10.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-fuel-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.40 10.50 L 18.10 10.50 L 18.10 16.70 L 18.90 16.70 L 18.90 8.17 L 16.76 6.04 A 0.90 0.90 0 0 1 18.04 4.76 L 20.70 7.43 L 20.70 18.50 L 16.30 18.50 L 16.30 12.30 L 14.40 12.30 A 0.90 0.90 0 0 1 14.40 10.50 Z M 5.20 18.80 L 14.60 18.80 A 1.00 1.00 0 0 1 15.60 19.80 L 15.60 20.00 A 1.00 1.00 0 0 1 14.60 21.00 L 5.20 21.00 A 1.00 1.00 0 0 1 4.20 20.00 L 4.20 19.80 A 1.00 1.00 0 0 1 5.20 18.80 Z M 6.80 4.00 L 13.00 4.00 A 2.40 2.40 0 0 1 15.40 6.40 L 15.40 18.00 A 2.40 2.40 0 0 1 13.00 20.40 L 6.80 20.40 A 2.40 2.40 0 0 1 4.40 18.00 L 4.40 6.40 A 2.40 2.40 0 0 1 6.80 4.00 Z',
          fill: 'url(#gicon-fuel-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-fuel-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-fuel-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.40 10.50 L 18.10 10.50 L 18.10 16.70 L 18.90 16.70 L 18.90 8.17 L 16.76 6.04 A 0.90 0.90 0 0 1 18.04 4.76 L 20.70 7.43 L 20.70 18.50 L 16.30 18.50 L 16.30 12.30 L 14.40 12.30 A 0.90 0.90 0 0 1 14.40 10.50 Z M 5.20 18.80 L 14.60 18.80 A 1.00 1.00 0 0 1 15.60 19.80 L 15.60 20.00 A 1.00 1.00 0 0 1 14.60 21.00 L 5.20 21.00 A 1.00 1.00 0 0 1 4.20 20.00 L 4.20 19.80 A 1.00 1.00 0 0 1 5.20 18.80 Z M 6.80 4.00 L 13.00 4.00 A 2.40 2.40 0 0 1 15.40 6.40 L 15.40 18.00 A 2.40 2.40 0 0 1 13.00 20.40 L 6.80 20.40 A 2.40 2.40 0 0 1 4.40 18.00 L 4.40 6.40 A 2.40 2.40 0 0 1 6.80 4.00 Z',
              fill: 'url(#gicon-fuel-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 17.40 A 2.40 2.40 0 0 1 12.40 19.80 L 6.20 19.80 A 2.40 2.40 0 0 1 3.80 17.40 L 3.80 5.80 A 2.40 2.40 0 0 1 6.20 3.40 Z',
      fill: 'url(#gicon-fuel-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 17.40 A 2.40 2.40 0 0 1 12.40 19.80 L 6.20 19.80 A 2.40 2.40 0 0 1 3.80 17.40 L 3.80 5.80 A 2.40 2.40 0 0 1 6.20 3.40 Z M 6.20 4.15 A 1.65 1.65 0 0 0 4.55 5.80 L 4.55 17.40 A 1.65 1.65 0 0 0 6.20 19.05 L 12.40 19.05 A 1.65 1.65 0 0 0 14.05 17.40 L 14.05 5.80 A 1.65 1.65 0 0 0 12.40 4.15 Z',
      fill: 'url(#gicon-fuel-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 5.80 L 11.60 5.80 A 1.20 1.20 0 0 1 12.80 7.00 L 12.80 9.00 A 1.20 1.20 0 0 1 11.60 10.20 L 7.00 10.20 A 1.20 1.20 0 0 1 5.80 9.00 L 5.80 7.00 A 1.20 1.20 0 0 1 7.00 5.80 Z',
      fill: 'url(#gicon-fuel-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
