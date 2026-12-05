import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sword',
  name: 'Sword',
  category: 'Tools',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-sword-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-sword-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.38 14.38 Q 7.60 13.60 8.38 12.82 L 16.16 5.04 Q 16.80 4.40 17.65 4.12 L 20.15 3.28 Q 21.00 3.00 20.72 3.85 L 19.88 6.35 Q 19.60 7.20 18.96 7.84 L 11.18 15.62 Q 10.40 16.40 9.62 15.62 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-sword-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.38 14.38 Q 7.60 13.60 8.38 12.82 L 16.16 5.04 Q 16.80 4.40 17.65 4.12 L 20.15 3.28 Q 21.00 3.00 20.72 3.85 L 19.88 6.35 Q 19.60 7.20 18.96 7.84 L 11.18 15.62 Q 10.40 16.40 9.62 15.62 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sword-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sword-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 19.3,
      x2: 0,
      y2: 22.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sword-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sword-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 11.31,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-sword-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.65 16.55 L 7.45 20.35 A 1.35 1.35 0 0 0 9.35 18.45 L 5.55 14.65 A 1.35 1.35 0 0 0 3.65 16.55 Z M 4.15 21.75 L 7.75 18.15 A 1.35 1.35 0 0 0 5.85 16.25 L 2.25 19.85 A 1.35 1.35 0 0 0 4.15 21.75 Z M 9.03 15.13 Q 8.25 14.35 9.03 13.57 L 16.81 5.79 Q 17.45 5.15 18.30 4.87 L 20.80 4.03 Q 21.65 3.75 21.37 4.60 L 20.53 7.10 Q 20.25 7.95 19.61 8.59 L 11.83 16.37 Q 11.05 17.15 10.27 16.37 Z',
          fill: 'url(#gicon-sword-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sword-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 1.35 21.00 A 1.65 1.65 0 1 1 4.65 21.00 A 1.65 1.65 0 1 1 1.35 21.00 Z',
          fill: 'url(#gicon-sword-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sword-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-sword-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.65 16.55 L 7.45 20.35 A 1.35 1.35 0 0 0 9.35 18.45 L 5.55 14.65 A 1.35 1.35 0 0 0 3.65 16.55 Z M 4.15 21.75 L 7.75 18.15 A 1.35 1.35 0 0 0 5.85 16.25 L 2.25 19.85 A 1.35 1.35 0 0 0 4.15 21.75 Z M 9.03 15.13 Q 8.25 14.35 9.03 13.57 L 16.81 5.79 Q 17.45 5.15 18.30 4.87 L 20.80 4.03 Q 21.65 3.75 21.37 4.60 L 20.53 7.10 Q 20.25 7.95 19.61 8.59 L 11.83 16.37 Q 11.05 17.15 10.27 16.37 Z',
              fill: 'url(#gicon-sword-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 1.35 21.00 A 1.65 1.65 0 1 1 4.65 21.00 A 1.65 1.65 0 1 1 1.35 21.00 Z',
              fill: 'url(#gicon-sword-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.38 14.38 Q 7.60 13.60 8.38 12.82 L 16.16 5.04 Q 16.80 4.40 17.65 4.12 L 20.15 3.28 Q 21.00 3.00 20.72 3.85 L 19.88 6.35 Q 19.60 7.20 18.96 7.84 L 11.18 15.62 Q 10.40 16.40 9.62 15.62 Z',
      fill: 'url(#gicon-sword-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.38 14.38 Q 7.60 13.60 8.38 12.82 L 16.16 5.04 Q 16.80 4.40 17.65 4.12 L 20.15 3.28 Q 21.00 3.00 20.72 3.85 L 19.88 6.35 Q 19.60 7.20 18.96 7.84 L 11.18 15.62 Q 10.40 16.40 9.62 15.62 Z M 9.99 14.93 Q 10.40 15.34 10.81 14.93 L 18.68 7.06 Q 18.94 6.79 19.06 6.44 L 19.70 4.54 Q 19.81 4.19 19.46 4.30 L 17.56 4.94 Q 17.21 5.06 16.94 5.32 L 9.07 13.19 Q 8.66 13.60 9.07 14.01 Z',
      fill: 'url(#gicon-sword-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
