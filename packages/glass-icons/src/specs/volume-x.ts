import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'volume-x',
  name: 'Volume x',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-volume-x-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-volume-x-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.30 8.70 Q 8.00 8.70 8.55 8.27 L 12.54 5.18 Q 13.80 4.20 13.80 5.80 L 13.80 18.20 Q 13.80 19.80 12.54 18.82 L 8.55 15.73 Q 8.00 15.30 7.30 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volume-x-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.30 8.70 Q 8.00 8.70 8.55 8.27 L 12.54 5.18 Q 13.80 4.20 13.80 5.80 L 13.80 18.20 Q 13.80 19.80 12.54 18.82 L 8.55 15.73 Q 8.00 15.30 7.30 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-x-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.95,
      x2: 0,
      y2: 20.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-x-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-x-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 13.87,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-x-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 14.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-volume-x-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.40 8.40 L 6.00 8.40 A 2.20 2.20 0 0 1 8.20 10.60 L 8.20 13.40 A 2.20 2.20 0 0 1 6.00 15.60 L 4.40 15.60 A 2.20 2.20 0 0 1 2.20 13.40 L 2.20 10.60 A 2.20 2.20 0 0 1 4.40 8.40 Z M 4.65 11.05 Q 4.65 9.45 6.25 9.45 L 7.95 9.45 Q 8.65 9.45 9.20 9.02 L 13.19 5.93 Q 14.45 4.95 14.45 6.55 L 14.45 18.95 Q 14.45 20.55 13.19 19.57 L 9.20 16.48 Q 8.65 16.05 7.95 16.05 L 6.25 16.05 Q 4.65 16.05 4.65 14.45 Z',
          fill: 'url(#gicon-volume-x-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-volume-x-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-volume-x-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.40 8.40 L 6.00 8.40 A 2.20 2.20 0 0 1 8.20 10.60 L 8.20 13.40 A 2.20 2.20 0 0 1 6.00 15.60 L 4.40 15.60 A 2.20 2.20 0 0 1 2.20 13.40 L 2.20 10.60 A 2.20 2.20 0 0 1 4.40 8.40 Z M 4.65 11.05 Q 4.65 9.45 6.25 9.45 L 7.95 9.45 Q 8.65 9.45 9.20 9.02 L 13.19 5.93 Q 14.45 4.95 14.45 6.55 L 14.45 18.95 Q 14.45 20.55 13.19 19.57 L 9.20 16.48 Q 8.65 16.05 7.95 16.05 L 6.25 16.05 Q 4.65 16.05 4.65 14.45 Z',
              fill: 'url(#gicon-volume-x-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.30 8.70 Q 8.00 8.70 8.55 8.27 L 12.54 5.18 Q 13.80 4.20 13.80 5.80 L 13.80 18.20 Q 13.80 19.80 12.54 18.82 L 8.55 15.73 Q 8.00 15.30 7.30 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
      fill: 'url(#gicon-volume-x-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.30 8.70 Q 8.00 8.70 8.55 8.27 L 12.54 5.18 Q 13.80 4.20 13.80 5.80 L 13.80 18.20 Q 13.80 19.80 12.54 18.82 L 8.55 15.73 Q 8.00 15.30 7.30 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z M 4.75 13.48 Q 4.75 14.55 5.83 14.55 L 7.91 14.55 Q 8.26 14.55 8.53 14.76 L 12.20 17.61 Q 13.05 18.27 13.05 17.19 L 13.05 6.81 Q 13.05 5.73 12.20 6.39 L 8.53 9.24 Q 8.26 9.45 7.91 9.45 L 5.83 9.45 Q 4.75 9.45 4.75 10.52 Z',
      fill: 'url(#gicon-volume-x-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.02 10.55 Q 18.20 10.73 18.38 10.55 L 18.92 10.01 Q 19.51 9.42 20.08 9.99 L 20.21 10.12 Q 20.78 10.69 20.19 11.28 L 19.65 11.82 Q 19.47 12.00 19.65 12.18 L 20.19 12.72 Q 20.78 13.31 20.21 13.88 L 20.08 14.01 Q 19.51 14.58 18.92 13.99 L 18.38 13.45 Q 18.20 13.27 18.02 13.45 L 17.48 13.99 Q 16.89 14.58 16.32 14.01 L 16.19 13.88 Q 15.62 13.31 16.21 12.72 L 16.75 12.18 Q 16.93 12.00 16.75 11.82 L 16.21 11.28 Q 15.62 10.69 16.19 10.12 L 16.32 9.99 Q 16.89 9.42 17.48 10.01 Z',
      fill: 'url(#gicon-volume-x-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
