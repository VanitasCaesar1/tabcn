import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'medal',
  name: 'Medal',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-medal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-medal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 14.40 A 6.80 6.80 0 1 1 18.80 14.40 A 6.80 6.80 0 1 1 5.20 14.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-medal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 14.40 A 6.80 6.80 0 1 1 18.80 14.40 A 6.80 6.80 0 1 1 5.20 14.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-medal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.95,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-medal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-medal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.03,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-medal-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-medal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.63 3.19 Q 4.20 2.40 5.10 2.40 L 7.70 2.40 Q 8.60 2.40 9.03 3.19 L 11.57 7.81 Q 12.00 8.60 11.10 8.60 L 8.50 8.60 Q 7.60 8.60 7.17 7.81 Z M 14.97 3.19 Q 15.40 2.40 16.30 2.40 L 18.90 2.40 Q 19.80 2.40 19.37 3.19 L 16.83 7.81 Q 16.40 8.60 15.50 8.60 L 12.90 8.60 Q 12.00 8.60 12.43 7.81 Z M 5.85 15.15 A 6.80 6.80 0 1 1 19.45 15.15 A 6.80 6.80 0 1 1 5.85 15.15 Z',
          fill: 'url(#gicon-medal-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-medal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-medal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.63 3.19 Q 4.20 2.40 5.10 2.40 L 7.70 2.40 Q 8.60 2.40 9.03 3.19 L 11.57 7.81 Q 12.00 8.60 11.10 8.60 L 8.50 8.60 Q 7.60 8.60 7.17 7.81 Z M 14.97 3.19 Q 15.40 2.40 16.30 2.40 L 18.90 2.40 Q 19.80 2.40 19.37 3.19 L 16.83 7.81 Q 16.40 8.60 15.50 8.60 L 12.90 8.60 Q 12.00 8.60 12.43 7.81 Z M 5.85 15.15 A 6.80 6.80 0 1 1 19.45 15.15 A 6.80 6.80 0 1 1 5.85 15.15 Z',
              fill: 'url(#gicon-medal-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 14.40 A 6.80 6.80 0 1 1 18.80 14.40 A 6.80 6.80 0 1 1 5.20 14.40 Z',
      fill: 'url(#gicon-medal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 14.40 A 6.80 6.80 0 1 1 18.80 14.40 A 6.80 6.80 0 1 1 5.20 14.40 Z M 5.95 14.40 A 6.05 6.05 0 1 0 18.05 14.40 A 6.05 6.05 0 1 0 5.95 14.40 Z',
      fill: 'url(#gicon-medal-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.84 11.37 Q 12.00 11.00 12.16 11.37 L 12.81 12.92 Q 12.91 13.15 13.16 13.17 L 14.84 13.31 Q 15.23 13.35 14.93 13.61 L 13.66 14.71 Q 13.47 14.88 13.53 15.12 L 13.91 16.76 Q 14.00 17.15 13.66 16.94 L 12.21 16.08 Q 12.00 15.95 11.79 16.08 L 10.34 16.94 Q 10.00 17.15 10.09 16.76 L 10.47 15.12 Q 10.53 14.88 10.34 14.71 L 9.07 13.61 Q 8.77 13.35 9.16 13.31 L 10.84 13.17 Q 11.09 13.15 11.19 12.92 Z',
      fill: 'url(#gicon-medal-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
