import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'shirt',
  name: 'Shirt',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-shirt-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-shirt-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.16 4.54 Q 8.00 4.00 8.93 4.37 L 11.26 5.30 Q 12.00 5.60 12.74 5.30 L 15.07 4.37 Q 16.00 4.00 16.84 4.54 L 20.25 6.73 Q 21.60 7.60 20.96 9.06 L 19.88 11.50 Q 19.40 12.60 18.50 12.06 L 17.91 11.71 Q 17.40 11.40 17.40 12.00 L 17.40 18.80 Q 17.40 20.60 15.60 20.60 L 8.40 20.60 Q 6.60 20.60 6.60 18.80 L 6.60 12.00 Q 6.60 11.40 6.09 11.71 L 5.50 12.06 Q 4.60 12.60 4.12 11.50 L 3.04 9.06 Q 2.40 7.60 3.75 6.73 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-shirt-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.16 4.54 Q 8.00 4.00 8.93 4.37 L 11.26 5.30 Q 12.00 5.60 12.74 5.30 L 15.07 4.37 Q 16.00 4.00 16.84 4.54 L 20.25 6.73 Q 21.60 7.60 20.96 9.06 L 19.88 11.50 Q 19.40 12.60 18.50 12.06 L 17.91 11.71 Q 17.40 11.40 17.40 12.00 L 17.40 18.80 Q 17.40 20.60 15.60 20.60 L 8.40 20.60 Q 6.60 20.60 6.60 18.80 L 6.60 12.00 Q 6.60 11.40 6.09 11.71 L 5.50 12.06 Q 4.60 12.60 4.12 11.50 L 3.04 9.06 Q 2.40 7.60 3.75 6.73 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shirt-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.7,
      x2: 0,
      y2: 21.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shirt-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shirt-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 14.29,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shirt-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-shirt-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.81 5.29 Q 8.65 4.75 9.58 5.12 L 11.91 6.05 Q 12.65 6.35 13.39 6.05 L 15.72 5.12 Q 16.65 4.75 17.49 5.29 L 20.90 7.48 Q 22.25 8.35 21.61 9.81 L 20.53 12.25 Q 20.05 13.35 19.15 12.81 L 18.56 12.46 Q 18.05 12.15 18.05 12.75 L 18.05 19.55 Q 18.05 21.35 16.25 21.35 L 9.05 21.35 Q 7.25 21.35 7.25 19.55 L 7.25 12.75 Q 7.25 12.15 6.74 12.46 L 6.15 12.81 Q 5.25 13.35 4.77 12.25 L 3.69 9.81 Q 3.05 8.35 4.40 7.48 Z',
          fill: 'url(#gicon-shirt-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-shirt-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-shirt-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.81 5.29 Q 8.65 4.75 9.58 5.12 L 11.91 6.05 Q 12.65 6.35 13.39 6.05 L 15.72 5.12 Q 16.65 4.75 17.49 5.29 L 20.90 7.48 Q 22.25 8.35 21.61 9.81 L 20.53 12.25 Q 20.05 13.35 19.15 12.81 L 18.56 12.46 Q 18.05 12.15 18.05 12.75 L 18.05 19.55 Q 18.05 21.35 16.25 21.35 L 9.05 21.35 Q 7.25 21.35 7.25 19.55 L 7.25 12.75 Q 7.25 12.15 6.74 12.46 L 6.15 12.81 Q 5.25 13.35 4.77 12.25 L 3.69 9.81 Q 3.05 8.35 4.40 7.48 Z',
              fill: 'url(#gicon-shirt-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.16 4.54 Q 8.00 4.00 8.93 4.37 L 11.26 5.30 Q 12.00 5.60 12.74 5.30 L 15.07 4.37 Q 16.00 4.00 16.84 4.54 L 20.25 6.73 Q 21.60 7.60 20.96 9.06 L 19.88 11.50 Q 19.40 12.60 18.50 12.06 L 17.91 11.71 Q 17.40 11.40 17.40 12.00 L 17.40 18.80 Q 17.40 20.60 15.60 20.60 L 8.40 20.60 Q 6.60 20.60 6.60 18.80 L 6.60 12.00 Q 6.60 11.40 6.09 11.71 L 5.50 12.06 Q 4.60 12.60 4.12 11.50 L 3.04 9.06 Q 2.40 7.60 3.75 6.73 Z',
      fill: 'url(#gicon-shirt-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.16 4.54 Q 8.00 4.00 8.93 4.37 L 11.26 5.30 Q 12.00 5.60 12.74 5.30 L 15.07 4.37 Q 16.00 4.00 16.84 4.54 L 20.25 6.73 Q 21.60 7.60 20.96 9.06 L 19.88 11.50 Q 19.40 12.60 18.50 12.06 L 17.91 11.71 Q 17.40 11.40 17.40 12.00 L 17.40 18.80 Q 17.40 20.60 15.60 20.60 L 8.40 20.60 Q 6.60 20.60 6.60 18.80 L 6.60 12.00 Q 6.60 11.40 6.09 11.71 L 5.50 12.06 Q 4.60 12.60 4.12 11.50 L 3.04 9.06 Q 2.40 7.60 3.75 6.73 Z M 4.25 7.30 Q 3.34 7.88 3.78 8.87 L 4.67 10.90 Q 4.94 11.52 5.52 11.17 L 7.05 10.26 Q 7.35 10.08 7.35 10.43 L 7.35 18.58 Q 7.35 19.85 8.62 19.85 L 15.37 19.85 Q 16.65 19.85 16.65 18.58 L 16.65 10.43 Q 16.65 10.08 16.95 10.26 L 18.48 11.17 Q 19.06 11.52 19.33 10.90 L 20.22 8.87 Q 20.66 7.88 19.75 7.30 L 16.32 5.10 Q 15.92 4.84 15.48 5.02 L 12.32 6.28 Q 12.00 6.41 11.68 6.28 L 8.52 5.02 Q 8.08 4.84 7.68 5.10 Z',
      fill: 'url(#gicon-shirt-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.57 5.50 A 3.80 3.80 0 0 1 8.43 5.50 A 0.80 0.80 0 0 1 9.93 4.95 A 2.20 2.20 0 0 0 14.07 4.95 A 0.80 0.80 0 0 1 15.57 5.50 Z',
      fill: 'url(#gicon-shirt-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
