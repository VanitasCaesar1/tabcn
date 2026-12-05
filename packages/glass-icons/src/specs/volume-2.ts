import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'volume-2',
  name: 'Volume 2',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-volume-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-volume-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.74 8.26 L 12.76 5.01 Q 14.00 4.00 14.00 5.60 L 14.00 18.40 Q 14.00 20.00 12.76 18.99 L 8.74 15.74 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volume-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.74 8.26 L 12.76 5.01 Q 14.00 4.00 14.00 5.60 L 14.00 18.40 Q 14.00 20.00 12.76 18.99 L 8.74 15.74 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.75,
      x2: 0,
      y2: 20.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-2-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-volume-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.40 8.40 L 6.20 8.40 A 2.20 2.20 0 0 1 8.40 10.60 L 8.40 13.40 A 2.20 2.20 0 0 1 6.20 15.60 L 4.40 15.60 A 2.20 2.20 0 0 1 2.20 13.40 L 2.20 10.60 A 2.20 2.20 0 0 1 4.40 8.40 Z M 4.65 11.05 Q 4.65 9.45 6.25 9.45 L 8.15 9.45 Q 8.85 9.45 9.39 9.01 L 13.41 5.76 Q 14.65 4.75 14.65 6.35 L 14.65 19.15 Q 14.65 20.75 13.41 19.74 L 9.39 16.49 Q 8.85 16.05 8.15 16.05 L 6.25 16.05 Q 4.65 16.05 4.65 14.45 Z',
          fill: 'url(#gicon-volume-2-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-volume-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-volume-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.40 8.40 L 6.20 8.40 A 2.20 2.20 0 0 1 8.40 10.60 L 8.40 13.40 A 2.20 2.20 0 0 1 6.20 15.60 L 4.40 15.60 A 2.20 2.20 0 0 1 2.20 13.40 L 2.20 10.60 A 2.20 2.20 0 0 1 4.40 8.40 Z M 4.65 11.05 Q 4.65 9.45 6.25 9.45 L 8.15 9.45 Q 8.85 9.45 9.39 9.01 L 13.41 5.76 Q 14.65 4.75 14.65 6.35 L 14.65 19.15 Q 14.65 20.75 13.41 19.74 L 9.39 16.49 Q 8.85 16.05 8.15 16.05 L 6.25 16.05 Q 4.65 16.05 4.65 14.45 Z',
              fill: 'url(#gicon-volume-2-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.74 8.26 L 12.76 5.01 Q 14.00 4.00 14.00 5.60 L 14.00 18.40 Q 14.00 20.00 12.76 18.99 L 8.74 15.74 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
      fill: 'url(#gicon-volume-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.74 8.26 L 12.76 5.01 Q 14.00 4.00 14.00 5.60 L 14.00 18.40 Q 14.00 20.00 12.76 18.99 L 8.74 15.74 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z M 4.75 13.48 Q 4.75 14.55 5.83 14.55 L 8.12 14.55 Q 8.47 14.55 8.74 14.77 L 12.41 17.75 Q 13.25 18.43 13.25 17.35 L 13.25 6.65 Q 13.25 5.57 12.41 6.25 L 8.74 9.23 Q 8.47 9.45 8.12 9.45 L 5.83 9.45 Q 4.75 9.45 4.75 10.52 Z',
      fill: 'url(#gicon-volume-2-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.44 8.62 A 4.55 4.55 0 0 1 17.44 15.38 A 0.95 0.95 0 0 1 16.17 13.97 A 2.65 2.65 0 0 0 16.17 10.03 A 0.95 0.95 0 0 1 17.44 8.62 Z M 18.86 5.87 A 7.58 7.58 0 0 1 18.86 18.13 A 0.98 0.98 0 0 1 17.70 16.55 A 5.62 5.62 0 0 0 17.70 7.45 A 0.98 0.98 0 0 1 18.86 5.87 Z',
      fill: 'url(#gicon-volume-2-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
