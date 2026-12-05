import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'repeat',
  name: 'Repeat',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-repeat-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-repeat-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.57 12.00 Q 3.40 12.00 3.40 10.80 L 3.40 9.58 Q 3.40 7.60 4.21 6.61 L 4.39 6.39 Q 5.20 5.40 7.40 5.40 L 16.00 5.40 Q 16.40 5.40 16.40 5.00 L 16.40 3.70 Q 16.40 3.00 16.95 3.43 L 20.53 6.18 Q 21.20 6.70 20.53 7.22 L 16.95 9.97 Q 16.40 10.40 16.40 9.70 L 16.40 8.40 Q 16.40 8.00 16.00 8.00 L 7.20 8.00 Q 6.00 8.00 6.00 9.20 L 6.00 10.80 Q 6.00 12.00 4.83 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-repeat-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.57 12.00 Q 3.40 12.00 3.40 10.80 L 3.40 9.58 Q 3.40 7.60 4.21 6.61 L 4.39 6.39 Q 5.20 5.40 7.40 5.40 L 16.00 5.40 Q 16.40 5.40 16.40 5.00 L 16.40 3.70 Q 16.40 3.00 16.95 3.43 L 20.53 6.18 Q 21.20 6.70 20.53 7.22 L 16.95 9.97 Q 16.40 10.40 16.40 9.70 L 16.40 8.40 Q 16.40 8.00 16.00 8.00 L 7.20 8.00 Q 6.00 8.00 6.00 9.20 L 6.00 10.80 Q 6.00 12.00 4.83 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-repeat-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 12.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-repeat-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.5,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-repeat-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 12,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-repeat-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 8.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-repeat-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.17 12.90 Q 4.00 12.90 4.00 11.70 L 4.00 10.48 Q 4.00 8.50 4.81 7.51 L 4.99 7.29 Q 5.80 6.30 8.00 6.30 L 16.60 6.30 Q 17.00 6.30 17.00 5.90 L 17.00 4.60 Q 17.00 3.90 17.55 4.33 L 21.13 7.08 Q 21.80 7.60 21.13 8.12 L 17.55 10.87 Q 17.00 11.30 17.00 10.60 L 17.00 9.30 Q 17.00 8.90 16.60 8.90 L 7.80 8.90 Q 6.60 8.90 6.60 10.10 L 6.60 11.70 Q 6.60 12.90 5.43 12.90 Z',
          fill: 'url(#gicon-repeat-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-repeat-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.43 12.00 Q 20.60 12.00 20.60 13.20 L 20.60 14.42 Q 20.60 16.40 19.79 17.39 L 19.61 17.61 Q 18.80 18.60 16.60 18.60 L 8.00 18.60 Q 7.60 18.60 7.60 19.00 L 7.60 20.30 Q 7.60 21.00 7.05 20.57 L 3.47 17.82 Q 2.80 17.30 3.47 16.78 L 7.05 14.03 Q 7.60 13.60 7.60 14.30 L 7.60 15.60 Q 7.60 16.00 8.00 16.00 L 16.80 16.00 Q 18.00 16.00 18.00 14.80 L 18.00 13.20 Q 18.00 12.00 19.17 12.00 Z',
          fill: 'url(#gicon-repeat-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-repeat-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-repeat-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.17 12.90 Q 4.00 12.90 4.00 11.70 L 4.00 10.48 Q 4.00 8.50 4.81 7.51 L 4.99 7.29 Q 5.80 6.30 8.00 6.30 L 16.60 6.30 Q 17.00 6.30 17.00 5.90 L 17.00 4.60 Q 17.00 3.90 17.55 4.33 L 21.13 7.08 Q 21.80 7.60 21.13 8.12 L 17.55 10.87 Q 17.00 11.30 17.00 10.60 L 17.00 9.30 Q 17.00 8.90 16.60 8.90 L 7.80 8.90 Q 6.60 8.90 6.60 10.10 L 6.60 11.70 Q 6.60 12.90 5.43 12.90 Z',
              fill: 'url(#gicon-repeat-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 19.43 12.00 Q 20.60 12.00 20.60 13.20 L 20.60 14.42 Q 20.60 16.40 19.79 17.39 L 19.61 17.61 Q 18.80 18.60 16.60 18.60 L 8.00 18.60 Q 7.60 18.60 7.60 19.00 L 7.60 20.30 Q 7.60 21.00 7.05 20.57 L 3.47 17.82 Q 2.80 17.30 3.47 16.78 L 7.05 14.03 Q 7.60 13.60 7.60 14.30 L 7.60 15.60 Q 7.60 16.00 8.00 16.00 L 16.80 16.00 Q 18.00 16.00 18.00 14.80 L 18.00 13.20 Q 18.00 12.00 19.17 12.00 Z',
              fill: 'url(#gicon-repeat-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.57 12.00 Q 3.40 12.00 3.40 10.80 L 3.40 9.58 Q 3.40 7.60 4.21 6.61 L 4.39 6.39 Q 5.20 5.40 7.40 5.40 L 16.00 5.40 Q 16.40 5.40 16.40 5.00 L 16.40 3.70 Q 16.40 3.00 16.95 3.43 L 20.53 6.18 Q 21.20 6.70 20.53 7.22 L 16.95 9.97 Q 16.40 10.40 16.40 9.70 L 16.40 8.40 Q 16.40 8.00 16.00 8.00 L 7.20 8.00 Q 6.00 8.00 6.00 9.20 L 6.00 10.80 Q 6.00 12.00 4.83 12.00 Z',
      fill: 'url(#gicon-repeat-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.57 12.00 Q 3.40 12.00 3.40 10.80 L 3.40 9.58 Q 3.40 7.60 4.21 6.61 L 4.39 6.39 Q 5.20 5.40 7.40 5.40 L 16.00 5.40 Q 16.40 5.40 16.40 5.00 L 16.40 3.70 Q 16.40 3.00 16.95 3.43 L 20.53 6.18 Q 21.20 6.70 20.53 7.22 L 16.95 9.97 Q 16.40 10.40 16.40 9.70 L 16.40 8.40 Q 16.40 8.00 16.00 8.00 L 7.20 8.00 Q 6.00 8.00 6.00 9.20 L 6.00 10.80 Q 6.00 12.00 4.83 12.00 Z M 4.75 11.25 Q 5.25 11.25 5.25 10.57 L 5.25 7.92 Q 5.25 7.25 5.92 7.25 L 16.80 7.25 Q 17.15 7.25 17.15 7.60 L 17.15 8.52 Q 17.15 8.87 17.43 8.66 L 19.69 6.91 Q 19.97 6.70 19.69 6.49 L 17.43 4.74 Q 17.15 4.53 17.15 4.88 L 17.15 5.80 Q 17.15 6.15 16.80 6.15 L 7.23 6.15 Q 5.56 6.15 4.92 6.92 L 4.78 7.09 Q 4.15 7.87 4.15 9.39 L 4.15 10.57 Q 4.15 11.25 4.65 11.25 Z',
      fill: 'url(#gicon-repeat-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
