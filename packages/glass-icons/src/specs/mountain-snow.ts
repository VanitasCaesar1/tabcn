import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mountain-snow',
  name: 'Mountain snow',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mountain-snow-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mountain-snow-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.41 12.05 Q 6.60 11.60 7.10 10.62 L 9.71 5.53 Q 10.40 4.20 11.14 5.51 L 13.51 9.73 Q 14.00 10.60 13.26 11.27 L 12.59 11.86 Q 12.00 12.40 11.50 11.78 L 10.84 10.95 Q 10.40 10.40 9.93 10.92 L 9.01 11.93 Q 8.40 12.60 7.61 12.16 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mountain-snow-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.41 12.05 Q 6.60 11.60 7.10 10.62 L 9.71 5.53 Q 10.40 4.20 11.14 5.51 L 13.51 9.73 Q 14.00 10.60 13.26 11.27 L 12.59 11.86 Q 12.00 12.40 11.50 11.78 L 10.84 10.95 Q 10.40 10.40 9.93 10.92 L 9.01 11.93 Q 8.40 12.60 7.61 12.16 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mountain-snow-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mountain-snow-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mountain-snow-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 9.41,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mountain-snow-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 20.00 Q 2.20 20.00 3.12 18.22 L 9.71 5.53 Q 10.40 4.20 11.14 5.50 L 13.95 10.42 Q 14.40 11.20 14.95 10.49 L 16.27 8.75 Q 17.00 7.80 17.44 8.92 L 21.07 18.14 Q 21.80 20.00 19.80 20.00 Z',
          fill: 'url(#gicon-mountain-snow-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mountain-snow-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mountain-snow-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.20 20.00 Q 2.20 20.00 3.12 18.22 L 9.71 5.53 Q 10.40 4.20 11.14 5.50 L 13.95 10.42 Q 14.40 11.20 14.95 10.49 L 16.27 8.75 Q 17.00 7.80 17.44 8.92 L 21.07 18.14 Q 21.80 20.00 19.80 20.00 Z',
              fill: 'url(#gicon-mountain-snow-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.41 12.05 Q 6.60 11.60 7.10 10.62 L 9.71 5.53 Q 10.40 4.20 11.14 5.51 L 13.51 9.73 Q 14.00 10.60 13.26 11.27 L 12.59 11.86 Q 12.00 12.40 11.50 11.78 L 10.84 10.95 Q 10.40 10.40 9.93 10.92 L 9.01 11.93 Q 8.40 12.60 7.61 12.16 Z',
      fill: 'url(#gicon-mountain-snow-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.41 12.05 Q 6.60 11.60 7.10 10.62 L 9.71 5.53 Q 10.40 4.20 11.14 5.51 L 13.51 9.73 Q 14.00 10.60 13.26 11.27 L 12.59 11.86 Q 12.00 12.40 11.50 11.78 L 10.84 10.95 Q 10.40 10.40 9.93 10.92 L 9.01 11.93 Q 8.40 12.60 7.61 12.16 Z M 7.95 11.49 Q 8.24 11.66 8.50 11.38 L 10.20 9.50 Q 10.44 9.24 10.66 9.52 L 11.87 11.04 Q 12.09 11.31 12.35 11.08 L 12.70 10.76 Q 13.05 10.44 12.82 10.03 L 10.91 6.63 Q 10.43 5.78 9.98 6.65 L 7.86 10.79 Q 7.60 11.30 7.89 11.46 Z',
      fill: 'url(#gicon-mountain-snow-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
