import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cctv',
  name: 'CCTV',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cctv-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cctv-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.19 11.64 Q 2.60 10.80 3.44 9.21 L 5.16 5.99 Q 6.00 4.40 7.59 5.24 L 17.01 10.16 Q 18.60 11.00 17.76 12.59 L 16.04 15.81 Q 15.20 17.40 13.61 16.56 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cctv-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.19 11.64 Q 2.60 10.80 3.44 9.21 L 5.16 5.99 Q 6.00 4.40 7.59 5.24 L 17.01 10.16 Q 18.60 11.00 17.76 12.59 L 16.04 15.81 Q 15.20 17.40 13.61 16.56 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cctv-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cctv-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cctv-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 12.46,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cctv-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.80 16.60 L 4.00 16.60 A 1.20 1.20 0 0 1 5.20 17.80 L 5.20 20.40 A 1.20 1.20 0 0 1 4.00 21.60 L 3.80 21.60 A 1.20 1.20 0 0 1 2.60 20.40 L 2.60 17.80 A 1.20 1.20 0 0 1 3.80 16.60 Z M 3.56 17.93 L 9.96 14.13 A 1.25 1.25 0 0 1 11.24 16.27 L 4.84 20.07 A 1.25 1.25 0 0 1 3.56 17.93 Z M 15.51 12.58 Q 16.00 11.60 16.99 12.08 L 20.01 13.52 Q 21.00 14.00 20.58 15.02 L 20.02 16.38 Q 19.60 17.40 18.62 16.91 L 15.38 15.29 Q 14.40 14.80 14.89 13.82 Z M 4.79 12.29 Q 3.20 11.45 4.04 9.86 L 5.76 6.64 Q 6.60 5.05 8.19 5.89 L 17.61 10.81 Q 19.20 11.65 18.36 13.24 L 16.64 16.46 Q 15.80 18.05 14.21 17.21 Z',
          fill: 'url(#gicon-cctv-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cctv-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cctv-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.80 16.60 L 4.00 16.60 A 1.20 1.20 0 0 1 5.20 17.80 L 5.20 20.40 A 1.20 1.20 0 0 1 4.00 21.60 L 3.80 21.60 A 1.20 1.20 0 0 1 2.60 20.40 L 2.60 17.80 A 1.20 1.20 0 0 1 3.80 16.60 Z M 3.56 17.93 L 9.96 14.13 A 1.25 1.25 0 0 1 11.24 16.27 L 4.84 20.07 A 1.25 1.25 0 0 1 3.56 17.93 Z M 15.51 12.58 Q 16.00 11.60 16.99 12.08 L 20.01 13.52 Q 21.00 14.00 20.58 15.02 L 20.02 16.38 Q 19.60 17.40 18.62 16.91 L 15.38 15.29 Q 14.40 14.80 14.89 13.82 Z M 4.79 12.29 Q 3.20 11.45 4.04 9.86 L 5.76 6.64 Q 6.60 5.05 8.19 5.89 L 17.61 10.81 Q 19.20 11.65 18.36 13.24 L 16.64 16.46 Q 15.80 18.05 14.21 17.21 Z',
              fill: 'url(#gicon-cctv-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.19 11.64 Q 2.60 10.80 3.44 9.21 L 5.16 5.99 Q 6.00 4.40 7.59 5.24 L 17.01 10.16 Q 18.60 11.00 17.76 12.59 L 16.04 15.81 Q 15.20 17.40 13.61 16.56 Z',
      fill: 'url(#gicon-cctv-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.19 11.64 Q 2.60 10.80 3.44 9.21 L 5.16 5.99 Q 6.00 4.40 7.59 5.24 L 17.01 10.16 Q 18.60 11.00 17.76 12.59 L 16.04 15.81 Q 15.20 17.40 13.61 16.56 Z M 13.76 15.80 Q 14.89 16.39 15.49 15.26 L 16.99 12.44 Q 17.58 11.31 16.45 10.72 L 7.44 6.00 Q 6.31 5.41 5.71 6.54 L 4.21 9.36 Q 3.62 10.49 4.75 11.08 Z',
      fill: 'url(#gicon-cctv-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
