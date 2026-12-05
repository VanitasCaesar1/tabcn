import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'phone-off',
  name: 'Phone off',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-phone-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-phone-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.22 7.80 Q 4.10 5.70 5.63 4.58 L 6.05 4.27 Q 7.50 3.20 8.47 4.72 L 9.55 6.42 Q 10.30 7.60 9.49 8.54 L 9.15 8.94 Q 8.50 9.70 9.21 10.41 L 13.59 14.79 Q 14.30 15.50 15.06 14.85 L 15.46 14.51 Q 16.40 13.70 17.58 14.45 L 19.28 15.53 Q 20.80 16.50 19.73 17.95 L 19.43 18.37 Q 18.30 19.90 16.20 19.78 L 15.49 19.73 Q 13.20 19.60 11.15 18.00 L 9.22 16.48 Q 6.70 14.50 5.67 12.84 L 5.44 12.46 Q 4.40 10.80 4.26 8.51 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-phone-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.22 7.80 Q 4.10 5.70 5.63 4.58 L 6.05 4.27 Q 7.50 3.20 8.47 4.72 L 9.55 6.42 Q 10.30 7.60 9.49 8.54 L 9.15 8.94 Q 8.50 9.70 9.21 10.41 L 13.59 14.79 Q 14.30 15.50 15.06 14.85 L 15.46 14.51 Q 16.40 13.70 17.58 14.45 L 19.28 15.53 Q 20.80 16.50 19.73 17.95 L 19.43 18.37 Q 18.30 19.90 16.20 19.78 L 15.49 19.73 Q 13.20 19.60 11.15 18.00 L 9.22 16.48 Q 6.70 14.50 5.67 12.84 L 5.44 12.46 Q 4.40 10.80 4.26 8.51 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-phone-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.96 4.64 L 19.36 22.04 A 1.90 1.90 0 0 0 22.04 19.36 L 4.64 1.96 A 1.90 1.90 0 0 0 1.96 4.64 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 18.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 19.9,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 13.55,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.95,
      x2: 0,
      y2: 21.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-phone-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-phone-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 5.42 6.80 Q 5.30 4.70 6.83 3.58 L 7.25 3.27 Q 8.70 2.20 9.67 3.72 L 10.75 5.42 Q 11.50 6.60 10.69 7.54 L 10.35 7.94 Q 9.70 8.70 10.41 9.41 L 14.79 13.79 Q 15.50 14.50 16.26 13.85 L 16.65 13.51 Q 17.60 12.70 18.78 13.45 L 20.48 14.53 Q 22.00 15.50 20.93 16.95 L 20.62 17.37 Q 19.50 18.90 17.40 18.78 L 16.70 18.73 Q 14.40 18.60 12.35 17.00 L 10.42 15.48 Q 7.90 13.50 6.87 11.84 L 6.64 11.46 Q 5.60 9.80 5.46 7.51 Z',
              fill: 'url(#gicon-phone-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-phone-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-phone-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 5.42 6.80 Q 5.30 4.70 6.83 3.58 L 7.25 3.27 Q 8.70 2.20 9.67 3.72 L 10.75 5.42 Q 11.50 6.60 10.69 7.54 L 10.35 7.94 Q 9.70 8.70 10.41 9.41 L 14.79 13.79 Q 15.50 14.50 16.26 13.85 L 16.65 13.51 Q 17.60 12.70 18.78 13.45 L 20.48 14.53 Q 22.00 15.50 20.93 16.95 L 20.62 17.37 Q 19.50 18.90 17.40 18.78 L 16.70 18.73 Q 14.40 18.60 12.35 17.00 L 10.42 15.48 Q 7.90 13.50 6.87 11.84 L 6.64 11.46 Q 5.60 9.80 5.46 7.51 Z',
                  fill: 'url(#gicon-phone-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 4.22 7.80 Q 4.10 5.70 5.63 4.58 L 6.05 4.27 Q 7.50 3.20 8.47 4.72 L 9.55 6.42 Q 10.30 7.60 9.49 8.54 L 9.15 8.94 Q 8.50 9.70 9.21 10.41 L 13.59 14.79 Q 14.30 15.50 15.06 14.85 L 15.46 14.51 Q 16.40 13.70 17.58 14.45 L 19.28 15.53 Q 20.80 16.50 19.73 17.95 L 19.43 18.37 Q 18.30 19.90 16.20 19.78 L 15.49 19.73 Q 13.20 19.60 11.15 18.00 L 9.22 16.48 Q 6.70 14.50 5.67 12.84 L 5.44 12.46 Q 4.40 10.80 4.26 8.51 Z',
          fill: 'url(#gicon-phone-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 4.22 7.80 Q 4.10 5.70 5.63 4.58 L 6.05 4.27 Q 7.50 3.20 8.47 4.72 L 9.55 6.42 Q 10.30 7.60 9.49 8.54 L 9.15 8.94 Q 8.50 9.70 9.21 10.41 L 13.59 14.79 Q 14.30 15.50 15.06 14.85 L 15.46 14.51 Q 16.40 13.70 17.58 14.45 L 19.28 15.53 Q 20.80 16.50 19.73 17.95 L 19.43 18.37 Q 18.30 19.90 16.20 19.78 L 15.49 19.73 Q 13.20 19.60 11.15 18.00 L 9.22 16.48 Q 6.70 14.50 5.67 12.84 L 5.44 12.46 Q 4.40 10.80 4.26 8.51 Z M 5.02 8.54 Q 5.14 10.57 6.10 12.11 L 6.31 12.45 Q 7.27 13.99 9.37 15.64 L 11.85 17.58 Q 13.48 18.87 15.48 18.98 L 16.36 19.03 Q 17.94 19.13 18.74 18.04 L 18.97 17.73 Q 19.72 16.70 18.64 16.02 L 17.20 15.10 Q 16.47 14.63 15.80 15.20 L 14.62 16.21 Q 14.26 16.52 13.92 16.19 L 7.81 10.08 Q 7.48 9.74 7.79 9.38 L 8.80 8.20 Q 9.37 7.53 8.90 6.80 L 7.98 5.36 Q 7.30 4.28 6.27 5.03 L 5.96 5.26 Q 4.87 6.06 4.97 7.64 Z',
          fill: 'url(#gicon-phone-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.26 4.74 L 19.26 20.74 A 1.05 1.05 0 0 0 20.74 19.26 L 4.74 3.26 A 1.05 1.05 0 0 0 3.26 4.74 Z',
      fill: 'url(#gicon-phone-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
