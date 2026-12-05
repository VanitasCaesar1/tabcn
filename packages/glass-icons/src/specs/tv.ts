import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tv',
  name: 'TV',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tv-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tv-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 7.20 L 17.40 7.20 A 2.20 2.20 0 0 1 19.60 9.40 L 19.60 15.80 A 2.20 2.20 0 0 1 17.40 18.00 L 6.60 18.00 A 2.20 2.20 0 0 1 4.40 15.80 L 4.40 9.40 A 2.20 2.20 0 0 1 6.60 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tv-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 7.20 L 17.40 7.20 A 2.20 2.20 0 0 1 19.60 9.40 L 19.60 15.80 A 2.20 2.20 0 0 1 17.40 18.00 L 6.60 18.00 A 2.20 2.20 0 0 1 4.40 15.80 L 4.40 9.40 A 2.20 2.20 0 0 1 6.60 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 0.9,
      x2: 0,
      y2: 12,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 17,
      x2: 0,
      y2: 22.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13.9,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tv-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.61 5.47 L 7.81 1.47 A 0.95 0.95 0 0 0 6.59 2.93 L 11.39 6.93 A 0.95 0.95 0 0 0 12.61 5.47 Z M 12.61 6.93 L 17.41 2.93 A 0.95 0.95 0 0 0 16.19 1.47 L 11.39 5.47 A 0.95 0.95 0 0 0 12.61 6.93 Z M 5.80 2.10 A 1.20 1.20 0 1 1 8.20 2.10 A 1.20 1.20 0 1 1 5.80 2.10 Z M 15.80 2.10 A 1.20 1.20 0 1 1 18.20 2.10 A 1.20 1.20 0 1 1 15.80 2.10 Z',
          fill: 'url(#gicon-tv-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tv-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.98 18.83 L 4.58 20.83 A 1.00 1.00 0 0 0 6.22 21.97 L 7.62 19.97 A 1.00 1.00 0 0 0 5.98 18.83 Z M 16.38 19.97 L 17.78 21.97 A 1.00 1.00 0 0 0 19.42 20.83 L 18.02 18.83 A 1.00 1.00 0 0 0 16.38 19.97 Z',
          fill: 'url(#gicon-tv-glass-b1)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tv-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.00 5.40 L 18.00 5.40 A 3.40 3.40 0 0 1 21.40 8.80 L 21.40 16.40 A 3.40 3.40 0 0 1 18.00 19.80 L 6.00 19.80 A 3.40 3.40 0 0 1 2.60 16.40 L 2.60 8.80 A 3.40 3.40 0 0 1 6.00 5.40 Z',
          fill: 'url(#gicon-tv-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tv-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tv-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.61 5.47 L 7.81 1.47 A 0.95 0.95 0 0 0 6.59 2.93 L 11.39 6.93 A 0.95 0.95 0 0 0 12.61 5.47 Z M 12.61 6.93 L 17.41 2.93 A 0.95 0.95 0 0 0 16.19 1.47 L 11.39 5.47 A 0.95 0.95 0 0 0 12.61 6.93 Z M 5.80 2.10 A 1.20 1.20 0 1 1 8.20 2.10 A 1.20 1.20 0 1 1 5.80 2.10 Z M 15.80 2.10 A 1.20 1.20 0 1 1 18.20 2.10 A 1.20 1.20 0 1 1 15.80 2.10 Z',
              fill: 'url(#gicon-tv-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 5.98 18.83 L 4.58 20.83 A 1.00 1.00 0 0 0 6.22 21.97 L 7.62 19.97 A 1.00 1.00 0 0 0 5.98 18.83 Z M 16.38 19.97 L 17.78 21.97 A 1.00 1.00 0 0 0 19.42 20.83 L 18.02 18.83 A 1.00 1.00 0 0 0 16.38 19.97 Z',
              fill: 'url(#gicon-tv-glass-b1)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 6.00 5.40 L 18.00 5.40 A 3.40 3.40 0 0 1 21.40 8.80 L 21.40 16.40 A 3.40 3.40 0 0 1 18.00 19.80 L 6.00 19.80 A 3.40 3.40 0 0 1 2.60 16.40 L 2.60 8.80 A 3.40 3.40 0 0 1 6.00 5.40 Z',
              fill: 'url(#gicon-tv-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 7.20 L 17.40 7.20 A 2.20 2.20 0 0 1 19.60 9.40 L 19.60 15.80 A 2.20 2.20 0 0 1 17.40 18.00 L 6.60 18.00 A 2.20 2.20 0 0 1 4.40 15.80 L 4.40 9.40 A 2.20 2.20 0 0 1 6.60 7.20 Z',
      fill: 'url(#gicon-tv-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 7.20 L 17.40 7.20 A 2.20 2.20 0 0 1 19.60 9.40 L 19.60 15.80 A 2.20 2.20 0 0 1 17.40 18.00 L 6.60 18.00 A 2.20 2.20 0 0 1 4.40 15.80 L 4.40 9.40 A 2.20 2.20 0 0 1 6.60 7.20 Z M 6.60 7.95 A 1.45 1.45 0 0 0 5.15 9.40 L 5.15 15.80 A 1.45 1.45 0 0 0 6.60 17.25 L 17.40 17.25 A 1.45 1.45 0 0 0 18.85 15.80 L 18.85 9.40 A 1.45 1.45 0 0 0 17.40 7.95 Z',
      fill: 'url(#gicon-tv-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
