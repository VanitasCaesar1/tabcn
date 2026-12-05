import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'key-square',
  name: 'Key square',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-key-square-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-key-square-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.81 10.81 Q 11.40 9.40 12.81 7.99 L 14.99 5.81 Q 16.40 4.40 17.81 5.81 L 18.79 6.79 Q 20.20 8.20 18.79 9.61 L 16.61 11.79 Q 15.20 13.20 13.79 11.79 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-key-square-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.81 10.81 Q 11.40 9.40 12.81 7.99 L 14.99 5.81 Q 16.40 4.40 17.81 5.81 L 18.79 6.79 Q 20.20 8.20 18.79 9.61 L 16.61 11.79 Q 15.20 13.20 13.79 11.79 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-key-square-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.1,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-key-square-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-key-square-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 9.86,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-key-square-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.95,
      x2: 0,
      y2: 9.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-key-square-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.48 13.28 L 4.68 21.08 A 1.25 1.25 0 0 1 2.92 19.32 L 10.72 11.52 A 1.25 1.25 0 0 1 12.48 13.28 Z M 7.58 16.42 L 9.58 18.42 A 1.10 1.10 0 0 1 8.02 19.98 L 6.02 17.98 A 1.10 1.10 0 0 1 7.58 16.42 Z M 5.14 18.86 L 6.94 20.66 A 1.05 1.05 0 0 1 5.46 22.14 L 3.66 20.34 A 1.05 1.05 0 0 1 5.14 18.86 Z M 13.41 11.51 Q 12.00 10.10 13.41 8.69 L 15.59 6.51 Q 17.00 5.10 18.41 6.51 L 19.39 7.49 Q 20.80 8.90 19.39 10.31 L 17.21 12.49 Q 15.80 13.90 14.39 12.49 Z',
          fill: 'url(#gicon-key-square-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-key-square-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-key-square-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.48 13.28 L 4.68 21.08 A 1.25 1.25 0 0 1 2.92 19.32 L 10.72 11.52 A 1.25 1.25 0 0 1 12.48 13.28 Z M 7.58 16.42 L 9.58 18.42 A 1.10 1.10 0 0 1 8.02 19.98 L 6.02 17.98 A 1.10 1.10 0 0 1 7.58 16.42 Z M 5.14 18.86 L 6.94 20.66 A 1.05 1.05 0 0 1 5.46 22.14 L 3.66 20.34 A 1.05 1.05 0 0 1 5.14 18.86 Z M 13.41 11.51 Q 12.00 10.10 13.41 8.69 L 15.59 6.51 Q 17.00 5.10 18.41 6.51 L 19.39 7.49 Q 20.80 8.90 19.39 10.31 L 17.21 12.49 Q 15.80 13.90 14.39 12.49 Z',
              fill: 'url(#gicon-key-square-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.81 10.81 Q 11.40 9.40 12.81 7.99 L 14.99 5.81 Q 16.40 4.40 17.81 5.81 L 18.79 6.79 Q 20.20 8.20 18.79 9.61 L 16.61 11.79 Q 15.20 13.20 13.79 11.79 Z',
      fill: 'url(#gicon-key-square-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.81 10.81 Q 11.40 9.40 12.81 7.99 L 14.99 5.81 Q 16.40 4.40 17.81 5.81 L 18.79 6.79 Q 20.20 8.20 18.79 9.61 L 16.61 11.79 Q 15.20 13.20 13.79 11.79 Z M 14.16 11.10 Q 15.20 12.14 16.24 11.10 L 18.10 9.24 Q 19.14 8.20 18.10 7.16 L 17.44 6.50 Q 16.40 5.46 15.36 6.50 L 13.50 8.36 Q 12.46 9.40 13.50 10.44 Z',
      fill: 'url(#gicon-key-square-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.75 8.20 A 1.25 1.25 0 1 1 17.25 8.20 A 1.25 1.25 0 1 1 14.75 8.20 Z',
      fill: 'url(#gicon-key-square-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
