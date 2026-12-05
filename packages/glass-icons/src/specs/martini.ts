import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'martini',
  name: 'Martini',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-martini-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-martini-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.35 5.43 Q 3.40 4.40 4.80 4.40 L 19.20 4.40 Q 20.60 4.40 19.65 5.43 L 12.95 12.77 Q 12.00 13.80 11.05 12.77 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-martini-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.35 5.43 Q 3.40 4.40 4.80 4.40 L 19.20 4.40 Q 20.60 4.40 19.65 5.43 L 12.95 12.77 Q 12.00 13.80 11.05 12.77 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-martini-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-martini-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-martini-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 10.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-martini-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 12.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-martini-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.90 12.40 L 12.10 12.40 A 1.10 1.10 0 0 1 13.20 13.50 L 13.20 19.50 A 1.10 1.10 0 0 1 12.10 20.60 L 11.90 20.60 A 1.10 1.10 0 0 1 10.80 19.50 L 10.80 13.50 A 1.10 1.10 0 0 1 11.90 12.40 Z M 8.20 19.20 L 15.80 19.20 A 1.20 1.20 0 0 1 17.00 20.40 L 17.00 20.40 A 1.20 1.20 0 0 1 15.80 21.60 L 8.20 21.60 A 1.20 1.20 0 0 1 7.00 20.40 L 7.00 20.40 A 1.20 1.20 0 0 1 8.20 19.20 Z M 4.90 6.08 Q 3.95 5.05 5.35 5.05 L 19.75 5.05 Q 21.15 5.05 20.20 6.08 L 13.50 13.42 Q 12.55 14.45 11.60 13.42 Z',
          fill: 'url(#gicon-martini-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-martini-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-martini-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.90 12.40 L 12.10 12.40 A 1.10 1.10 0 0 1 13.20 13.50 L 13.20 19.50 A 1.10 1.10 0 0 1 12.10 20.60 L 11.90 20.60 A 1.10 1.10 0 0 1 10.80 19.50 L 10.80 13.50 A 1.10 1.10 0 0 1 11.90 12.40 Z M 8.20 19.20 L 15.80 19.20 A 1.20 1.20 0 0 1 17.00 20.40 L 17.00 20.40 A 1.20 1.20 0 0 1 15.80 21.60 L 8.20 21.60 A 1.20 1.20 0 0 1 7.00 20.40 L 7.00 20.40 A 1.20 1.20 0 0 1 8.20 19.20 Z M 4.90 6.08 Q 3.95 5.05 5.35 5.05 L 19.75 5.05 Q 21.15 5.05 20.20 6.08 L 13.50 13.42 Q 12.55 14.45 11.60 13.42 Z',
              fill: 'url(#gicon-martini-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.35 5.43 Q 3.40 4.40 4.80 4.40 L 19.20 4.40 Q 20.60 4.40 19.65 5.43 L 12.95 12.77 Q 12.00 13.80 11.05 12.77 Z',
      fill: 'url(#gicon-martini-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.35 5.43 Q 3.40 4.40 4.80 4.40 L 19.20 4.40 Q 20.60 4.40 19.65 5.43 L 12.95 12.77 Q 12.00 13.80 11.05 12.77 Z M 11.41 12.04 Q 12.00 12.69 12.59 12.04 L 18.31 5.80 Q 18.90 5.15 18.02 5.15 L 5.98 5.15 Q 5.10 5.15 5.69 5.80 Z',
      fill: 'url(#gicon-martini-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.65 8.22 Q 7.00 7.60 7.90 7.60 L 16.10 7.60 Q 17.00 7.60 16.35 8.22 L 12.65 11.78 Q 12.00 12.40 11.35 11.78 Z',
      fill: 'url(#gicon-martini-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
