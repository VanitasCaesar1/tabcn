import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bluetooth-searching',
  name: 'Bluetooth searching',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bluetooth-searching-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bluetooth-searching-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.60 3.30 Q 10.60 2.60 11.13 3.06 L 15.72 7.01 Q 16.40 7.60 15.76 8.24 L 12.28 11.72 Q 12.00 12.00 12.28 12.28 L 15.76 15.76 Q 16.40 16.40 15.72 16.99 L 11.13 20.94 Q 10.60 21.40 10.60 20.70 L 10.60 15.00 Q 10.60 14.60 10.29 14.86 L 7.41 17.28 Q 6.80 17.80 6.26 17.21 L 5.54 16.39 Q 5.00 15.80 5.58 15.25 L 8.71 12.28 Q 9.00 12.00 8.71 11.72 L 5.58 8.75 Q 5.00 8.20 5.54 7.61 L 6.26 6.79 Q 6.80 6.20 7.41 6.72 L 10.29 9.14 Q 10.60 9.40 10.60 9.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bluetooth-searching-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.60 3.30 Q 10.60 2.60 11.13 3.06 L 15.72 7.01 Q 16.40 7.60 15.76 8.24 L 12.28 11.72 Q 12.00 12.00 12.28 12.28 L 15.76 15.76 Q 16.40 16.40 15.72 16.99 L 11.13 20.94 Q 10.60 21.40 10.60 20.70 L 10.60 15.00 Q 10.60 14.60 10.29 14.86 L 7.41 17.28 Q 6.80 17.80 6.26 17.21 L 5.54 16.39 Q 5.00 15.80 5.58 15.25 L 8.71 12.28 Q 9.00 12.00 8.71 11.72 L 5.58 8.75 Q 5.00 8.20 5.54 7.61 L 6.26 6.79 Q 6.80 6.20 7.41 6.72 L 10.29 9.14 Q 10.60 9.40 10.60 9.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bluetooth-searching-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 22.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bluetooth-searching-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bluetooth-searching-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bluetooth-searching-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bluetooth-searching-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.30 4.10 Q 11.30 3.40 11.83 3.86 L 16.42 7.81 Q 17.10 8.40 16.46 9.04 L 12.98 12.52 Q 12.70 12.80 12.98 13.08 L 16.46 16.56 Q 17.10 17.20 16.42 17.79 L 11.83 21.74 Q 11.30 22.20 11.30 21.50 L 11.30 15.80 Q 11.30 15.40 10.99 15.66 L 8.11 18.08 Q 7.50 18.60 6.96 18.01 L 6.24 17.19 Q 5.70 16.60 6.28 16.05 L 9.41 13.08 Q 9.70 12.80 9.41 12.52 L 6.28 9.55 Q 5.70 9.00 6.24 8.41 L 6.96 7.59 Q 7.50 7.00 8.11 7.52 L 10.99 9.94 Q 11.30 10.20 11.30 9.80 Z',
          fill: 'url(#gicon-bluetooth-searching-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bluetooth-searching-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 17.30 7.60 A 5.75 5.75 0 0 1 17.30 16.40 A 0.95 0.95 0 0 1 16.07 14.95 A 3.85 3.85 0 0 0 16.07 9.05 A 0.95 0.95 0 0 1 17.30 7.60 Z M 18.50 5.00 A 8.55 8.55 0 0 1 18.50 19.00 A 0.95 0.95 0 0 1 17.41 17.45 A 6.65 6.65 0 0 0 17.41 6.55 A 0.95 0.95 0 0 1 18.50 5.00 Z',
          fill: 'url(#gicon-bluetooth-searching-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bluetooth-searching-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bluetooth-searching-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.30 4.10 Q 11.30 3.40 11.83 3.86 L 16.42 7.81 Q 17.10 8.40 16.46 9.04 L 12.98 12.52 Q 12.70 12.80 12.98 13.08 L 16.46 16.56 Q 17.10 17.20 16.42 17.79 L 11.83 21.74 Q 11.30 22.20 11.30 21.50 L 11.30 15.80 Q 11.30 15.40 10.99 15.66 L 8.11 18.08 Q 7.50 18.60 6.96 18.01 L 6.24 17.19 Q 5.70 16.60 6.28 16.05 L 9.41 13.08 Q 9.70 12.80 9.41 12.52 L 6.28 9.55 Q 5.70 9.00 6.24 8.41 L 6.96 7.59 Q 7.50 7.00 8.11 7.52 L 10.99 9.94 Q 11.30 10.20 11.30 9.80 Z',
              fill: 'url(#gicon-bluetooth-searching-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 17.30 7.60 A 5.75 5.75 0 0 1 17.30 16.40 A 0.95 0.95 0 0 1 16.07 14.95 A 3.85 3.85 0 0 0 16.07 9.05 A 0.95 0.95 0 0 1 17.30 7.60 Z M 18.50 5.00 A 8.55 8.55 0 0 1 18.50 19.00 A 0.95 0.95 0 0 1 17.41 17.45 A 6.65 6.65 0 0 0 17.41 6.55 A 0.95 0.95 0 0 1 18.50 5.00 Z',
              fill: 'url(#gicon-bluetooth-searching-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.60 3.30 Q 10.60 2.60 11.13 3.06 L 15.72 7.01 Q 16.40 7.60 15.76 8.24 L 12.28 11.72 Q 12.00 12.00 12.28 12.28 L 15.76 15.76 Q 16.40 16.40 15.72 16.99 L 11.13 20.94 Q 10.60 21.40 10.60 20.70 L 10.60 15.00 Q 10.60 14.60 10.29 14.86 L 7.41 17.28 Q 6.80 17.80 6.26 17.21 L 5.54 16.39 Q 5.00 15.80 5.58 15.25 L 8.71 12.28 Q 9.00 12.00 8.71 11.72 L 5.58 8.75 Q 5.00 8.20 5.54 7.61 L 6.26 6.79 Q 6.80 6.20 7.41 6.72 L 10.29 9.14 Q 10.60 9.40 10.60 9.00 Z',
      fill: 'url(#gicon-bluetooth-searching-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.60 3.30 Q 10.60 2.60 11.13 3.06 L 15.72 7.01 Q 16.40 7.60 15.76 8.24 L 12.28 11.72 Q 12.00 12.00 12.28 12.28 L 15.76 15.76 Q 16.40 16.40 15.72 16.99 L 11.13 20.94 Q 10.60 21.40 10.60 20.70 L 10.60 15.00 Q 10.60 14.60 10.29 14.86 L 7.41 17.28 Q 6.80 17.80 6.26 17.21 L 5.54 16.39 Q 5.00 15.80 5.58 15.25 L 8.71 12.28 Q 9.00 12.00 8.71 11.72 L 5.58 8.75 Q 5.00 8.20 5.54 7.61 L 6.26 6.79 Q 6.80 6.20 7.41 6.72 L 10.29 9.14 Q 10.60 9.40 10.60 9.00 Z M 11.35 10.66 Q 11.35 11.01 11.08 10.79 L 7.14 7.47 Q 6.87 7.24 6.64 7.50 L 6.28 7.90 Q 6.05 8.16 6.30 8.40 L 9.84 11.76 Q 10.09 12.00 9.84 12.24 L 6.30 15.60 Q 6.05 15.84 6.28 16.10 L 6.64 16.50 Q 6.87 16.76 7.14 16.53 L 11.08 13.21 Q 11.35 12.99 11.35 13.34 L 11.35 19.41 Q 11.35 19.76 11.62 19.53 L 15.01 16.60 Q 15.30 16.36 15.03 16.09 L 11.19 12.25 Q 10.94 12.00 11.19 11.75 L 15.03 7.91 Q 15.30 7.64 15.01 7.40 L 11.62 4.47 Q 11.35 4.24 11.35 4.59 Z',
      fill: 'url(#gicon-bluetooth-searching-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
