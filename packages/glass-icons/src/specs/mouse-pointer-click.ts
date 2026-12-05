import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mouse-pointer-click',
  name: 'Mouse pointer click',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mouse-pointer-click-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-pointer-click-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.60 10.33 Q 9.20 9.20 10.31 9.65 L 20.18 13.59 Q 21.20 14.00 20.18 14.42 L 16.54 15.90 Q 15.80 16.20 15.50 16.94 L 14.02 20.58 Q 13.60 21.60 13.23 20.56 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-pointer-click-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.60 10.33 Q 9.20 9.20 10.31 9.65 L 20.18 13.59 Q 21.20 14.00 20.18 14.42 L 16.54 15.90 Q 15.80 16.20 15.50 16.94 L 14.02 20.58 Q 13.60 21.60 13.23 20.56 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-pointer-click-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 22.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-pointer-click-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-pointer-click-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 16.89,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mouse-pointer-click-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 8.20 L 5.00 8.20 A 1.00 1.00 0 0 1 6.00 9.20 L 6.00 9.20 A 1.00 1.00 0 0 1 5.00 10.20 L 3.60 10.20 A 1.00 1.00 0 0 1 2.60 9.20 L 2.60 9.20 A 1.00 1.00 0 0 1 3.60 8.20 Z M 9.20 2.60 L 9.20 2.60 A 1.00 1.00 0 0 1 10.20 3.60 L 10.20 5.00 A 1.00 1.00 0 0 1 9.20 6.00 L 9.20 6.00 A 1.00 1.00 0 0 1 8.20 5.00 L 8.20 3.60 A 1.00 1.00 0 0 1 9.20 2.60 Z M 4.37 5.77 Q 3.80 5.20 4.37 4.63 L 4.63 4.37 Q 5.20 3.80 5.77 4.37 L 7.03 5.63 Q 7.60 6.20 7.03 6.77 L 6.77 7.03 Q 6.20 7.60 5.63 7.03 Z M 10.30 11.13 Q 9.90 10.00 11.01 10.45 L 20.88 14.39 Q 21.90 14.80 20.88 15.22 L 17.24 16.70 Q 16.50 17.00 16.20 17.74 L 14.72 21.38 Q 14.30 22.40 13.93 21.36 Z',
          fill: 'url(#gicon-mouse-pointer-click-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mouse-pointer-click-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mouse-pointer-click-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 8.20 L 5.00 8.20 A 1.00 1.00 0 0 1 6.00 9.20 L 6.00 9.20 A 1.00 1.00 0 0 1 5.00 10.20 L 3.60 10.20 A 1.00 1.00 0 0 1 2.60 9.20 L 2.60 9.20 A 1.00 1.00 0 0 1 3.60 8.20 Z M 9.20 2.60 L 9.20 2.60 A 1.00 1.00 0 0 1 10.20 3.60 L 10.20 5.00 A 1.00 1.00 0 0 1 9.20 6.00 L 9.20 6.00 A 1.00 1.00 0 0 1 8.20 5.00 L 8.20 3.60 A 1.00 1.00 0 0 1 9.20 2.60 Z M 4.37 5.77 Q 3.80 5.20 4.37 4.63 L 4.63 4.37 Q 5.20 3.80 5.77 4.37 L 7.03 5.63 Q 7.60 6.20 7.03 6.77 L 6.77 7.03 Q 6.20 7.60 5.63 7.03 Z M 10.30 11.13 Q 9.90 10.00 11.01 10.45 L 20.88 14.39 Q 21.90 14.80 20.88 15.22 L 17.24 16.70 Q 16.50 17.00 16.20 17.74 L 14.72 21.38 Q 14.30 22.40 13.93 21.36 Z',
              fill: 'url(#gicon-mouse-pointer-click-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.60 10.33 Q 9.20 9.20 10.31 9.65 L 20.18 13.59 Q 21.20 14.00 20.18 14.42 L 16.54 15.90 Q 15.80 16.20 15.50 16.94 L 14.02 20.58 Q 13.60 21.60 13.23 20.56 Z',
      fill: 'url(#gicon-mouse-pointer-click-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 10.33 Q 9.20 9.20 10.31 9.65 L 20.18 13.59 Q 21.20 14.00 20.18 14.42 L 16.54 15.90 Q 15.80 16.20 15.50 16.94 L 14.02 20.58 Q 13.60 21.60 13.23 20.56 Z M 13.46 18.95 Q 13.65 19.49 13.87 18.96 L 15.09 15.95 Q 15.22 15.62 15.55 15.49 L 18.66 14.22 Q 19.20 14.01 18.66 13.79 L 11.09 10.76 Q 10.46 10.51 10.69 11.15 Z',
      fill: 'url(#gicon-mouse-pointer-click-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
