import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'italic',
  name: 'Italic',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-italic-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-italic-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.43 5.19 Q 8.60 4.00 9.80 4.00 L 16.80 4.00 Q 18.00 4.00 17.83 5.19 L 17.76 5.71 Q 17.60 6.80 16.50 6.80 L 14.70 6.80 Q 14.20 6.80 14.11 7.29 L 12.49 16.71 Q 12.40 17.20 12.90 17.20 L 14.30 17.20 Q 15.40 17.20 15.24 18.29 L 15.17 18.81 Q 15.00 20.00 13.80 20.00 L 7.00 20.00 Q 5.80 20.00 5.97 18.81 L 6.04 18.29 Q 6.20 17.20 7.30 17.20 L 9.10 17.20 Q 9.60 17.20 9.69 16.71 L 11.31 7.29 Q 11.40 6.80 10.90 6.80 L 9.30 6.80 Q 8.20 6.80 8.36 5.71 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-italic-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.43 5.19 Q 8.60 4.00 9.80 4.00 L 16.80 4.00 Q 18.00 4.00 17.83 5.19 L 17.76 5.71 Q 17.60 6.80 16.50 6.80 L 14.70 6.80 Q 14.20 6.80 14.11 7.29 L 12.49 16.71 Q 12.40 17.20 12.90 17.20 L 14.30 17.20 Q 15.40 17.20 15.24 18.29 L 15.17 18.81 Q 15.00 20.00 13.80 20.00 L 7.00 20.00 Q 5.80 20.00 5.97 18.81 L 6.04 18.29 Q 6.20 17.20 7.30 17.20 L 9.10 17.20 Q 9.60 17.20 9.69 16.71 L 11.31 7.29 Q 11.40 6.80 10.90 6.80 L 9.30 6.80 Q 8.20 6.80 8.36 5.71 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-italic-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-italic-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-italic-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-italic-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.63 6.19 Q 9.80 5.00 11.00 5.00 L 18.00 5.00 Q 19.20 5.00 19.03 6.19 L 18.96 6.71 Q 18.80 7.80 17.70 7.80 L 15.90 7.80 Q 15.40 7.80 15.31 8.29 L 13.69 17.71 Q 13.60 18.20 14.10 18.20 L 15.50 18.20 Q 16.60 18.20 16.44 19.29 L 16.37 19.81 Q 16.20 21.00 15.00 21.00 L 8.20 21.00 Q 7.00 21.00 7.17 19.81 L 7.24 19.29 Q 7.40 18.20 8.50 18.20 L 10.30 18.20 Q 10.80 18.20 10.89 17.71 L 12.51 8.29 Q 12.60 7.80 12.10 7.80 L 10.50 7.80 Q 9.40 7.80 9.56 6.71 Z',
          fill: 'url(#gicon-italic-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-italic-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-italic-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.63 6.19 Q 9.80 5.00 11.00 5.00 L 18.00 5.00 Q 19.20 5.00 19.03 6.19 L 18.96 6.71 Q 18.80 7.80 17.70 7.80 L 15.90 7.80 Q 15.40 7.80 15.31 8.29 L 13.69 17.71 Q 13.60 18.20 14.10 18.20 L 15.50 18.20 Q 16.60 18.20 16.44 19.29 L 16.37 19.81 Q 16.20 21.00 15.00 21.00 L 8.20 21.00 Q 7.00 21.00 7.17 19.81 L 7.24 19.29 Q 7.40 18.20 8.50 18.20 L 10.30 18.20 Q 10.80 18.20 10.89 17.71 L 12.51 8.29 Q 12.60 7.80 12.10 7.80 L 10.50 7.80 Q 9.40 7.80 9.56 6.71 Z',
              fill: 'url(#gicon-italic-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.43 5.19 Q 8.60 4.00 9.80 4.00 L 16.80 4.00 Q 18.00 4.00 17.83 5.19 L 17.76 5.71 Q 17.60 6.80 16.50 6.80 L 14.70 6.80 Q 14.20 6.80 14.11 7.29 L 12.49 16.71 Q 12.40 17.20 12.90 17.20 L 14.30 17.20 Q 15.40 17.20 15.24 18.29 L 15.17 18.81 Q 15.00 20.00 13.80 20.00 L 7.00 20.00 Q 5.80 20.00 5.97 18.81 L 6.04 18.29 Q 6.20 17.20 7.30 17.20 L 9.10 17.20 Q 9.60 17.20 9.69 16.71 L 11.31 7.29 Q 11.40 6.80 10.90 6.80 L 9.30 6.80 Q 8.20 6.80 8.36 5.71 Z',
      fill: 'url(#gicon-italic-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.43 5.19 Q 8.60 4.00 9.80 4.00 L 16.80 4.00 Q 18.00 4.00 17.83 5.19 L 17.76 5.71 Q 17.60 6.80 16.50 6.80 L 14.70 6.80 Q 14.20 6.80 14.11 7.29 L 12.49 16.71 Q 12.40 17.20 12.90 17.20 L 14.30 17.20 Q 15.40 17.20 15.24 18.29 L 15.17 18.81 Q 15.00 20.00 13.80 20.00 L 7.00 20.00 Q 5.80 20.00 5.97 18.81 L 6.04 18.29 Q 6.20 17.20 7.30 17.20 L 9.10 17.20 Q 9.60 17.20 9.69 16.71 L 11.31 7.29 Q 11.40 6.80 10.90 6.80 L 9.30 6.80 Q 8.20 6.80 8.36 5.71 Z M 9.15 5.48 Q 9.06 6.05 9.64 6.05 L 11.94 6.05 Q 12.29 6.05 12.23 6.39 L 10.29 17.61 Q 10.23 17.95 9.88 17.95 L 7.43 17.95 Q 6.85 17.95 6.77 18.52 L 6.75 18.66 Q 6.66 19.25 7.34 19.25 L 13.67 19.25 Q 14.35 19.25 14.43 18.66 L 14.45 18.52 Q 14.54 17.95 13.96 17.95 L 11.86 17.95 Q 11.51 17.95 11.57 17.61 L 13.51 6.39 Q 13.57 6.05 13.92 6.05 L 16.37 6.05 Q 16.95 6.05 17.03 5.48 L 17.05 5.33 Q 17.14 4.75 16.46 4.75 L 9.93 4.75 Q 9.25 4.75 9.17 5.33 Z',
      fill: 'url(#gicon-italic-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
