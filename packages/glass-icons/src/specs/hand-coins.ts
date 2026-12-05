import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hand-coins',
  name: 'Hand coins',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hand-coins-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hand-coins-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 8.90 A 3.30 3.30 0 1 1 12.00 8.90 A 3.30 3.30 0 1 1 5.40 8.90 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hand-coins-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 8.90 A 3.30 3.30 0 1 1 12.00 8.90 A 3.30 3.30 0 1 1 5.40 8.90 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hand-coins-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.1,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hand-coins-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 12.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hand-coins-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 9.69,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hand-coins-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 17.80 Q 2.60 16.40 3.88 15.84 L 4.70 15.48 Q 5.80 15.00 7.00 15.00 L 13.40 15.00 Q 14.40 15.00 15.38 14.78 L 19.43 13.86 Q 20.60 13.60 21.05 14.41 L 21.15 14.59 Q 21.60 15.40 20.65 16.14 L 17.94 18.25 Q 16.20 19.60 14.00 19.60 L 8.00 19.60 Q 6.00 19.60 4.47 20.05 L 3.94 20.20 Q 2.60 20.60 2.60 19.20 Z M 13.00 7.60 A 3.00 3.00 0 1 1 19.00 7.60 A 3.00 3.00 0 1 1 13.00 7.60 Z M 6.00 9.50 A 3.30 3.30 0 1 1 12.60 9.50 A 3.30 3.30 0 1 1 6.00 9.50 Z',
          fill: 'url(#gicon-hand-coins-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hand-coins-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hand-coins-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.60 17.80 Q 2.60 16.40 3.88 15.84 L 4.70 15.48 Q 5.80 15.00 7.00 15.00 L 13.40 15.00 Q 14.40 15.00 15.38 14.78 L 19.43 13.86 Q 20.60 13.60 21.05 14.41 L 21.15 14.59 Q 21.60 15.40 20.65 16.14 L 17.94 18.25 Q 16.20 19.60 14.00 19.60 L 8.00 19.60 Q 6.00 19.60 4.47 20.05 L 3.94 20.20 Q 2.60 20.60 2.60 19.20 Z M 13.00 7.60 A 3.00 3.00 0 1 1 19.00 7.60 A 3.00 3.00 0 1 1 13.00 7.60 Z M 6.00 9.50 A 3.30 3.30 0 1 1 12.60 9.50 A 3.30 3.30 0 1 1 6.00 9.50 Z',
              fill: 'url(#gicon-hand-coins-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 8.90 A 3.30 3.30 0 1 1 12.00 8.90 A 3.30 3.30 0 1 1 5.40 8.90 Z',
      fill: 'url(#gicon-hand-coins-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 8.90 A 3.30 3.30 0 1 1 12.00 8.90 A 3.30 3.30 0 1 1 5.40 8.90 Z M 6.15 8.90 A 2.55 2.55 0 1 0 11.25 8.90 A 2.55 2.55 0 1 0 6.15 8.90 Z',
      fill: 'url(#gicon-hand-coins-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
