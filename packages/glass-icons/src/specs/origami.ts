import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'origami',
  name: 'Origami',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-origami-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-origami-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.53 15.19 Q 2.60 14.60 3.53 14.02 L 10.27 9.78 Q 11.20 9.20 12.27 8.95 L 15.33 8.25 Q 16.40 8.00 17.50 8.00 L 20.30 8.00 Q 21.40 8.00 20.67 8.82 L 19.13 10.58 Q 18.40 11.40 17.74 12.28 L 14.26 16.92 Q 13.60 17.80 12.50 17.80 L 8.70 17.80 Q 7.60 17.80 6.67 17.21 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-origami-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.53 15.19 Q 2.60 14.60 3.53 14.02 L 10.27 9.78 Q 11.20 9.20 12.27 8.95 L 15.33 8.25 Q 16.40 8.00 17.50 8.00 L 20.30 8.00 Q 21.40 8.00 20.67 8.82 L 19.13 10.58 Q 18.40 11.40 17.74 12.28 L 14.26 16.92 Q 13.60 17.80 12.50 17.80 L 8.70 17.80 Q 7.60 17.80 6.67 17.21 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-origami-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 18.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-origami-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-origami-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 14.08,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-origami-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.60 9.80 Q 7.60 9.80 8.19 8.99 L 12.01 3.81 Q 12.60 3.00 13.03 3.90 L 15.37 8.90 Q 15.80 9.80 14.80 9.80 Z M 4.13 15.89 Q 3.20 15.30 4.13 14.72 L 10.87 10.48 Q 11.80 9.90 12.87 9.65 L 15.93 8.95 Q 17.00 8.70 18.10 8.70 L 20.90 8.70 Q 22.00 8.70 21.27 9.52 L 19.73 11.28 Q 19.00 12.10 18.34 12.98 L 14.86 17.62 Q 14.20 18.50 13.10 18.50 L 9.30 18.50 Q 8.20 18.50 7.27 17.91 Z',
          fill: 'url(#gicon-origami-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-origami-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-origami-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.60 9.80 Q 7.60 9.80 8.19 8.99 L 12.01 3.81 Q 12.60 3.00 13.03 3.90 L 15.37 8.90 Q 15.80 9.80 14.80 9.80 Z M 4.13 15.89 Q 3.20 15.30 4.13 14.72 L 10.87 10.48 Q 11.80 9.90 12.87 9.65 L 15.93 8.95 Q 17.00 8.70 18.10 8.70 L 20.90 8.70 Q 22.00 8.70 21.27 9.52 L 19.73 11.28 Q 19.00 12.10 18.34 12.98 L 14.86 17.62 Q 14.20 18.50 13.10 18.50 L 9.30 18.50 Q 8.20 18.50 7.27 17.91 Z',
              fill: 'url(#gicon-origami-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.53 15.19 Q 2.60 14.60 3.53 14.02 L 10.27 9.78 Q 11.20 9.20 12.27 8.95 L 15.33 8.25 Q 16.40 8.00 17.50 8.00 L 20.30 8.00 Q 21.40 8.00 20.67 8.82 L 19.13 10.58 Q 18.40 11.40 17.74 12.28 L 14.26 16.92 Q 13.60 17.80 12.50 17.80 L 8.70 17.80 Q 7.60 17.80 6.67 17.21 Z',
      fill: 'url(#gicon-origami-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.53 15.19 Q 2.60 14.60 3.53 14.02 L 10.27 9.78 Q 11.20 9.20 12.27 8.95 L 15.33 8.25 Q 16.40 8.00 17.50 8.00 L 20.30 8.00 Q 21.40 8.00 20.67 8.82 L 19.13 10.58 Q 18.40 11.40 17.74 12.28 L 14.26 16.92 Q 13.60 17.80 12.50 17.80 L 8.70 17.80 Q 7.60 17.80 6.67 17.21 Z M 7.34 16.74 Q 7.82 17.05 8.39 17.05 L 12.65 17.05 Q 13.22 17.05 13.57 16.59 L 17.47 11.39 Q 17.82 10.93 18.20 10.49 L 19.36 9.18 Q 19.74 8.75 19.16 8.75 L 17.06 8.75 Q 16.49 8.75 15.93 8.88 L 12.05 9.77 Q 11.49 9.90 11.00 10.21 L 4.49 14.30 Q 4.00 14.61 4.49 14.92 Z',
      fill: 'url(#gicon-origami-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
