import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'id-card',
  name: 'ID card',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-id-card-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-id-card-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 5.80 L 17.00 5.80 A 3.20 3.20 0 0 1 20.20 9.00 L 20.20 16.80 A 3.20 3.20 0 0 1 17.00 20.00 L 5.20 20.00 A 3.20 3.20 0 0 1 2.00 16.80 L 2.00 9.00 A 3.20 3.20 0 0 1 5.20 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-id-card-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 5.80 L 17.00 5.80 A 3.20 3.20 0 0 1 20.20 9.00 L 20.20 16.80 A 3.20 3.20 0 0 1 17.00 20.00 L 5.20 20.00 A 3.20 3.20 0 0 1 2.00 16.80 L 2.00 9.00 A 3.20 3.20 0 0 1 5.20 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-id-card-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-id-card-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-id-card-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 14.6,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-id-card-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-id-card-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.00 3.40 L 18.80 3.40 A 3.20 3.20 0 0 1 22.00 6.60 L 22.00 14.40 A 3.20 3.20 0 0 1 18.80 17.60 L 7.00 17.60 A 3.20 3.20 0 0 1 3.80 14.40 L 3.80 6.60 A 3.20 3.20 0 0 1 7.00 3.40 Z',
          fill: 'url(#gicon-id-card-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-id-card-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-id-card-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.00 3.40 L 18.80 3.40 A 3.20 3.20 0 0 1 22.00 6.60 L 22.00 14.40 A 3.20 3.20 0 0 1 18.80 17.60 L 7.00 17.60 A 3.20 3.20 0 0 1 3.80 14.40 L 3.80 6.60 A 3.20 3.20 0 0 1 7.00 3.40 Z',
              fill: 'url(#gicon-id-card-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 5.80 L 17.00 5.80 A 3.20 3.20 0 0 1 20.20 9.00 L 20.20 16.80 A 3.20 3.20 0 0 1 17.00 20.00 L 5.20 20.00 A 3.20 3.20 0 0 1 2.00 16.80 L 2.00 9.00 A 3.20 3.20 0 0 1 5.20 5.80 Z',
      fill: 'url(#gicon-id-card-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 5.80 L 17.00 5.80 A 3.20 3.20 0 0 1 20.20 9.00 L 20.20 16.80 A 3.20 3.20 0 0 1 17.00 20.00 L 5.20 20.00 A 3.20 3.20 0 0 1 2.00 16.80 L 2.00 9.00 A 3.20 3.20 0 0 1 5.20 5.80 Z M 5.20 6.55 A 2.45 2.45 0 0 0 2.75 9.00 L 2.75 16.80 A 2.45 2.45 0 0 0 5.20 19.25 L 17.00 19.25 A 2.45 2.45 0 0 0 19.45 16.80 L 19.45 9.00 A 2.45 2.45 0 0 0 17.00 6.55 Z',
      fill: 'url(#gicon-id-card-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.10 9.00 L 7.90 9.00 A 1.50 1.50 0 0 1 9.40 10.50 L 9.40 13.70 A 1.50 1.50 0 0 1 7.90 15.20 L 6.10 15.20 A 1.50 1.50 0 0 1 4.60 13.70 L 4.60 10.50 A 1.50 1.50 0 0 1 6.10 9.00 Z M 12.30 9.40 L 16.70 9.40 A 0.90 0.90 0 0 1 17.60 10.30 L 17.60 10.30 A 0.90 0.90 0 0 1 16.70 11.20 L 12.30 11.20 A 0.90 0.90 0 0 1 11.40 10.30 L 11.40 10.30 A 0.90 0.90 0 0 1 12.30 9.40 Z M 12.30 13.00 L 14.90 13.00 A 0.90 0.90 0 0 1 15.80 13.90 L 15.80 13.90 A 0.90 0.90 0 0 1 14.90 14.80 L 12.30 14.80 A 0.90 0.90 0 0 1 11.40 13.90 L 11.40 13.90 A 0.90 0.90 0 0 1 12.30 13.00 Z',
      fill: 'url(#gicon-id-card-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
