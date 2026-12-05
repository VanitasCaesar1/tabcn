import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'paint-bucket',
  name: 'Paint bucket',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-paint-bucket-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-paint-bucket-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.56 13.16 Q 4.00 11.60 5.56 10.04 L 9.64 5.96 Q 11.20 4.40 12.76 5.96 L 16.84 10.04 Q 18.40 11.60 16.84 13.16 L 12.76 17.24 Q 11.20 18.80 9.64 17.24 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-paint-bucket-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.56 13.16 Q 4.00 11.60 5.56 10.04 L 9.64 5.96 Q 11.20 4.40 12.76 5.96 L 16.84 10.04 Q 18.40 11.60 16.84 13.16 L 12.76 17.24 Q 11.20 18.80 9.64 17.24 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paint-bucket-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 19.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paint-bucket-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paint-bucket-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paint-bucket-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.33,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-paint-bucket-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.57 7.64 A 5.05 5.05 0 0 1 14.48 5.89 A 1.05 1.05 0 0 1 12.45 6.44 A 2.95 2.95 0 0 0 6.66 7.46 A 1.05 1.05 0 0 1 4.57 7.64 Z M 6.16 13.81 Q 4.60 12.25 6.16 10.69 L 10.24 6.61 Q 11.80 5.05 13.36 6.61 L 17.44 10.69 Q 19.00 12.25 17.44 13.81 L 13.36 17.89 Q 11.80 19.45 10.24 17.89 Z',
          fill: 'url(#gicon-paint-bucket-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-paint-bucket-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.37 15.28 Q 18.80 14.60 19.24 15.27 L 20.77 17.55 Q 21.60 18.80 20.73 20.02 L 20.50 20.34 Q 19.60 21.60 18.52 21.42 L 18.28 21.38 Q 17.20 21.20 16.84 19.94 L 16.76 19.66 Q 16.40 18.40 17.20 17.13 Z',
          fill: 'url(#gicon-paint-bucket-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-paint-bucket-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-paint-bucket-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.57 7.64 A 5.05 5.05 0 0 1 14.48 5.89 A 1.05 1.05 0 0 1 12.45 6.44 A 2.95 2.95 0 0 0 6.66 7.46 A 1.05 1.05 0 0 1 4.57 7.64 Z M 6.16 13.81 Q 4.60 12.25 6.16 10.69 L 10.24 6.61 Q 11.80 5.05 13.36 6.61 L 17.44 10.69 Q 19.00 12.25 17.44 13.81 L 13.36 17.89 Q 11.80 19.45 10.24 17.89 Z',
              fill: 'url(#gicon-paint-bucket-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 18.37 15.28 Q 18.80 14.60 19.24 15.27 L 20.77 17.55 Q 21.60 18.80 20.73 20.02 L 20.50 20.34 Q 19.60 21.60 18.52 21.42 L 18.28 21.38 Q 17.20 21.20 16.84 19.94 L 16.76 19.66 Q 16.40 18.40 17.20 17.13 Z',
              fill: 'url(#gicon-paint-bucket-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.56 13.16 Q 4.00 11.60 5.56 10.04 L 9.64 5.96 Q 11.20 4.40 12.76 5.96 L 16.84 10.04 Q 18.40 11.60 16.84 13.16 L 12.76 17.24 Q 11.20 18.80 9.64 17.24 Z',
      fill: 'url(#gicon-paint-bucket-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.56 13.16 Q 4.00 11.60 5.56 10.04 L 9.64 5.96 Q 11.20 4.40 12.76 5.96 L 16.84 10.04 Q 18.40 11.60 16.84 13.16 L 12.76 17.24 Q 11.20 18.80 9.64 17.24 Z M 10.02 16.55 Q 11.20 17.74 12.38 16.55 L 16.15 12.78 Q 17.34 11.60 16.15 10.42 L 12.38 6.65 Q 11.20 5.46 10.02 6.65 L 6.25 10.42 Q 5.06 11.60 6.25 12.78 Z',
      fill: 'url(#gicon-paint-bucket-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
