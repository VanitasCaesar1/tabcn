import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'candy',
  name: 'Candy',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-candy-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-candy-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 12.00 A 5.60 5.60 0 1 1 17.60 12.00 A 5.60 5.60 0 1 1 6.40 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-candy-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 12.00 A 5.60 5.60 0 1 1 17.60 12.00 A 5.60 5.60 0 1 1 6.40 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-candy-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-candy-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-candy-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 13.34,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-candy-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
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
      mask: 'url(#gicon-candy-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.11 6.91 Q 14.40 6.20 15.02 5.42 L 16.78 3.18 Q 17.40 2.40 18.11 3.11 L 20.89 5.89 Q 21.60 6.60 20.82 7.22 L 18.58 8.98 Q 17.80 9.60 17.09 8.89 Z M 6.91 15.11 Q 6.20 14.40 5.42 15.02 L 3.18 16.78 Q 2.40 17.40 3.11 18.11 L 5.89 20.89 Q 6.60 21.60 7.22 20.82 L 8.98 18.58 Q 9.60 17.80 8.89 17.09 Z M 7.00 12.70 A 5.60 5.60 0 1 1 18.20 12.70 A 5.60 5.60 0 1 1 7.00 12.70 Z',
          fill: 'url(#gicon-candy-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-candy-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-candy-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 15.11 6.91 Q 14.40 6.20 15.02 5.42 L 16.78 3.18 Q 17.40 2.40 18.11 3.11 L 20.89 5.89 Q 21.60 6.60 20.82 7.22 L 18.58 8.98 Q 17.80 9.60 17.09 8.89 Z M 6.91 15.11 Q 6.20 14.40 5.42 15.02 L 3.18 16.78 Q 2.40 17.40 3.11 18.11 L 5.89 20.89 Q 6.60 21.60 7.22 20.82 L 8.98 18.58 Q 9.60 17.80 8.89 17.09 Z M 7.00 12.70 A 5.60 5.60 0 1 1 18.20 12.70 A 5.60 5.60 0 1 1 7.00 12.70 Z',
              fill: 'url(#gicon-candy-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 12.00 A 5.60 5.60 0 1 1 17.60 12.00 A 5.60 5.60 0 1 1 6.40 12.00 Z',
      fill: 'url(#gicon-candy-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 12.00 A 5.60 5.60 0 1 1 17.60 12.00 A 5.60 5.60 0 1 1 6.40 12.00 Z M 7.15 12.00 A 4.85 4.85 0 1 0 16.85 12.00 A 4.85 4.85 0 1 0 7.15 12.00 Z',
      fill: 'url(#gicon-candy-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.00 8.80 L 15.20 14.00 A 0.85 0.85 0 0 1 14.00 15.20 L 8.80 10.00 A 0.85 0.85 0 0 1 10.00 8.80 Z',
      fill: 'url(#gicon-candy-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
