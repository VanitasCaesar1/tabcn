import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'shield-off',
  name: 'Shield off',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-shield-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-shield-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.52 4.02 Q 12.00 3.55 13.48 4.02 L 14.14 4.23 Q 15.29 4.60 16.48 4.75 L 17.04 4.82 Q 18.42 5.00 18.82 5.45 L 18.91 5.55 Q 19.30 6.00 19.30 7.60 L 19.30 8.90 Q 19.30 11.28 18.84 13.17 L 18.74 13.59 Q 18.28 15.48 17.16 16.84 L 16.91 17.14 Q 15.80 18.50 14.09 19.33 L 13.71 19.52 Q 12.00 20.35 10.29 19.52 L 9.91 19.33 Q 8.20 18.50 7.09 17.14 L 6.84 16.84 Q 5.72 15.48 5.26 13.59 L 5.16 13.17 Q 4.70 11.28 4.70 8.90 L 4.70 7.60 Q 4.70 6.00 5.09 5.55 L 5.18 5.45 Q 5.58 5.00 6.96 4.82 L 7.52 4.75 Q 8.71 4.60 9.86 4.23 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-shield-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.52 4.02 Q 12.00 3.55 13.48 4.02 L 14.14 4.23 Q 15.29 4.60 16.48 4.75 L 17.04 4.82 Q 18.42 5.00 18.82 5.45 L 18.91 5.55 Q 19.30 6.00 19.30 7.60 L 19.30 8.90 Q 19.30 11.28 18.84 13.17 L 18.74 13.59 Q 18.28 15.48 17.16 16.84 L 16.91 17.14 Q 15.80 18.50 14.09 19.33 L 13.71 19.52 Q 12.00 20.35 10.29 19.52 L 9.91 19.33 Q 8.20 18.50 7.09 17.14 L 6.84 16.84 Q 5.72 15.48 5.26 13.59 L 5.16 13.17 Q 4.70 11.28 4.70 8.90 L 4.70 7.60 Q 4.70 6.00 5.09 5.55 L 5.18 5.45 Q 5.58 5.00 6.96 4.82 L 7.52 4.75 Q 8.71 4.60 9.86 4.23 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-shield-off-glass-cut',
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
      id: 'gicon-shield-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.85,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shield-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.55,
      x2: 0,
      y2: 20.35,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shield-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.55,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shield-off-glass-fa0',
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
      mask: 'url(#gicon-shield-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-shield-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 10.46 2.42 Q 12.00 2.00 13.54 2.42 L 14.73 2.74 Q 15.89 3.05 17.09 3.18 L 18.22 3.30 Q 19.61 3.45 20.08 3.90 L 20.18 4.00 Q 20.65 4.45 20.65 6.05 L 20.65 8.63 Q 20.65 11.13 20.11 13.36 L 19.98 13.86 Q 19.44 16.09 18.12 17.70 L 17.82 18.06 Q 16.50 19.67 14.47 20.65 L 13.98 20.89 Q 12.00 21.85 10.02 20.89 L 9.53 20.65 Q 7.50 19.67 6.18 18.06 L 5.88 17.70 Q 4.56 16.09 4.02 13.86 L 3.89 13.36 Q 3.35 11.13 3.35 8.63 L 3.35 6.05 Q 3.35 4.45 3.82 4.00 L 3.92 3.90 Q 4.39 3.45 5.78 3.30 L 6.91 3.18 Q 8.11 3.05 9.27 2.74 Z',
              fill: 'url(#gicon-shield-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-shield-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-shield-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 10.46 2.42 Q 12.00 2.00 13.54 2.42 L 14.73 2.74 Q 15.89 3.05 17.09 3.18 L 18.22 3.30 Q 19.61 3.45 20.08 3.90 L 20.18 4.00 Q 20.65 4.45 20.65 6.05 L 20.65 8.63 Q 20.65 11.13 20.11 13.36 L 19.98 13.86 Q 19.44 16.09 18.12 17.70 L 17.82 18.06 Q 16.50 19.67 14.47 20.65 L 13.98 20.89 Q 12.00 21.85 10.02 20.89 L 9.53 20.65 Q 7.50 19.67 6.18 18.06 L 5.88 17.70 Q 4.56 16.09 4.02 13.86 L 3.89 13.36 Q 3.35 11.13 3.35 8.63 L 3.35 6.05 Q 3.35 4.45 3.82 4.00 L 3.92 3.90 Q 4.39 3.45 5.78 3.30 L 6.91 3.18 Q 8.11 3.05 9.27 2.74 Z',
                  fill: 'url(#gicon-shield-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 10.52 4.02 Q 12.00 3.55 13.48 4.02 L 14.14 4.23 Q 15.29 4.60 16.48 4.75 L 17.04 4.82 Q 18.42 5.00 18.82 5.45 L 18.91 5.55 Q 19.30 6.00 19.30 7.60 L 19.30 8.90 Q 19.30 11.28 18.84 13.17 L 18.74 13.59 Q 18.28 15.48 17.16 16.84 L 16.91 17.14 Q 15.80 18.50 14.09 19.33 L 13.71 19.52 Q 12.00 20.35 10.29 19.52 L 9.91 19.33 Q 8.20 18.50 7.09 17.14 L 6.84 16.84 Q 5.72 15.48 5.26 13.59 L 5.16 13.17 Q 4.70 11.28 4.70 8.90 L 4.70 7.60 Q 4.70 6.00 5.09 5.55 L 5.18 5.45 Q 5.58 5.00 6.96 4.82 L 7.52 4.75 Q 8.71 4.60 9.86 4.23 Z',
          fill: 'url(#gicon-shield-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 10.52 4.02 Q 12.00 3.55 13.48 4.02 L 14.14 4.23 Q 15.29 4.60 16.48 4.75 L 17.04 4.82 Q 18.42 5.00 18.82 5.45 L 18.91 5.55 Q 19.30 6.00 19.30 7.60 L 19.30 8.90 Q 19.30 11.28 18.84 13.17 L 18.74 13.59 Q 18.28 15.48 17.16 16.84 L 16.91 17.14 Q 15.80 18.50 14.09 19.33 L 13.71 19.52 Q 12.00 20.35 10.29 19.52 L 9.91 19.33 Q 8.20 18.50 7.09 17.14 L 6.84 16.84 Q 5.72 15.48 5.26 13.59 L 5.16 13.17 Q 4.70 11.28 4.70 8.90 L 4.70 7.60 Q 4.70 6.00 5.09 5.55 L 5.18 5.45 Q 5.58 5.00 6.96 4.82 L 7.52 4.75 Q 8.71 4.60 9.86 4.23 Z M 9.52 5.13 Q 8.88 5.34 8.21 5.42 L 6.82 5.60 Q 5.95 5.71 5.73 5.97 L 5.68 6.02 Q 5.45 6.28 5.45 7.36 L 5.45 9.21 Q 5.45 11.19 5.88 12.96 L 5.98 13.36 Q 6.41 15.13 7.43 16.38 L 7.66 16.66 Q 8.68 17.90 10.17 18.63 L 10.51 18.79 Q 12.00 19.52 13.49 18.79 L 13.83 18.63 Q 15.32 17.90 16.34 16.66 L 16.57 16.38 Q 17.59 15.13 18.02 13.36 L 18.12 12.96 Q 18.55 11.19 18.55 9.21 L 18.55 7.36 Q 18.55 6.28 18.32 6.02 L 18.27 5.97 Q 18.05 5.71 17.18 5.60 L 15.79 5.42 Q 15.12 5.34 14.48 5.13 L 13.02 4.66 Q 12.00 4.34 10.98 4.66 Z',
          fill: 'url(#gicon-shield-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.26 4.74 L 19.26 20.74 A 1.05 1.05 0 0 0 20.74 19.26 L 4.74 3.26 A 1.05 1.05 0 0 0 3.26 4.74 Z',
      fill: 'url(#gicon-shield-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
