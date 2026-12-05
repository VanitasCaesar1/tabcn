import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'thumbs-down',
  name: 'Thumbs down',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-thumbs-down-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-thumbs-down-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 11.80 Q 6.40 13.60 7.26 15.18 L 9.48 19.28 Q 10.20 20.60 11.28 20.78 L 11.52 20.82 Q 12.60 21.00 13.41 20.32 L 13.59 20.18 Q 14.40 19.50 14.20 17.91 L 13.91 15.69 Q 13.80 14.80 14.70 14.80 L 17.50 14.80 Q 19.60 14.80 20.50 13.81 L 20.70 13.59 Q 21.60 12.60 21.33 11.25 L 21.27 10.95 Q 21.00 9.60 20.73 8.16 L 20.67 7.84 Q 20.40 6.40 19.59 5.02 L 19.30 4.53 Q 18.40 3.00 16.10 3.00 L 8.40 3.00 Q 6.40 3.00 6.40 5.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-thumbs-down-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 11.80 Q 6.40 13.60 7.26 15.18 L 9.48 19.28 Q 10.20 20.60 11.28 20.78 L 11.52 20.82 Q 12.60 21.00 13.41 20.32 L 13.59 20.18 Q 14.40 19.50 14.20 17.91 L 13.91 15.69 Q 13.80 14.80 14.70 14.80 L 17.50 14.80 Q 19.60 14.80 20.50 13.81 L 20.70 13.59 Q 21.60 12.60 21.33 11.25 L 21.27 10.95 Q 21.00 9.60 20.73 8.16 L 20.67 7.84 Q 20.40 6.40 19.59 5.02 L 19.30 4.53 Q 18.40 3.00 16.10 3.00 L 8.40 3.00 Q 6.40 3.00 6.40 5.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-down-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 13.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-down-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 15.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-down-glass-g0',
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
      id: 'gicon-thumbs-down-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-thumbs-down-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 11.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-thumbs-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.60 3.20 L 5.00 3.20 A 2.20 2.20 0 0 1 7.20 5.40 L 7.20 11.20 A 2.20 2.20 0 0 1 5.00 13.40 L 4.60 13.40 A 2.20 2.20 0 0 1 2.40 11.20 L 2.40 5.40 A 2.20 2.20 0 0 1 4.60 3.20 Z',
          fill: 'url(#gicon-thumbs-down-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-thumbs-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.30 3.80 L 17.70 3.80 A 3.50 3.50 0 0 1 21.20 7.30 L 21.20 10.90 A 3.50 3.50 0 0 1 17.70 14.40 L 11.30 14.40 A 3.50 3.50 0 0 1 7.80 10.90 L 7.80 7.30 A 3.50 3.50 0 0 1 11.30 3.80 Z',
          fill: 'url(#gicon-thumbs-down-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-thumbs-down-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-thumbs-down-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.60 3.20 L 5.00 3.20 A 2.20 2.20 0 0 1 7.20 5.40 L 7.20 11.20 A 2.20 2.20 0 0 1 5.00 13.40 L 4.60 13.40 A 2.20 2.20 0 0 1 2.40 11.20 L 2.40 5.40 A 2.20 2.20 0 0 1 4.60 3.20 Z',
              fill: 'url(#gicon-thumbs-down-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 11.30 3.80 L 17.70 3.80 A 3.50 3.50 0 0 1 21.20 7.30 L 21.20 10.90 A 3.50 3.50 0 0 1 17.70 14.40 L 11.30 14.40 A 3.50 3.50 0 0 1 7.80 10.90 L 7.80 7.30 A 3.50 3.50 0 0 1 11.30 3.80 Z',
              fill: 'url(#gicon-thumbs-down-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 11.80 Q 6.40 13.60 7.26 15.18 L 9.48 19.28 Q 10.20 20.60 11.28 20.78 L 11.52 20.82 Q 12.60 21.00 13.41 20.32 L 13.59 20.18 Q 14.40 19.50 14.20 17.91 L 13.91 15.69 Q 13.80 14.80 14.70 14.80 L 17.50 14.80 Q 19.60 14.80 20.50 13.81 L 20.70 13.59 Q 21.60 12.60 21.33 11.25 L 21.27 10.95 Q 21.00 9.60 20.73 8.16 L 20.67 7.84 Q 20.40 6.40 19.59 5.02 L 19.30 4.53 Q 18.40 3.00 16.10 3.00 L 8.40 3.00 Q 6.40 3.00 6.40 5.00 Z',
      fill: 'url(#gicon-thumbs-down-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 11.80 Q 6.40 13.60 7.26 15.18 L 9.48 19.28 Q 10.20 20.60 11.28 20.78 L 11.52 20.82 Q 12.60 21.00 13.41 20.32 L 13.59 20.18 Q 14.40 19.50 14.20 17.91 L 13.91 15.69 Q 13.80 14.80 14.70 14.80 L 17.50 14.80 Q 19.60 14.80 20.50 13.81 L 20.70 13.59 Q 21.60 12.60 21.33 11.25 L 21.27 10.95 Q 21.00 9.60 20.73 8.16 L 20.67 7.84 Q 20.40 6.40 19.59 5.02 L 19.30 4.53 Q 18.40 3.00 16.10 3.00 L 8.40 3.00 Q 6.40 3.00 6.40 5.00 Z M 7.15 5.22 Q 7.15 3.75 8.62 3.75 L 16.20 3.75 Q 17.97 3.75 18.74 5.06 L 19.14 5.74 Q 19.69 6.67 19.89 7.72 L 20.07 8.69 Q 20.26 9.74 20.47 10.80 L 20.55 11.19 Q 20.79 12.38 20.11 13.13 L 19.95 13.30 Q 19.27 14.05 17.69 14.05 L 13.32 14.05 Q 12.95 14.05 13.00 14.42 L 13.47 18.12 Q 13.60 19.19 13.06 19.64 L 12.93 19.75 Q 12.38 20.20 11.62 20.08 L 11.45 20.05 Q 10.68 19.92 10.22 19.06 L 7.76 14.53 Q 7.15 13.41 7.15 12.13 Z',
      fill: 'url(#gicon-thumbs-down-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.80 10.00 L 20.00 10.00 A 0.60 0.60 0 0 1 20.60 10.60 L 20.60 10.60 A 0.60 0.60 0 0 1 20.00 11.20 L 16.80 11.20 A 0.60 0.60 0 0 1 16.20 10.60 L 16.20 10.60 A 0.60 0.60 0 0 1 16.80 10.00 Z M 16.20 6.60 L 19.20 6.60 A 0.60 0.60 0 0 1 19.80 7.20 L 19.80 7.20 A 0.60 0.60 0 0 1 19.20 7.80 L 16.20 7.80 A 0.60 0.60 0 0 1 15.60 7.20 L 15.60 7.20 A 0.60 0.60 0 0 1 16.20 6.60 Z',
      fill: 'url(#gicon-thumbs-down-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
