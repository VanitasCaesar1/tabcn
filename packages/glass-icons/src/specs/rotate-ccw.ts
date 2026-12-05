import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'rotate-ccw',
  name: 'Rotate ccw',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-rotate-ccw-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-ccw-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.92 16.30 A 9.15 9.15 0 1 0 9.94 3.08 L 9.49 1.14 L 6.63 6.63 L 11.09 8.05 L 10.64 6.11 A 6.05 6.05 0 1 1 6.66 14.84 A 1.55 1.55 0 0 0 3.92 16.30 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-ccw-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.92 16.30 A 9.15 9.15 0 1 0 9.94 3.08 L 9.49 1.14 L 6.63 6.63 L 11.09 8.05 L 10.64 6.11 A 6.05 6.05 0 1 1 6.66 14.84 A 1.55 1.55 0 0 0 3.92 16.30 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-ccw-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-ccw-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 0.86,
      x2: 0,
      y2: 23.14,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-ccw-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 0.86,
      x2: 0,
      y2: 14.67,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-ccw-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.92 16.30 A 9.15 9.15 0 1 0 9.94 3.08 L 9.49 1.14 L 6.63 6.63 L 11.09 8.05 L 10.64 6.11 A 6.05 6.05 0 1 1 6.66 14.84 A 1.55 1.55 0 0 0 3.92 16.30 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-ccw-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.70 16.98 A 9.00 9.00 0 1 0 10.32 4.06 L 9.92 2.56 L 7.28 7.38 L 11.45 8.26 L 11.05 6.76 A 6.20 6.20 0 1 1 7.18 15.66 A 1.40 1.40 0 0 0 4.70 16.98 Z',
          fill: 'url(#gicon-rotate-ccw-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-ccw-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-rotate-ccw-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.70 16.98 A 9.00 9.00 0 1 0 10.32 4.06 L 9.92 2.56 L 7.28 7.38 L 11.45 8.26 L 11.05 6.76 A 6.20 6.20 0 1 1 7.18 15.66 A 1.40 1.40 0 0 0 4.70 16.98 Z',
              fill: 'url(#gicon-rotate-ccw-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.92 16.30 A 9.15 9.15 0 1 0 9.94 3.08 L 9.49 1.14 L 6.63 6.63 L 11.09 8.05 L 10.64 6.11 A 6.05 6.05 0 1 1 6.66 14.84 A 1.55 1.55 0 0 0 3.92 16.30 Z',
      fill: 'url(#gicon-rotate-ccw-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-ccw-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 3.92 16.30 A 9.15 9.15 0 1 0 9.94 3.08 L 9.49 1.14 L 6.63 6.63 L 11.09 8.05 L 10.64 6.11 A 6.05 6.05 0 1 1 6.66 14.84 A 1.55 1.55 0 0 0 3.92 16.30 Z',
          fill: 'none',
          stroke: 'url(#gicon-rotate-ccw-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
