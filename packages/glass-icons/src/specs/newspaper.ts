import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'newspaper',
  name: 'Newspaper',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-newspaper-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-newspaper-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 3.60 L 15.80 3.60 A 2.60 2.60 0 0 1 18.40 6.20 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 6.20 A 2.60 2.60 0 0 1 5.20 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-newspaper-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 3.60 L 15.80 3.60 A 2.60 2.60 0 0 1 18.40 6.20 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 6.20 A 2.60 2.60 0 0 1 5.20 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-newspaper-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-newspaper-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-newspaper-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.14,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-newspaper-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-newspaper-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 4.00 L 18.80 4.00 A 2.80 2.80 0 0 1 21.60 6.80 L 21.60 18.40 A 2.80 2.80 0 0 1 18.80 21.20 L 7.20 21.20 A 2.80 2.80 0 0 1 4.40 18.40 L 4.40 6.80 A 2.80 2.80 0 0 1 7.20 4.00 Z',
          fill: 'url(#gicon-newspaper-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-newspaper-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-newspaper-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 4.00 L 18.80 4.00 A 2.80 2.80 0 0 1 21.60 6.80 L 21.60 18.40 A 2.80 2.80 0 0 1 18.80 21.20 L 7.20 21.20 A 2.80 2.80 0 0 1 4.40 18.40 L 4.40 6.80 A 2.80 2.80 0 0 1 7.20 4.00 Z',
              fill: 'url(#gicon-newspaper-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 3.60 L 15.80 3.60 A 2.60 2.60 0 0 1 18.40 6.20 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 6.20 A 2.60 2.60 0 0 1 5.20 3.60 Z',
      fill: 'url(#gicon-newspaper-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 3.60 L 15.80 3.60 A 2.60 2.60 0 0 1 18.40 6.20 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 6.20 A 2.60 2.60 0 0 1 5.20 3.60 Z M 5.20 4.35 A 1.85 1.85 0 0 0 3.35 6.20 L 3.35 18.00 A 1.85 1.85 0 0 0 5.20 19.85 L 15.80 19.85 A 1.85 1.85 0 0 0 17.65 18.00 L 17.65 6.20 A 1.85 1.85 0 0 0 15.80 4.35 Z',
      fill: 'url(#gicon-newspaper-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.30 6.40 L 14.70 6.40 A 1.10 1.10 0 0 1 15.80 7.50 L 15.80 9.50 A 1.10 1.10 0 0 1 14.70 10.60 L 6.30 10.60 A 1.10 1.10 0 0 1 5.20 9.50 L 5.20 7.50 A 1.10 1.10 0 0 1 6.30 6.40 Z M 6.20 12.60 L 8.80 12.60 A 1.00 1.00 0 0 1 9.80 13.60 L 9.80 16.80 A 1.00 1.00 0 0 1 8.80 17.80 L 6.20 17.80 A 1.00 1.00 0 0 1 5.20 16.80 L 5.20 13.60 A 1.00 1.00 0 0 1 6.20 12.60 Z M 12.05 12.60 L 14.95 12.60 A 0.85 0.85 0 0 1 15.80 13.45 L 15.80 13.45 A 0.85 0.85 0 0 1 14.95 14.30 L 12.05 14.30 A 0.85 0.85 0 0 1 11.20 13.45 L 11.20 13.45 A 0.85 0.85 0 0 1 12.05 12.60 Z M 12.05 16.00 L 14.95 16.00 A 0.85 0.85 0 0 1 15.80 16.85 L 15.80 16.85 A 0.85 0.85 0 0 1 14.95 17.70 L 12.05 17.70 A 0.85 0.85 0 0 1 11.20 16.85 L 11.20 16.85 A 0.85 0.85 0 0 1 12.05 16.00 Z',
      fill: 'url(#gicon-newspaper-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
