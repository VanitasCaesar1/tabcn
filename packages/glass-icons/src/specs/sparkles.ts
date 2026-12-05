import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sparkles',
  name: 'Sparkles',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'custom-sparkles-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'custom-sparkles-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.10 6.34 Q 9.65 5.05 10.20 6.34 L 11.54 9.52 Q 12.09 10.81 13.38 11.36 L 16.56 12.70 Q 17.85 13.25 16.56 13.80 L 13.38 15.14 Q 12.09 15.69 11.54 16.98 L 10.20 20.16 Q 9.65 21.45 9.10 20.16 L 7.76 16.98 Q 7.21 15.69 5.92 15.14 L 2.74 13.80 Q 1.45 13.25 2.74 12.70 L 5.92 11.36 Q 7.21 10.81 7.76 9.52 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'custom-sparkles-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.10 6.34 Q 9.65 5.05 10.20 6.34 L 11.54 9.52 Q 12.09 10.81 13.38 11.36 L 16.56 12.70 Q 17.85 13.25 16.56 13.80 L 13.38 15.14 Q 12.09 15.69 11.54 16.98 L 10.20 20.16 Q 9.65 21.45 9.10 20.16 L 7.76 16.98 Q 7.21 15.69 5.92 15.14 L 2.74 13.80 Q 1.45 13.25 2.74 12.70 L 5.92 11.36 Q 7.21 10.81 7.76 9.52 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-sparkles-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-sparkles-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.05,
      x2: 0,
      y2: 21.45,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-sparkles-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.05,
      x2: 0,
      y2: 15.22,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'custom-sparkles-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.5,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#custom-sparkles-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.27 3.22 Q 15.65 2.30 16.03 3.22 L 16.86 5.23 Q 17.24 6.16 18.17 6.54 L 20.18 7.37 Q 21.10 7.75 20.18 8.13 L 18.17 8.96 Q 17.24 9.34 16.86 10.27 L 16.03 12.28 Q 15.65 13.20 15.27 12.28 L 14.44 10.27 Q 14.06 9.34 13.13 8.96 L 11.12 8.13 Q 10.20 7.75 11.12 7.37 L 13.13 6.54 Q 14.06 6.16 14.44 5.23 Z',
          fill: 'url(#custom-sparkles-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-sparkles-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#custom-sparkles-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 15.27 3.22 Q 15.65 2.30 16.03 3.22 L 16.86 5.23 Q 17.24 6.16 18.17 6.54 L 20.18 7.37 Q 21.10 7.75 20.18 8.13 L 18.17 8.96 Q 17.24 9.34 16.86 10.27 L 16.03 12.28 Q 15.65 13.20 15.27 12.28 L 14.44 10.27 Q 14.06 9.34 13.13 8.96 L 11.12 8.13 Q 10.20 7.75 11.12 7.37 L 13.13 6.54 Q 14.06 6.16 14.44 5.23 Z',
              fill: 'url(#custom-sparkles-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.10 6.34 Q 9.65 5.05 10.20 6.34 L 11.54 9.52 Q 12.09 10.81 13.38 11.36 L 16.56 12.70 Q 17.85 13.25 16.56 13.80 L 13.38 15.14 Q 12.09 15.69 11.54 16.98 L 10.20 20.16 Q 9.65 21.45 9.10 20.16 L 7.76 16.98 Q 7.21 15.69 5.92 15.14 L 2.74 13.80 Q 1.45 13.25 2.74 12.70 L 5.92 11.36 Q 7.21 10.81 7.76 9.52 Z',
      fill: 'url(#custom-sparkles-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.10 6.34 Q 9.65 5.05 10.20 6.34 L 11.54 9.52 Q 12.09 10.81 13.38 11.36 L 16.56 12.70 Q 17.85 13.25 16.56 13.80 L 13.38 15.14 Q 12.09 15.69 11.54 16.98 L 10.20 20.16 Q 9.65 21.45 9.10 20.16 L 7.76 16.98 Q 7.21 15.69 5.92 15.14 L 2.74 13.80 Q 1.45 13.25 2.74 12.70 L 5.92 11.36 Q 7.21 10.81 7.76 9.52 Z M 8.12 10.58 Q 7.78 11.38 6.98 11.72 L 4.18 12.91 Q 3.37 13.25 4.18 13.59 L 6.98 14.78 Q 7.78 15.12 8.12 15.92 L 9.31 18.72 Q 9.65 19.53 9.99 18.72 L 11.18 15.92 Q 11.52 15.12 12.32 14.78 L 15.12 13.59 Q 15.93 13.25 15.12 12.91 L 12.32 11.72 Q 11.52 11.38 11.18 10.58 L 9.99 7.78 Q 9.65 6.97 9.31 7.78 Z',
      fill: 'url(#custom-sparkles-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.92 15.03 Q 18.15 14.50 18.38 15.03 L 18.86 16.18 Q 19.08 16.72 19.62 16.94 L 20.77 17.42 Q 21.30 17.65 20.77 17.88 L 19.62 18.36 Q 19.08 18.58 18.86 19.12 L 18.38 20.27 Q 18.15 20.80 17.92 20.27 L 17.44 19.12 Q 17.22 18.58 16.68 18.36 L 15.53 17.88 Q 15.00 17.65 15.53 17.42 L 16.68 16.94 Q 17.22 16.72 17.44 16.18 Z',
      fill: 'url(#custom-sparkles-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
