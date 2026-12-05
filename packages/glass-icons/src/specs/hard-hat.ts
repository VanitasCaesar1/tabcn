import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hard-hat',
  name: 'Hard hat',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hard-hat-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hard-hat-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 15.60 Q 4.00 15.60 4.15 14.21 L 4.34 12.39 Q 4.60 10.00 5.95 8.29 L 6.25 7.91 Q 7.60 6.20 9.58 5.75 L 10.02 5.65 Q 12.00 5.20 13.98 5.65 L 14.42 5.75 Q 16.40 6.20 17.75 7.91 L 18.05 8.29 Q 19.40 10.00 19.66 12.39 L 19.85 14.21 Q 20.00 15.60 18.60 15.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hard-hat-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 15.60 Q 4.00 15.60 4.15 14.21 L 4.34 12.39 Q 4.60 10.00 5.95 8.29 L 6.25 7.91 Q 7.60 6.20 9.58 5.75 L 10.02 5.65 Q 12.00 5.20 13.98 5.65 L 14.42 5.75 Q 16.40 6.20 17.75 7.91 L 18.05 8.29 Q 19.40 10.00 19.66 12.39 L 19.85 14.21 Q 20.00 15.60 18.60 15.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-hat-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 16.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-hat-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 15.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-hat-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 11.65,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-hat-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-hat-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hard-hat-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.90 4.20 L 12.10 4.20 A 1.60 1.60 0 0 1 13.70 5.80 L 13.70 7.60 A 1.60 1.60 0 0 1 12.10 9.20 L 11.90 9.20 A 1.60 1.60 0 0 1 10.30 7.60 L 10.30 5.80 A 1.60 1.60 0 0 1 11.90 4.20 Z M 6.05 16.30 Q 4.65 16.30 4.80 14.91 L 4.99 13.09 Q 5.25 10.70 6.60 8.99 L 6.90 8.61 Q 8.25 6.90 10.23 6.45 L 10.67 6.35 Q 12.65 5.90 14.63 6.35 L 15.07 6.45 Q 17.05 6.90 18.40 8.61 L 18.70 8.99 Q 20.05 10.70 20.31 13.09 L 20.50 14.91 Q 20.65 16.30 19.25 16.30 Z',
          fill: 'url(#gicon-hard-hat-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hard-hat-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hard-hat-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.90 4.20 L 12.10 4.20 A 1.60 1.60 0 0 1 13.70 5.80 L 13.70 7.60 A 1.60 1.60 0 0 1 12.10 9.20 L 11.90 9.20 A 1.60 1.60 0 0 1 10.30 7.60 L 10.30 5.80 A 1.60 1.60 0 0 1 11.90 4.20 Z M 6.05 16.30 Q 4.65 16.30 4.80 14.91 L 4.99 13.09 Q 5.25 10.70 6.60 8.99 L 6.90 8.61 Q 8.25 6.90 10.23 6.45 L 10.67 6.35 Q 12.65 5.90 14.63 6.35 L 15.07 6.45 Q 17.05 6.90 18.40 8.61 L 18.70 8.99 Q 20.05 10.70 20.31 13.09 L 20.50 14.91 Q 20.65 16.30 19.25 16.30 Z',
              fill: 'url(#gicon-hard-hat-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 15.60 Q 4.00 15.60 4.15 14.21 L 4.34 12.39 Q 4.60 10.00 5.95 8.29 L 6.25 7.91 Q 7.60 6.20 9.58 5.75 L 10.02 5.65 Q 12.00 5.20 13.98 5.65 L 14.42 5.75 Q 16.40 6.20 17.75 7.91 L 18.05 8.29 Q 19.40 10.00 19.66 12.39 L 19.85 14.21 Q 20.00 15.60 18.60 15.60 Z',
      fill: 'url(#gicon-hard-hat-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 15.60 Q 4.00 15.60 4.15 14.21 L 4.34 12.39 Q 4.60 10.00 5.95 8.29 L 6.25 7.91 Q 7.60 6.20 9.58 5.75 L 10.02 5.65 Q 12.00 5.20 13.98 5.65 L 14.42 5.75 Q 16.40 6.20 17.75 7.91 L 18.05 8.29 Q 19.40 10.00 19.66 12.39 L 19.85 14.21 Q 20.00 15.60 18.60 15.60 Z M 18.29 14.85 Q 19.17 14.85 19.07 13.98 L 18.88 12.16 Q 18.68 10.29 17.52 8.82 L 17.14 8.34 Q 15.98 6.87 14.19 6.47 L 13.79 6.38 Q 12.00 5.97 10.21 6.38 L 9.81 6.47 Q 8.02 6.87 6.86 8.34 L 6.48 8.82 Q 5.32 10.29 5.12 12.16 L 4.93 13.98 Q 4.83 14.85 5.71 14.85 Z',
      fill: 'url(#gicon-hard-hat-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 6.00 L 12.00 6.00 A 1.40 1.40 0 0 1 13.40 7.40 L 13.40 13.80 A 1.40 1.40 0 0 1 12.00 15.20 L 12.00 15.20 A 1.40 1.40 0 0 1 10.60 13.80 L 10.60 7.40 A 1.40 1.40 0 0 1 12.00 6.00 Z',
      fill: 'url(#gicon-hard-hat-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.00 15.00 L 20.00 15.00 A 1.80 1.80 0 0 1 21.80 16.80 L 21.80 16.80 A 1.80 1.80 0 0 1 20.00 18.60 L 4.00 18.60 A 1.80 1.80 0 0 1 2.20 16.80 L 2.20 16.80 A 1.80 1.80 0 0 1 4.00 15.00 Z',
      fill: 'url(#gicon-hard-hat-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
