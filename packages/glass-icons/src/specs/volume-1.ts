import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'volume-1',
  name: 'Volume 1',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-volume-1-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-volume-1-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.80 10.30 Q 4.80 8.70 6.40 8.70 L 8.50 8.70 Q 9.20 8.70 9.76 8.29 L 14.31 4.95 Q 15.60 4.00 15.60 5.60 L 15.60 18.40 Q 15.60 20.00 14.31 19.05 L 9.76 15.71 Q 9.20 15.30 8.50 15.30 L 6.40 15.30 Q 4.80 15.30 4.80 13.70 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volume-1-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.80 10.30 Q 4.80 8.70 6.40 8.70 L 8.50 8.70 Q 9.20 8.70 9.76 8.29 L 14.31 4.95 Q 15.60 4.00 15.60 5.60 L 15.60 18.40 Q 15.60 20.00 14.31 19.05 L 9.76 15.71 Q 9.20 15.30 8.50 15.30 L 6.40 15.30 Q 4.80 15.30 4.80 13.70 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-1-glass-b0',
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
      id: 'gicon-volume-1-glass-g0',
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
      id: 'gicon-volume-1-glass-r0',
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
      id: 'gicon-volume-1-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.5,
      x2: 0,
      y2: 16.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-volume-1-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.10 8.40 L 7.30 8.40 A 2.30 2.30 0 0 1 9.60 10.70 L 9.60 13.30 A 2.30 2.30 0 0 1 7.30 15.60 L 5.10 15.60 A 2.30 2.30 0 0 1 2.80 13.30 L 2.80 10.70 A 2.30 2.30 0 0 1 5.10 8.40 Z M 5.45 11.05 Q 5.45 9.45 7.05 9.45 L 9.15 9.45 Q 9.85 9.45 10.41 9.04 L 14.96 5.70 Q 16.25 4.75 16.25 6.35 L 16.25 19.15 Q 16.25 20.75 14.96 19.80 L 10.41 16.46 Q 9.85 16.05 9.15 16.05 L 7.05 16.05 Q 5.45 16.05 5.45 14.45 Z',
          fill: 'url(#gicon-volume-1-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-volume-1-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-volume-1-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.10 8.40 L 7.30 8.40 A 2.30 2.30 0 0 1 9.60 10.70 L 9.60 13.30 A 2.30 2.30 0 0 1 7.30 15.60 L 5.10 15.60 A 2.30 2.30 0 0 1 2.80 13.30 L 2.80 10.70 A 2.30 2.30 0 0 1 5.10 8.40 Z M 5.45 11.05 Q 5.45 9.45 7.05 9.45 L 9.15 9.45 Q 9.85 9.45 10.41 9.04 L 14.96 5.70 Q 16.25 4.75 16.25 6.35 L 16.25 19.15 Q 16.25 20.75 14.96 19.80 L 10.41 16.46 Q 9.85 16.05 9.15 16.05 L 7.05 16.05 Q 5.45 16.05 5.45 14.45 Z',
              fill: 'url(#gicon-volume-1-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.80 10.30 Q 4.80 8.70 6.40 8.70 L 8.50 8.70 Q 9.20 8.70 9.76 8.29 L 14.31 4.95 Q 15.60 4.00 15.60 5.60 L 15.60 18.40 Q 15.60 20.00 14.31 19.05 L 9.76 15.71 Q 9.20 15.30 8.50 15.30 L 6.40 15.30 Q 4.80 15.30 4.80 13.70 Z',
      fill: 'url(#gicon-volume-1-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.80 10.30 Q 4.80 8.70 6.40 8.70 L 8.50 8.70 Q 9.20 8.70 9.76 8.29 L 14.31 4.95 Q 15.60 4.00 15.60 5.60 L 15.60 18.40 Q 15.60 20.00 14.31 19.05 L 9.76 15.71 Q 9.20 15.30 8.50 15.30 L 6.40 15.30 Q 4.80 15.30 4.80 13.70 Z M 5.55 13.48 Q 5.55 14.55 6.62 14.55 L 9.10 14.55 Q 9.45 14.55 9.73 14.76 L 13.98 17.88 Q 14.85 18.52 14.85 17.44 L 14.85 6.56 Q 14.85 5.48 13.98 6.12 L 9.73 9.24 Q 9.45 9.45 9.10 9.45 L 6.62 9.45 Q 5.55 9.45 5.55 10.52 Z',
      fill: 'url(#gicon-volume-1-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 19.17 8.43 A 5.05 5.05 0 0 1 19.17 15.57 A 1.05 1.05 0 0 1 17.69 14.09 A 2.95 2.95 0 0 0 17.69 9.91 A 1.05 1.05 0 0 1 19.17 8.43 Z',
      fill: 'url(#gicon-volume-1-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
