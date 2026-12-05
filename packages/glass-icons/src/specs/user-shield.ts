import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'user-shield',
  name: 'User shield',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-user-shield-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-user-shield-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.80 19.80 Q 4.60 19.80 4.76 17.61 L 4.82 16.72 Q 5.00 14.20 6.44 13.03 L 6.76 12.77 Q 8.20 11.60 10.20 11.60 L 13.00 11.60 Q 15.00 11.60 16.44 12.77 L 16.76 13.03 Q 18.20 14.20 18.38 16.72 L 18.44 17.61 Q 18.60 19.80 16.40 19.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-user-shield-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.80 19.80 Q 4.60 19.80 4.76 17.61 L 4.82 16.72 Q 5.00 14.20 6.44 13.03 L 6.76 12.77 Q 8.20 11.60 10.20 11.60 L 13.00 11.60 Q 15.00 11.60 16.44 12.77 L 16.76 13.03 Q 18.20 14.20 18.38 16.72 L 18.44 17.61 Q 18.60 19.80 16.40 19.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-user-shield-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 10.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-user-shield-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-user-shield-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 16.68,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-user-shield-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-user-shield-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.3,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-user-shield-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.00 6.60 A 3.60 3.60 0 1 1 15.20 6.60 A 3.60 3.60 0 1 1 8.00 6.60 Z',
          fill: 'url(#gicon-user-shield-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-user-shield-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-user-shield-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.00 6.60 A 3.60 3.60 0 1 1 15.20 6.60 A 3.60 3.60 0 1 1 8.00 6.60 Z',
              fill: 'url(#gicon-user-shield-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.80 19.80 Q 4.60 19.80 4.76 17.61 L 4.82 16.72 Q 5.00 14.20 6.44 13.03 L 6.76 12.77 Q 8.20 11.60 10.20 11.60 L 13.00 11.60 Q 15.00 11.60 16.44 12.77 L 16.76 13.03 Q 18.20 14.20 18.38 16.72 L 18.44 17.61 Q 18.60 19.80 16.40 19.80 Z',
      fill: 'url(#gicon-user-shield-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.80 19.80 Q 4.60 19.80 4.76 17.61 L 4.82 16.72 Q 5.00 14.20 6.44 13.03 L 6.76 12.77 Q 8.20 11.60 10.20 11.60 L 13.00 11.60 Q 15.00 11.60 16.44 12.77 L 16.76 13.03 Q 18.20 14.20 18.38 16.72 L 18.44 17.61 Q 18.60 19.80 16.40 19.80 Z M 16.12 19.05 Q 17.79 19.05 17.68 17.38 L 17.62 16.59 Q 17.48 14.58 16.24 13.58 L 15.88 13.28 Q 14.73 12.35 13.26 12.35 L 9.94 12.35 Q 8.47 12.35 7.32 13.28 L 6.96 13.58 Q 5.72 14.58 5.58 16.59 L 5.52 17.38 Q 5.41 19.05 7.08 19.05 Z',
      fill: 'url(#gicon-user-shield-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.80 17.60 A 4.00 4.00 0 1 1 21.80 17.60 A 4.00 4.00 0 1 1 13.80 17.60 Z',
      fill: 'url(#gicon-user-shield-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.29 15.50 Q 17.80 15.30 18.31 15.50 L 19.59 16.00 Q 20.10 16.20 20.00 16.74 L 19.70 18.26 Q 19.60 18.80 19.14 19.11 L 18.26 19.69 Q 17.80 20.00 17.34 19.69 L 16.46 19.11 Q 16.00 18.80 15.90 18.26 L 15.60 16.74 Q 15.50 16.20 16.01 16.00 Z',
      fill: 'url(#gicon-user-shield-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
