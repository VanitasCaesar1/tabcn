import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'warehouse',
  name: 'Warehouse',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-warehouse-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-warehouse-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.40 9.60 L 16.60 9.60 A 2.00 2.00 0 0 1 18.60 11.60 L 18.60 19.00 A 2.00 2.00 0 0 1 16.60 21.00 L 7.40 21.00 A 2.00 2.00 0 0 1 5.40 19.00 L 5.40 11.60 A 2.00 2.00 0 0 1 7.40 9.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-warehouse-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.40 9.60 L 16.60 9.60 A 2.00 2.00 0 0 1 18.60 11.60 L 18.60 19.00 A 2.00 2.00 0 0 1 16.60 21.00 L 7.40 21.00 A 2.00 2.00 0 0 1 5.40 19.00 L 5.40 11.60 A 2.00 2.00 0 0 1 7.40 9.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-warehouse-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-warehouse-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-warehouse-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 16.67,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-warehouse-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-warehouse-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.20 10.20 Q 2.20 8.60 3.56 7.76 L 10.46 3.54 Q 12.00 2.60 13.54 3.54 L 20.44 7.76 Q 21.80 8.60 21.80 10.20 L 21.80 18.40 Q 21.80 21.00 19.20 21.00 L 4.80 21.00 Q 2.20 21.00 2.20 18.40 Z',
          fill: 'url(#gicon-warehouse-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-warehouse-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-warehouse-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.20 10.20 Q 2.20 8.60 3.56 7.76 L 10.46 3.54 Q 12.00 2.60 13.54 3.54 L 20.44 7.76 Q 21.80 8.60 21.80 10.20 L 21.80 18.40 Q 21.80 21.00 19.20 21.00 L 4.80 21.00 Q 2.20 21.00 2.20 18.40 Z',
              fill: 'url(#gicon-warehouse-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.40 9.60 L 16.60 9.60 A 2.00 2.00 0 0 1 18.60 11.60 L 18.60 19.00 A 2.00 2.00 0 0 1 16.60 21.00 L 7.40 21.00 A 2.00 2.00 0 0 1 5.40 19.00 L 5.40 11.60 A 2.00 2.00 0 0 1 7.40 9.60 Z',
      fill: 'url(#gicon-warehouse-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 9.60 L 16.60 9.60 A 2.00 2.00 0 0 1 18.60 11.60 L 18.60 19.00 A 2.00 2.00 0 0 1 16.60 21.00 L 7.40 21.00 A 2.00 2.00 0 0 1 5.40 19.00 L 5.40 11.60 A 2.00 2.00 0 0 1 7.40 9.60 Z M 7.40 10.35 A 1.25 1.25 0 0 0 6.15 11.60 L 6.15 19.00 A 1.25 1.25 0 0 0 7.40 20.25 L 16.60 20.25 A 1.25 1.25 0 0 0 17.85 19.00 L 17.85 11.60 A 1.25 1.25 0 0 0 16.60 10.35 Z',
      fill: 'url(#gicon-warehouse-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.10 12.40 L 15.90 12.40 A 0.70 0.70 0 0 1 16.60 13.10 L 16.60 13.10 A 0.70 0.70 0 0 1 15.90 13.80 L 8.10 13.80 A 0.70 0.70 0 0 1 7.40 13.10 L 7.40 13.10 A 0.70 0.70 0 0 1 8.10 12.40 Z M 8.10 15.20 L 15.90 15.20 A 0.70 0.70 0 0 1 16.60 15.90 L 16.60 15.90 A 0.70 0.70 0 0 1 15.90 16.60 L 8.10 16.60 A 0.70 0.70 0 0 1 7.40 15.90 L 7.40 15.90 A 0.70 0.70 0 0 1 8.10 15.20 Z M 8.10 18.00 L 15.90 18.00 A 0.70 0.70 0 0 1 16.60 18.70 L 16.60 18.70 A 0.70 0.70 0 0 1 15.90 19.40 L 8.10 19.40 A 0.70 0.70 0 0 1 7.40 18.70 L 7.40 18.70 A 0.70 0.70 0 0 1 8.10 18.00 Z',
      fill: 'url(#gicon-warehouse-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
