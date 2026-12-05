import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'music-2',
  name: 'Music 2',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-music-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-music-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 16.60 A 4.20 4.20 0 1 1 13.60 16.60 A 4.20 4.20 0 1 1 5.20 16.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-music-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 16.60 A 4.20 4.20 0 1 1 13.60 16.60 A 4.20 4.20 0 1 1 5.20 16.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-music-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-music-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-music-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 17.61,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-music-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.20 3.00 L 14.30 3.00 A 1.20 1.20 0 0 1 15.50 4.20 L 15.50 15.60 A 1.20 1.20 0 0 1 14.30 16.80 L 14.20 16.80 A 1.20 1.20 0 0 1 13.00 15.60 L 13.00 4.20 A 1.20 1.20 0 0 1 14.20 3.00 Z M 14.00 4.10 Q 14.00 3.00 15.01 3.43 L 18.59 4.97 Q 19.60 5.40 19.60 6.50 L 19.60 7.70 Q 19.60 8.80 18.59 8.37 L 15.01 6.83 Q 14.00 6.40 14.00 5.30 Z M 5.80 17.30 A 4.20 4.20 0 1 1 14.20 17.30 A 4.20 4.20 0 1 1 5.80 17.30 Z',
          fill: 'url(#gicon-music-2-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-music-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-music-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.20 3.00 L 14.30 3.00 A 1.20 1.20 0 0 1 15.50 4.20 L 15.50 15.60 A 1.20 1.20 0 0 1 14.30 16.80 L 14.20 16.80 A 1.20 1.20 0 0 1 13.00 15.60 L 13.00 4.20 A 1.20 1.20 0 0 1 14.20 3.00 Z M 14.00 4.10 Q 14.00 3.00 15.01 3.43 L 18.59 4.97 Q 19.60 5.40 19.60 6.50 L 19.60 7.70 Q 19.60 8.80 18.59 8.37 L 15.01 6.83 Q 14.00 6.40 14.00 5.30 Z M 5.80 17.30 A 4.20 4.20 0 1 1 14.20 17.30 A 4.20 4.20 0 1 1 5.80 17.30 Z',
              fill: 'url(#gicon-music-2-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 16.60 A 4.20 4.20 0 1 1 13.60 16.60 A 4.20 4.20 0 1 1 5.20 16.60 Z',
      fill: 'url(#gicon-music-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 16.60 A 4.20 4.20 0 1 1 13.60 16.60 A 4.20 4.20 0 1 1 5.20 16.60 Z M 5.95 16.60 A 3.45 3.45 0 1 0 12.85 16.60 A 3.45 3.45 0 1 0 5.95 16.60 Z',
      fill: 'url(#gicon-music-2-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
