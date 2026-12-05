import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'baby',
  name: 'Baby',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-baby-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-baby-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.60 12.60 A 8.40 8.40 0 1 1 20.40 12.60 A 8.40 8.40 0 1 1 3.60 12.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-baby-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.60 12.60 A 8.40 8.40 0 1 1 20.40 12.60 A 8.40 8.40 0 1 1 3.60 12.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baby-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baby-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baby-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baby-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-baby-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 1.40 12.60 A 2.20 2.20 0 1 1 5.80 12.60 A 2.20 2.20 0 1 1 1.40 12.60 Z M 18.20 12.60 A 2.20 2.20 0 1 1 22.60 12.60 A 2.20 2.20 0 1 1 18.20 12.60 Z M 4.20 13.20 A 8.40 8.40 0 1 1 21.00 13.20 A 8.40 8.40 0 1 1 4.20 13.20 Z',
          fill: 'url(#gicon-baby-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-baby-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-baby-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 1.40 12.60 A 2.20 2.20 0 1 1 5.80 12.60 A 2.20 2.20 0 1 1 1.40 12.60 Z M 18.20 12.60 A 2.20 2.20 0 1 1 22.60 12.60 A 2.20 2.20 0 1 1 18.20 12.60 Z M 4.20 13.20 A 8.40 8.40 0 1 1 21.00 13.20 A 8.40 8.40 0 1 1 4.20 13.20 Z',
              fill: 'url(#gicon-baby-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.60 12.60 A 8.40 8.40 0 1 1 20.40 12.60 A 8.40 8.40 0 1 1 3.60 12.60 Z',
      fill: 'url(#gicon-baby-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.60 12.60 A 8.40 8.40 0 1 1 20.40 12.60 A 8.40 8.40 0 1 1 3.60 12.60 Z M 4.35 12.60 A 7.65 7.65 0 1 0 19.65 12.60 A 7.65 7.65 0 1 0 4.35 12.60 Z',
      fill: 'url(#gicon-baby-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.02 6.80 A 2.98 2.98 0 1 1 14.80 7.82 A 0.78 0.78 0 0 1 13.33 7.29 A 1.42 1.42 0 1 0 10.58 6.80 A 0.78 0.78 0 0 1 9.02 6.80 Z M 7.85 12.20 A 1.15 1.15 0 1 1 10.15 12.20 A 1.15 1.15 0 1 1 7.85 12.20 Z M 13.85 12.20 A 1.15 1.15 0 1 1 16.15 12.20 A 1.15 1.15 0 1 1 13.85 12.20 Z M 14.92 15.38 A 3.15 3.15 0 0 1 9.08 15.38 A 0.75 0.75 0 0 1 10.47 14.82 A 1.65 1.65 0 0 0 13.53 14.82 A 0.75 0.75 0 0 1 14.92 15.38 Z',
      fill: 'url(#gicon-baby-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
