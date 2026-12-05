import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mouse-pointer',
  name: 'Mouse pointer',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mouse-pointer-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-pointer-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.01 4.13 Q 4.60 3.00 5.67 3.54 L 19.02 10.30 Q 20.00 10.80 18.98 11.20 L 14.14 13.11 Q 13.40 13.40 13.11 14.14 L 11.20 18.98 Q 10.80 20.00 10.42 18.97 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-pointer-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.01 4.13 Q 4.60 3.00 5.67 3.54 L 19.02 10.30 Q 20.00 10.80 18.98 11.20 L 14.14 13.11 Q 13.40 13.40 13.11 14.14 L 11.20 18.98 Q 10.80 20.00 10.42 18.97 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-pointer-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-pointer-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-pointer-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13.54,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mouse-pointer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.86 5.08 Q 5.45 3.95 6.52 4.49 L 19.87 11.25 Q 20.85 11.75 19.83 12.15 L 14.99 14.06 Q 14.25 14.35 13.96 15.09 L 12.05 19.93 Q 11.65 20.95 11.27 19.92 Z',
          fill: 'url(#gicon-mouse-pointer-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mouse-pointer-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mouse-pointer-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.86 5.08 Q 5.45 3.95 6.52 4.49 L 19.87 11.25 Q 20.85 11.75 19.83 12.15 L 14.99 14.06 Q 14.25 14.35 13.96 15.09 L 12.05 19.93 Q 11.65 20.95 11.27 19.92 Z',
              fill: 'url(#gicon-mouse-pointer-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.01 4.13 Q 4.60 3.00 5.67 3.54 L 19.02 10.30 Q 20.00 10.80 18.98 11.20 L 14.14 13.11 Q 13.40 13.40 13.11 14.14 L 11.20 18.98 Q 10.80 20.00 10.42 18.97 Z',
      fill: 'url(#gicon-mouse-pointer-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.01 4.13 Q 4.60 3.00 5.67 3.54 L 19.02 10.30 Q 20.00 10.80 18.98 11.20 L 14.14 13.11 Q 13.40 13.40 13.11 14.14 L 11.20 18.98 Q 10.80 20.00 10.42 18.97 Z M 10.63 17.34 Q 10.83 17.89 11.04 17.35 L 12.69 13.15 Q 12.82 12.82 13.15 12.69 L 17.64 10.93 Q 18.17 10.71 17.66 10.45 L 6.56 4.83 Q 5.96 4.53 6.19 5.16 Z',
      fill: 'url(#gicon-mouse-pointer-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
