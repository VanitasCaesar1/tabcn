import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'iteration-cw',
  name: 'Iteration CW',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-iteration-cw-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-iteration-cw-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.34 15.57 A 8.45 8.45 0 1 1 19.09 16.60 L 20.55 17.56 L 15.04 18.53 L 15.52 14.29 L 16.99 15.24 A 5.95 5.95 0 1 0 6.61 14.51 A 1.25 1.25 0 0 1 4.34 15.57 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-iteration-cw-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.34 15.57 A 8.45 8.45 0 1 1 19.09 16.60 L 20.55 17.56 L 15.04 18.53 L 15.52 14.29 L 16.99 15.24 A 5.95 5.95 0 1 0 6.61 14.51 A 1.25 1.25 0 0 1 4.34 15.57 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-iteration-cw-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-iteration-cw-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-iteration-cw-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-iteration-cw-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.34 15.57 A 8.45 8.45 0 1 1 19.09 16.60 L 20.55 17.56 L 15.04 18.53 L 15.52 14.29 L 16.99 15.24 A 5.95 5.95 0 1 0 6.61 14.51 A 1.25 1.25 0 0 1 4.34 15.57 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-iteration-cw-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 17.60 A 2.60 2.60 0 1 1 9.40 17.60 A 2.60 2.60 0 1 1 4.20 17.60 Z M 4.99 16.15 A 8.40 8.40 0 1 1 19.64 17.17 L 21.07 18.10 L 15.64 19.13 L 16.21 14.94 L 17.63 15.87 A 6.00 6.00 0 1 0 7.16 15.14 A 1.20 1.20 0 0 1 4.99 16.15 Z',
          fill: 'url(#gicon-iteration-cw-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-iteration-cw-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-iteration-cw-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.20 17.60 A 2.60 2.60 0 1 1 9.40 17.60 A 2.60 2.60 0 1 1 4.20 17.60 Z M 4.99 16.15 A 8.40 8.40 0 1 1 19.64 17.17 L 21.07 18.10 L 15.64 19.13 L 16.21 14.94 L 17.63 15.87 A 6.00 6.00 0 1 0 7.16 15.14 A 1.20 1.20 0 0 1 4.99 16.15 Z',
              fill: 'url(#gicon-iteration-cw-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.34 15.57 A 8.45 8.45 0 1 1 19.09 16.60 L 20.55 17.56 L 15.04 18.53 L 15.52 14.29 L 16.99 15.24 A 5.95 5.95 0 1 0 6.61 14.51 A 1.25 1.25 0 0 1 4.34 15.57 Z',
      fill: 'url(#gicon-iteration-cw-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-iteration-cw-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 4.34 15.57 A 8.45 8.45 0 1 1 19.09 16.60 L 20.55 17.56 L 15.04 18.53 L 15.52 14.29 L 16.99 15.24 A 5.95 5.95 0 1 0 6.61 14.51 A 1.25 1.25 0 0 1 4.34 15.57 Z',
          fill: 'none',
          stroke: 'url(#gicon-iteration-cw-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
