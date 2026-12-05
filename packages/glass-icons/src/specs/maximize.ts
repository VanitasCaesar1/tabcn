import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'maximize',
  name: 'Maximize',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-maximize-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-maximize-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.50 6.80 L 14.50 6.80 A 2.70 2.70 0 0 1 17.20 9.50 L 17.20 14.50 A 2.70 2.70 0 0 1 14.50 17.20 L 9.50 17.20 A 2.70 2.70 0 0 1 6.80 14.50 L 6.80 9.50 A 2.70 2.70 0 0 1 9.50 6.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-maximize-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.50 6.80 L 14.50 6.80 A 2.70 2.70 0 0 1 17.20 9.50 L 17.20 14.50 A 2.70 2.70 0 0 1 14.50 17.20 L 9.50 17.20 A 2.70 2.70 0 0 1 6.80 14.50 L 6.80 9.50 A 2.70 2.70 0 0 1 9.50 6.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 9.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 9.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-glass-b3',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-maximize-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 13.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.07 7.93 Q 8.74 7.26 8.07 6.59 L 5.69 4.21 Q 5.38 3.89 5.69 3.57 L 6.05 3.22 Q 6.58 2.69 5.83 2.62 L 3.05 2.37 Q 2.30 2.30 2.37 3.05 L 2.62 5.83 Q 2.69 6.58 3.22 6.05 L 3.57 5.69 Q 3.89 5.38 4.21 5.69 L 6.59 8.07 Q 7.26 8.74 7.93 8.07 Z',
          fill: 'url(#gicon-maximize-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.07 8.07 Q 16.74 8.74 17.41 8.07 L 19.79 5.69 Q 20.11 5.38 20.43 5.69 L 20.78 6.05 Q 21.31 6.58 21.38 5.83 L 21.63 3.05 Q 21.70 2.30 20.95 2.37 L 18.17 2.62 Q 17.42 2.69 17.95 3.22 L 18.31 3.57 Q 18.62 3.89 18.31 4.21 L 15.93 6.59 Q 15.26 7.26 15.93 7.93 Z',
          fill: 'url(#gicon-maximize-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.93 16.07 Q 15.26 16.74 15.93 17.41 L 18.31 19.79 Q 18.62 20.11 18.31 20.43 L 17.95 20.78 Q 17.42 21.31 18.17 21.38 L 20.95 21.63 Q 21.70 21.70 21.63 20.95 L 21.38 18.17 Q 21.31 17.42 20.78 17.95 L 20.43 18.31 Q 20.11 18.62 19.79 18.31 L 17.41 15.93 Q 16.74 15.26 16.07 15.93 Z',
          fill: 'url(#gicon-maximize-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.93 15.93 Q 7.26 15.26 6.59 15.93 L 4.21 18.31 Q 3.89 18.62 3.57 18.31 L 3.22 17.95 Q 2.69 17.42 2.62 18.17 L 2.37 20.95 Q 2.30 21.70 3.05 21.63 L 5.83 21.38 Q 6.58 21.31 6.05 20.78 L 5.69 20.43 Q 5.38 20.11 5.69 19.79 L 8.07 17.41 Q 8.74 16.74 8.07 16.07 Z',
          fill: 'url(#gicon-maximize-glass-b3)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-maximize-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-maximize-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.07 7.93 Q 8.74 7.26 8.07 6.59 L 5.69 4.21 Q 5.38 3.89 5.69 3.57 L 6.05 3.22 Q 6.58 2.69 5.83 2.62 L 3.05 2.37 Q 2.30 2.30 2.37 3.05 L 2.62 5.83 Q 2.69 6.58 3.22 6.05 L 3.57 5.69 Q 3.89 5.38 4.21 5.69 L 6.59 8.07 Q 7.26 8.74 7.93 8.07 Z',
              fill: 'url(#gicon-maximize-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 16.07 8.07 Q 16.74 8.74 17.41 8.07 L 19.79 5.69 Q 20.11 5.38 20.43 5.69 L 20.78 6.05 Q 21.31 6.58 21.38 5.83 L 21.63 3.05 Q 21.70 2.30 20.95 2.37 L 18.17 2.62 Q 17.42 2.69 17.95 3.22 L 18.31 3.57 Q 18.62 3.89 18.31 4.21 L 15.93 6.59 Q 15.26 7.26 15.93 7.93 Z',
              fill: 'url(#gicon-maximize-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 15.93 16.07 Q 15.26 16.74 15.93 17.41 L 18.31 19.79 Q 18.62 20.11 18.31 20.43 L 17.95 20.78 Q 17.42 21.31 18.17 21.38 L 20.95 21.63 Q 21.70 21.70 21.63 20.95 L 21.38 18.17 Q 21.31 17.42 20.78 17.95 L 20.43 18.31 Q 20.11 18.62 19.79 18.31 L 17.41 15.93 Q 16.74 15.26 16.07 15.93 Z',
              fill: 'url(#gicon-maximize-glass-b2)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.93 15.93 Q 7.26 15.26 6.59 15.93 L 4.21 18.31 Q 3.89 18.62 3.57 18.31 L 3.22 17.95 Q 2.69 17.42 2.62 18.17 L 2.37 20.95 Q 2.30 21.70 3.05 21.63 L 5.83 21.38 Q 6.58 21.31 6.05 20.78 L 5.69 20.43 Q 5.38 20.11 5.69 19.79 L 8.07 17.41 Q 8.74 16.74 8.07 16.07 Z',
              fill: 'url(#gicon-maximize-glass-b3)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.50 6.80 L 14.50 6.80 A 2.70 2.70 0 0 1 17.20 9.50 L 17.20 14.50 A 2.70 2.70 0 0 1 14.50 17.20 L 9.50 17.20 A 2.70 2.70 0 0 1 6.80 14.50 L 6.80 9.50 A 2.70 2.70 0 0 1 9.50 6.80 Z',
      fill: 'url(#gicon-maximize-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.50 6.80 L 14.50 6.80 A 2.70 2.70 0 0 1 17.20 9.50 L 17.20 14.50 A 2.70 2.70 0 0 1 14.50 17.20 L 9.50 17.20 A 2.70 2.70 0 0 1 6.80 14.50 L 6.80 9.50 A 2.70 2.70 0 0 1 9.50 6.80 Z M 9.50 7.55 A 1.95 1.95 0 0 0 7.55 9.50 L 7.55 14.50 A 1.95 1.95 0 0 0 9.50 16.45 L 14.50 16.45 A 1.95 1.95 0 0 0 16.45 14.50 L 16.45 9.50 A 1.95 1.95 0 0 0 14.50 7.55 Z',
      fill: 'url(#gicon-maximize-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
