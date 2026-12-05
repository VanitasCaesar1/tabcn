import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'archive-x',
  name: 'Archive x',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-archive-x-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-archive-x-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-archive-x-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-x-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-x-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-x-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 15.48,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-x-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.8,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-archive-x-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 3.00 L 19.80 3.00 A 1.80 1.80 0 0 1 21.60 4.80 L 21.60 6.20 A 1.80 1.80 0 0 1 19.80 8.00 L 4.20 8.00 A 1.80 1.80 0 0 1 2.40 6.20 L 2.40 4.80 A 1.80 1.80 0 0 1 4.20 3.00 Z M 7.00 7.40 L 18.00 7.40 A 2.60 2.60 0 0 1 20.60 10.00 L 20.60 18.80 A 2.60 2.60 0 0 1 18.00 21.40 L 7.00 21.40 A 2.60 2.60 0 0 1 4.40 18.80 L 4.40 10.00 A 2.60 2.60 0 0 1 7.00 7.40 Z',
          fill: 'url(#gicon-archive-x-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-archive-x-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-archive-x-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.20 3.00 L 19.80 3.00 A 1.80 1.80 0 0 1 21.60 4.80 L 21.60 6.20 A 1.80 1.80 0 0 1 19.80 8.00 L 4.20 8.00 A 1.80 1.80 0 0 1 2.40 6.20 L 2.40 4.80 A 1.80 1.80 0 0 1 4.20 3.00 Z M 7.00 7.40 L 18.00 7.40 A 2.60 2.60 0 0 1 20.60 10.00 L 20.60 18.80 A 2.60 2.60 0 0 1 18.00 21.40 L 7.00 21.40 A 2.60 2.60 0 0 1 4.40 18.80 L 4.40 10.00 A 2.60 2.60 0 0 1 7.00 7.40 Z',
              fill: 'url(#gicon-archive-x-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z',
      fill: 'url(#gicon-archive-x-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z M 6.40 7.55 A 1.85 1.85 0 0 0 4.55 9.40 L 4.55 18.20 A 1.85 1.85 0 0 0 6.40 20.05 L 17.60 20.05 A 1.85 1.85 0 0 0 19.45 18.20 L 19.45 9.40 A 1.85 1.85 0 0 0 17.60 7.55 Z',
      fill: 'url(#gicon-archive-x-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.82 12.35 Q 12.00 12.53 12.18 12.35 L 12.85 11.68 Q 13.48 11.04 14.06 11.62 L 14.18 11.74 Q 14.76 12.32 14.12 12.95 L 13.45 13.62 Q 13.27 13.80 13.45 13.98 L 14.12 14.65 Q 14.76 15.28 14.18 15.86 L 14.06 15.98 Q 13.48 16.56 12.85 15.92 L 12.18 15.25 Q 12.00 15.07 11.82 15.25 L 11.15 15.92 Q 10.52 16.56 9.94 15.98 L 9.82 15.86 Q 9.24 15.28 9.88 14.65 L 10.55 13.98 Q 10.73 13.80 10.55 13.62 L 9.88 12.95 Q 9.24 12.32 9.82 11.74 L 9.94 11.62 Q 10.52 11.04 11.15 11.68 Z',
      fill: 'url(#gicon-archive-x-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
