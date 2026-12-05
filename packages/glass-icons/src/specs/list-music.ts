import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'list-music',
  name: 'List music',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-list-music-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-list-music-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.10 17.60 A 3.10 3.10 0 1 1 19.30 17.60 A 3.10 3.10 0 1 1 13.10 17.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-list-music-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.10 17.60 A 3.10 3.10 0 1 1 19.30 17.60 A 3.10 3.10 0 1 1 13.10 17.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-music-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-music-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-music-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-music-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.5,
      x2: 0,
      y2: 20.7,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-music-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.5,
      x2: 0,
      y2: 18.34,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-list-music-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.80 4.80 L 17.00 4.80 A 1.20 1.20 0 0 1 18.20 6.00 L 18.20 6.00 A 1.20 1.20 0 0 1 17.00 7.20 L 3.80 7.20 A 1.20 1.20 0 0 1 2.60 6.00 L 2.60 6.00 A 1.20 1.20 0 0 1 3.80 4.80 Z M 3.80 10.60 L 10.80 10.60 A 1.20 1.20 0 0 1 12.00 11.80 L 12.00 11.80 A 1.20 1.20 0 0 1 10.80 13.00 L 3.80 13.00 A 1.20 1.20 0 0 1 2.60 11.80 L 2.60 11.80 A 1.20 1.20 0 0 1 3.80 10.60 Z M 3.80 16.40 L 9.60 16.40 A 1.20 1.20 0 0 1 10.80 17.60 L 10.80 17.60 A 1.20 1.20 0 0 1 9.60 18.80 L 3.80 18.80 A 1.20 1.20 0 0 1 2.60 17.60 L 2.60 17.60 A 1.20 1.20 0 0 1 3.80 16.40 Z',
          fill: 'url(#gicon-list-music-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-list-music-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.10 10.00 L 19.10 10.00 A 1.10 1.10 0 0 1 20.20 11.10 L 20.20 15.10 A 1.10 1.10 0 0 1 19.10 16.20 L 19.10 16.20 A 1.10 1.10 0 0 1 18.00 15.10 L 18.00 11.10 A 1.10 1.10 0 0 1 19.10 10.00 Z M 18.00 10.30 Q 18.00 9.60 18.65 9.85 L 20.95 10.75 Q 21.60 11.00 21.60 11.70 L 21.60 12.50 Q 21.60 13.20 20.95 12.95 L 18.65 12.05 Q 18.00 11.80 18.00 11.10 Z',
          fill: 'url(#gicon-list-music-glass-b1)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-list-music-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.80 18.20 A 3.00 3.00 0 1 1 19.80 18.20 A 3.00 3.00 0 1 1 13.80 18.20 Z',
          fill: 'url(#gicon-list-music-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-list-music-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-list-music-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.80 4.80 L 17.00 4.80 A 1.20 1.20 0 0 1 18.20 6.00 L 18.20 6.00 A 1.20 1.20 0 0 1 17.00 7.20 L 3.80 7.20 A 1.20 1.20 0 0 1 2.60 6.00 L 2.60 6.00 A 1.20 1.20 0 0 1 3.80 4.80 Z M 3.80 10.60 L 10.80 10.60 A 1.20 1.20 0 0 1 12.00 11.80 L 12.00 11.80 A 1.20 1.20 0 0 1 10.80 13.00 L 3.80 13.00 A 1.20 1.20 0 0 1 2.60 11.80 L 2.60 11.80 A 1.20 1.20 0 0 1 3.80 10.60 Z M 3.80 16.40 L 9.60 16.40 A 1.20 1.20 0 0 1 10.80 17.60 L 10.80 17.60 A 1.20 1.20 0 0 1 9.60 18.80 L 3.80 18.80 A 1.20 1.20 0 0 1 2.60 17.60 L 2.60 17.60 A 1.20 1.20 0 0 1 3.80 16.40 Z',
              fill: 'url(#gicon-list-music-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 19.10 10.00 L 19.10 10.00 A 1.10 1.10 0 0 1 20.20 11.10 L 20.20 15.10 A 1.10 1.10 0 0 1 19.10 16.20 L 19.10 16.20 A 1.10 1.10 0 0 1 18.00 15.10 L 18.00 11.10 A 1.10 1.10 0 0 1 19.10 10.00 Z M 18.00 10.30 Q 18.00 9.60 18.65 9.85 L 20.95 10.75 Q 21.60 11.00 21.60 11.70 L 21.60 12.50 Q 21.60 13.20 20.95 12.95 L 18.65 12.05 Q 18.00 11.80 18.00 11.10 Z',
              fill: 'url(#gicon-list-music-glass-b1)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 13.80 18.20 A 3.00 3.00 0 1 1 19.80 18.20 A 3.00 3.00 0 1 1 13.80 18.20 Z',
              fill: 'url(#gicon-list-music-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.10 17.60 A 3.10 3.10 0 1 1 19.30 17.60 A 3.10 3.10 0 1 1 13.10 17.60 Z',
      fill: 'url(#gicon-list-music-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.10 17.60 A 3.10 3.10 0 1 1 19.30 17.60 A 3.10 3.10 0 1 1 13.10 17.60 Z M 13.85 17.60 A 2.35 2.35 0 1 0 18.55 17.60 A 2.35 2.35 0 1 0 13.85 17.60 Z',
      fill: 'url(#gicon-list-music-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
