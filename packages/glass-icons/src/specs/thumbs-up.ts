import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'thumbs-up',
  name: 'Thumbs up',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-thumbs-up-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-thumbs-up-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 12.20 Q 6.40 10.40 7.26 8.82 L 9.48 4.72 Q 10.20 3.40 11.28 3.22 L 11.52 3.18 Q 12.60 3.00 13.41 3.67 L 13.59 3.83 Q 14.40 4.50 14.20 6.09 L 13.91 8.31 Q 13.80 9.20 14.70 9.20 L 17.50 9.20 Q 19.60 9.20 20.50 10.19 L 20.70 10.41 Q 21.60 11.40 21.33 12.75 L 21.27 13.05 Q 21.00 14.40 20.73 15.84 L 20.67 16.16 Q 20.40 17.60 19.59 18.98 L 19.30 19.47 Q 18.40 21.00 16.10 21.00 L 8.40 21.00 Q 6.40 21.00 6.40 19.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-thumbs-up-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 12.20 Q 6.40 10.40 7.26 8.82 L 9.48 4.72 Q 10.20 3.40 11.28 3.22 L 11.52 3.18 Q 12.60 3.00 13.41 3.67 L 13.59 3.83 Q 14.40 4.50 14.20 6.09 L 13.91 8.31 Q 13.80 9.20 14.70 9.20 L 17.50 9.20 Q 19.60 9.20 20.50 10.19 L 20.70 10.41 Q 21.60 11.40 21.33 12.75 L 21.27 13.05 Q 21.00 14.40 20.73 15.84 L 20.67 16.16 Q 20.40 17.60 19.59 18.98 L 19.30 19.47 Q 18.40 21.00 16.10 21.00 L 8.40 21.00 Q 6.40 21.00 6.40 19.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-up-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-up-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-up-glass-g0',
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
      id: 'gicon-thumbs-up-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-up-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.8,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-thumbs-up-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.60 10.60 L 5.00 10.60 A 2.20 2.20 0 0 1 7.20 12.80 L 7.20 18.60 A 2.20 2.20 0 0 1 5.00 20.80 L 4.60 20.80 A 2.20 2.20 0 0 1 2.40 18.60 L 2.40 12.80 A 2.20 2.20 0 0 1 4.60 10.60 Z',
          fill: 'url(#gicon-thumbs-up-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-thumbs-up-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.30 9.60 L 17.70 9.60 A 3.50 3.50 0 0 1 21.20 13.10 L 21.20 16.70 A 3.50 3.50 0 0 1 17.70 20.20 L 11.30 20.20 A 3.50 3.50 0 0 1 7.80 16.70 L 7.80 13.10 A 3.50 3.50 0 0 1 11.30 9.60 Z',
          fill: 'url(#gicon-thumbs-up-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-thumbs-up-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-thumbs-up-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.60 10.60 L 5.00 10.60 A 2.20 2.20 0 0 1 7.20 12.80 L 7.20 18.60 A 2.20 2.20 0 0 1 5.00 20.80 L 4.60 20.80 A 2.20 2.20 0 0 1 2.40 18.60 L 2.40 12.80 A 2.20 2.20 0 0 1 4.60 10.60 Z',
              fill: 'url(#gicon-thumbs-up-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 11.30 9.60 L 17.70 9.60 A 3.50 3.50 0 0 1 21.20 13.10 L 21.20 16.70 A 3.50 3.50 0 0 1 17.70 20.20 L 11.30 20.20 A 3.50 3.50 0 0 1 7.80 16.70 L 7.80 13.10 A 3.50 3.50 0 0 1 11.30 9.60 Z',
              fill: 'url(#gicon-thumbs-up-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 12.20 Q 6.40 10.40 7.26 8.82 L 9.48 4.72 Q 10.20 3.40 11.28 3.22 L 11.52 3.18 Q 12.60 3.00 13.41 3.67 L 13.59 3.83 Q 14.40 4.50 14.20 6.09 L 13.91 8.31 Q 13.80 9.20 14.70 9.20 L 17.50 9.20 Q 19.60 9.20 20.50 10.19 L 20.70 10.41 Q 21.60 11.40 21.33 12.75 L 21.27 13.05 Q 21.00 14.40 20.73 15.84 L 20.67 16.16 Q 20.40 17.60 19.59 18.98 L 19.30 19.47 Q 18.40 21.00 16.10 21.00 L 8.40 21.00 Q 6.40 21.00 6.40 19.00 Z',
      fill: 'url(#gicon-thumbs-up-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 12.20 Q 6.40 10.40 7.26 8.82 L 9.48 4.72 Q 10.20 3.40 11.28 3.22 L 11.52 3.18 Q 12.60 3.00 13.41 3.67 L 13.59 3.83 Q 14.40 4.50 14.20 6.09 L 13.91 8.31 Q 13.80 9.20 14.70 9.20 L 17.50 9.20 Q 19.60 9.20 20.50 10.19 L 20.70 10.41 Q 21.60 11.40 21.33 12.75 L 21.27 13.05 Q 21.00 14.40 20.73 15.84 L 20.67 16.16 Q 20.40 17.60 19.59 18.98 L 19.30 19.47 Q 18.40 21.00 16.10 21.00 L 8.40 21.00 Q 6.40 21.00 6.40 19.00 Z M 7.15 18.77 Q 7.15 20.25 8.62 20.25 L 16.20 20.25 Q 17.97 20.25 18.74 18.94 L 19.14 18.26 Q 19.69 17.33 19.89 16.28 L 20.07 15.31 Q 20.26 14.26 20.47 13.20 L 20.55 12.81 Q 20.79 11.62 20.11 10.87 L 19.95 10.70 Q 19.27 9.95 17.69 9.95 L 13.32 9.95 Q 12.95 9.95 13.00 9.58 L 13.47 5.88 Q 13.60 4.81 13.06 4.36 L 12.93 4.25 Q 12.38 3.80 11.62 3.92 L 11.45 3.95 Q 10.68 4.08 10.22 4.94 L 7.76 9.47 Q 7.15 10.59 7.15 11.87 Z',
      fill: 'url(#gicon-thumbs-up-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.80 12.80 L 20.00 12.80 A 0.60 0.60 0 0 1 20.60 13.40 L 20.60 13.40 A 0.60 0.60 0 0 1 20.00 14.00 L 16.80 14.00 A 0.60 0.60 0 0 1 16.20 13.40 L 16.20 13.40 A 0.60 0.60 0 0 1 16.80 12.80 Z M 16.20 16.20 L 19.20 16.20 A 0.60 0.60 0 0 1 19.80 16.80 L 19.80 16.80 A 0.60 0.60 0 0 1 19.20 17.40 L 16.20 17.40 A 0.60 0.60 0 0 1 15.60 16.80 L 15.60 16.80 A 0.60 0.60 0 0 1 16.20 16.20 Z',
      fill: 'url(#gicon-thumbs-up-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
