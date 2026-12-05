import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'carrot',
  name: 'Carrot',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-carrot-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-carrot-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.26 20.24 Q 3.20 20.80 3.76 19.74 L 9.20 9.45 Q 10.60 6.80 12.72 8.92 L 15.08 11.28 Q 17.20 13.40 14.55 14.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-carrot-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.26 20.24 Q 3.20 20.80 3.76 19.74 L 9.20 9.45 Q 10.60 6.80 12.72 8.92 L 15.08 11.28 Q 17.20 13.40 14.55 14.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-carrot-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-carrot-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-carrot-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 15.48,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-carrot-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.9,
      x2: 0,
      y2: 16.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-carrot-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.71 9.39 Q 13.80 9.80 14.26 8.91 L 16.47 4.62 Q 17.20 3.20 18.80 3.20 L 19.40 3.20 Q 20.80 3.20 20.65 4.59 L 20.58 5.21 Q 20.40 6.80 18.94 7.46 Z M 13.86 8.19 Q 13.20 8.80 13.14 7.90 L 12.89 4.20 Q 12.80 2.80 14.19 2.63 L 14.71 2.56 Q 16.00 2.40 15.88 3.69 L 15.71 5.41 Q 15.60 6.60 14.72 7.41 Z M 15.69 10.74 Q 14.80 10.60 15.44 9.96 L 16.55 8.85 Q 17.40 8.00 18.60 8.06 L 20.20 8.13 Q 21.60 8.20 20.91 9.42 L 20.44 10.27 Q 19.80 11.40 18.52 11.19 Z M 4.91 20.99 Q 3.85 21.55 4.41 20.49 L 9.85 10.20 Q 11.25 7.55 13.37 9.67 L 15.73 12.03 Q 17.85 14.15 15.20 15.55 Z',
          fill: 'url(#gicon-carrot-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-carrot-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-carrot-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.71 9.39 Q 13.80 9.80 14.26 8.91 L 16.47 4.62 Q 17.20 3.20 18.80 3.20 L 19.40 3.20 Q 20.80 3.20 20.65 4.59 L 20.58 5.21 Q 20.40 6.80 18.94 7.46 Z M 13.86 8.19 Q 13.20 8.80 13.14 7.90 L 12.89 4.20 Q 12.80 2.80 14.19 2.63 L 14.71 2.56 Q 16.00 2.40 15.88 3.69 L 15.71 5.41 Q 15.60 6.60 14.72 7.41 Z M 15.69 10.74 Q 14.80 10.60 15.44 9.96 L 16.55 8.85 Q 17.40 8.00 18.60 8.06 L 20.20 8.13 Q 21.60 8.20 20.91 9.42 L 20.44 10.27 Q 19.80 11.40 18.52 11.19 Z M 4.91 20.99 Q 3.85 21.55 4.41 20.49 L 9.85 10.20 Q 11.25 7.55 13.37 9.67 L 15.73 12.03 Q 17.85 14.15 15.20 15.55 Z',
              fill: 'url(#gicon-carrot-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.26 20.24 Q 3.20 20.80 3.76 19.74 L 9.20 9.45 Q 10.60 6.80 12.72 8.92 L 15.08 11.28 Q 17.20 13.40 14.55 14.80 Z',
      fill: 'url(#gicon-carrot-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.26 20.24 Q 3.20 20.80 3.76 19.74 L 9.20 9.45 Q 10.60 6.80 12.72 8.92 L 15.08 11.28 Q 17.20 13.40 14.55 14.80 Z M 13.77 14.38 Q 15.95 13.21 14.20 11.46 L 12.54 9.80 Q 10.79 8.05 9.62 10.23 L 5.21 18.51 Q 4.90 19.10 5.49 18.79 Z',
      fill: 'url(#gicon-carrot-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.91 12.09 L 10.71 13.89 A 0.70 0.70 0 0 0 11.69 12.91 L 9.89 11.11 A 0.70 0.70 0 0 0 8.91 12.09 Z M 6.94 15.26 L 8.34 16.66 A 0.65 0.65 0 0 0 9.26 15.74 L 7.86 14.34 A 0.65 0.65 0 0 0 6.94 15.26 Z',
      fill: 'url(#gicon-carrot-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
