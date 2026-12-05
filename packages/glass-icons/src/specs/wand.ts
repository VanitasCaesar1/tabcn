import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wand',
  name: 'Wand',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wand-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wand-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 14.82 3.73 Q 15.20 2.80 15.58 3.73 L 16.56 6.14 Q 16.93 7.07 17.86 7.44 L 20.27 8.42 Q 21.20 8.80 20.27 9.18 L 17.86 10.16 Q 16.93 10.53 16.56 11.46 L 15.58 13.87 Q 15.20 14.80 14.82 13.87 L 13.84 11.46 Q 13.47 10.53 12.54 10.16 L 10.13 9.18 Q 9.20 8.80 10.13 8.42 L 12.54 7.44 Q 13.47 7.07 13.84 6.14 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wand-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 14.82 3.73 Q 15.20 2.80 15.58 3.73 L 16.56 6.14 Q 16.93 7.07 17.86 7.44 L 20.27 8.42 Q 21.20 8.80 20.27 9.18 L 17.86 10.16 Q 16.93 10.53 16.56 11.46 L 15.58 13.87 Q 15.20 14.80 14.82 13.87 L 13.84 11.46 Q 13.47 10.53 12.54 10.16 L 10.13 9.18 Q 9.20 8.80 10.13 8.42 L 12.54 7.44 Q 13.47 7.07 13.84 6.14 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.55,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 10.24,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.7,
      x2: 0,
      y2: 9.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wand-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.77 21.57 L 13.97 12.37 A 1.65 1.65 0 0 0 11.63 10.03 L 2.43 19.23 A 1.65 1.65 0 0 0 4.77 21.57 Z M 15.47 4.48 Q 15.85 3.55 16.23 4.48 L 17.21 6.89 Q 17.58 7.82 18.51 8.19 L 20.92 9.17 Q 21.85 9.55 20.92 9.93 L 18.51 10.91 Q 17.58 11.28 17.21 12.21 L 16.23 14.62 Q 15.85 15.55 15.47 14.62 L 14.49 12.21 Q 14.12 11.28 13.19 10.91 L 10.78 9.93 Q 9.85 9.55 10.78 9.17 L 13.19 8.19 Q 14.12 7.82 14.49 6.89 Z',
          fill: 'url(#gicon-wand-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wand-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wand-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.77 21.57 L 13.97 12.37 A 1.65 1.65 0 0 0 11.63 10.03 L 2.43 19.23 A 1.65 1.65 0 0 0 4.77 21.57 Z M 15.47 4.48 Q 15.85 3.55 16.23 4.48 L 17.21 6.89 Q 17.58 7.82 18.51 8.19 L 20.92 9.17 Q 21.85 9.55 20.92 9.93 L 18.51 10.91 Q 17.58 11.28 17.21 12.21 L 16.23 14.62 Q 15.85 15.55 15.47 14.62 L 14.49 12.21 Q 14.12 11.28 13.19 10.91 L 10.78 9.93 Q 9.85 9.55 10.78 9.17 L 13.19 8.19 Q 14.12 7.82 14.49 6.89 Z',
              fill: 'url(#gicon-wand-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 14.82 3.73 Q 15.20 2.80 15.58 3.73 L 16.56 6.14 Q 16.93 7.07 17.86 7.44 L 20.27 8.42 Q 21.20 8.80 20.27 9.18 L 17.86 10.16 Q 16.93 10.53 16.56 11.46 L 15.58 13.87 Q 15.20 14.80 14.82 13.87 L 13.84 11.46 Q 13.47 10.53 12.54 10.16 L 10.13 9.18 Q 9.20 8.80 10.13 8.42 L 12.54 7.44 Q 13.47 7.07 13.84 6.14 Z',
      fill: 'url(#gicon-wand-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.82 3.73 Q 15.20 2.80 15.58 3.73 L 16.56 6.14 Q 16.93 7.07 17.86 7.44 L 20.27 8.42 Q 21.20 8.80 20.27 9.18 L 17.86 10.16 Q 16.93 10.53 16.56 11.46 L 15.58 13.87 Q 15.20 14.80 14.82 13.87 L 13.84 11.46 Q 13.47 10.53 12.54 10.16 L 10.13 9.18 Q 9.20 8.80 10.13 8.42 L 12.54 7.44 Q 13.47 7.07 13.84 6.14 Z M 14.22 7.20 Q 14.04 7.64 13.60 7.82 L 11.63 8.62 Q 11.19 8.80 11.63 8.98 L 13.60 9.78 Q 14.04 9.96 14.22 10.40 L 15.02 12.37 Q 15.20 12.81 15.38 12.37 L 16.18 10.40 Q 16.36 9.96 16.80 9.78 L 18.77 8.98 Q 19.21 8.80 18.77 8.62 L 16.80 7.82 Q 16.36 7.64 16.18 7.20 L 15.38 5.23 Q 15.20 4.79 15.02 5.23 Z',
      fill: 'url(#gicon-wand-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.25 4.12 Q 6.40 3.70 6.55 4.12 L 6.96 5.27 Q 7.11 5.69 7.53 5.84 L 8.68 6.25 Q 9.10 6.40 8.68 6.55 L 7.53 6.96 Q 7.11 7.11 6.96 7.53 L 6.55 8.68 Q 6.40 9.10 6.25 8.68 L 5.84 7.53 Q 5.69 7.11 5.27 6.96 L 4.12 6.55 Q 3.70 6.40 4.12 6.25 L 5.27 5.84 Q 5.69 5.69 5.84 5.27 Z',
      fill: 'url(#gicon-wand-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
