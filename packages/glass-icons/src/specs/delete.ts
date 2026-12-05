import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'delete',
  name: 'Delete',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-delete-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-delete-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.69 6.22 Q 7.80 4.80 9.60 4.80 L 18.00 4.80 Q 20.80 4.80 20.80 7.60 L 20.80 16.40 Q 20.80 19.20 18.00 19.20 L 9.60 19.20 Q 7.80 19.20 6.69 17.78 L 3.18 13.26 Q 2.20 12.00 3.18 10.74 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-delete-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.69 6.22 Q 7.80 4.80 9.60 4.80 L 18.00 4.80 Q 20.80 4.80 20.80 7.60 L 20.80 16.40 Q 20.80 19.20 18.00 19.20 L 9.60 19.20 Q 7.80 19.20 6.69 17.78 L 3.18 13.26 Q 2.20 12.00 3.18 10.74 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-delete-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.7,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-delete-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-delete-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.73,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-delete-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 14.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-delete-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.49 7.12 Q 8.60 5.70 10.40 5.70 L 18.80 5.70 Q 21.60 5.70 21.60 8.50 L 21.60 17.30 Q 21.60 20.10 18.80 20.10 L 10.40 20.10 Q 8.60 20.10 7.49 18.68 L 3.98 14.16 Q 3.00 12.90 3.98 11.64 Z',
          fill: 'url(#gicon-delete-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-delete-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-delete-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.49 7.12 Q 8.60 5.70 10.40 5.70 L 18.80 5.70 Q 21.60 5.70 21.60 8.50 L 21.60 17.30 Q 21.60 20.10 18.80 20.10 L 10.40 20.10 Q 8.60 20.10 7.49 18.68 L 3.98 14.16 Q 3.00 12.90 3.98 11.64 Z',
              fill: 'url(#gicon-delete-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.69 6.22 Q 7.80 4.80 9.60 4.80 L 18.00 4.80 Q 20.80 4.80 20.80 7.60 L 20.80 16.40 Q 20.80 19.20 18.00 19.20 L 9.60 19.20 Q 7.80 19.20 6.69 17.78 L 3.18 13.26 Q 2.20 12.00 3.18 10.74 Z',
      fill: 'url(#gicon-delete-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.69 6.22 Q 7.80 4.80 9.60 4.80 L 18.00 4.80 Q 20.80 4.80 20.80 7.60 L 20.80 16.40 Q 20.80 19.20 18.00 19.20 L 9.60 19.20 Q 7.80 19.20 6.69 17.78 L 3.18 13.26 Q 2.20 12.00 3.18 10.74 Z M 3.81 11.15 Q 3.15 12.00 3.81 12.85 L 7.38 17.44 Q 8.17 18.45 9.44 18.45 L 17.78 18.45 Q 20.05 18.45 20.05 16.18 L 20.05 7.82 Q 20.05 5.55 17.78 5.55 L 9.44 5.55 Q 8.17 5.55 7.38 6.56 Z',
      fill: 'url(#gicon-delete-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.62 10.69 Q 13.80 10.87 13.98 10.69 L 14.65 10.02 Q 15.21 9.45 15.72 9.96 L 15.84 10.08 Q 16.35 10.59 15.78 11.15 L 15.11 11.82 Q 14.93 12.00 15.11 12.18 L 15.78 12.85 Q 16.35 13.41 15.84 13.92 L 15.72 14.04 Q 15.21 14.55 14.65 13.98 L 13.98 13.31 Q 13.80 13.13 13.62 13.31 L 12.95 13.98 Q 12.39 14.55 11.88 14.04 L 11.76 13.92 Q 11.25 13.41 11.82 12.85 L 12.49 12.18 Q 12.67 12.00 12.49 11.82 L 11.82 11.15 Q 11.25 10.59 11.76 10.08 L 11.88 9.96 Q 12.39 9.45 12.95 10.02 Z',
      fill: 'url(#gicon-delete-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
