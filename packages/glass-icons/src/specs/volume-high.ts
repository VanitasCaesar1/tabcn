import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'volume-high',
  name: 'Volume high',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-volume-high-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-volume-high-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.77 8.29 L 13.11 5.14 Q 14.40 4.20 14.40 5.80 L 14.40 18.20 Q 14.40 19.80 13.11 18.86 L 8.77 15.71 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volume-high-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.77 8.29 L 13.11 5.14 Q 14.40 4.20 14.40 5.80 L 14.40 18.20 Q 14.40 19.80 13.11 18.86 L 8.77 15.71 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-high-glass-b0',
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
      id: 'gicon-volume-high-glass-g0',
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
      id: 'gicon-volume-high-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 13.87,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-high-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.5,
      x2: 0,
      y2: 15.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-high-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.5,
      x2: 0,
      y2: 17.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-volume-high-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.40 8.40 L 6.20 8.40 A 2.20 2.20 0 0 1 8.40 10.60 L 8.40 13.40 A 2.20 2.20 0 0 1 6.20 15.60 L 4.40 15.60 A 2.20 2.20 0 0 1 2.20 13.40 L 2.20 10.60 A 2.20 2.20 0 0 1 4.40 8.40 Z M 4.65 11.05 Q 4.65 9.45 6.25 9.45 L 8.15 9.45 Q 8.85 9.45 9.42 9.04 L 13.76 5.89 Q 15.05 4.95 15.05 6.55 L 15.05 18.95 Q 15.05 20.55 13.76 19.61 L 9.42 16.46 Q 8.85 16.05 8.15 16.05 L 6.25 16.05 Q 4.65 16.05 4.65 14.45 Z',
          fill: 'url(#gicon-volume-high-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-volume-high-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-volume-high-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.40 8.40 L 6.20 8.40 A 2.20 2.20 0 0 1 8.40 10.60 L 8.40 13.40 A 2.20 2.20 0 0 1 6.20 15.60 L 4.40 15.60 A 2.20 2.20 0 0 1 2.20 13.40 L 2.20 10.60 A 2.20 2.20 0 0 1 4.40 8.40 Z M 4.65 11.05 Q 4.65 9.45 6.25 9.45 L 8.15 9.45 Q 8.85 9.45 9.42 9.04 L 13.76 5.89 Q 15.05 4.95 15.05 6.55 L 15.05 18.95 Q 15.05 20.55 13.76 19.61 L 9.42 16.46 Q 8.85 16.05 8.15 16.05 L 6.25 16.05 Q 4.65 16.05 4.65 14.45 Z',
              fill: 'url(#gicon-volume-high-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.77 8.29 L 13.11 5.14 Q 14.40 4.20 14.40 5.80 L 14.40 18.20 Q 14.40 19.80 13.11 18.86 L 8.77 15.71 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z',
      fill: 'url(#gicon-volume-high-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.00 10.30 Q 4.00 8.70 5.60 8.70 L 7.50 8.70 Q 8.20 8.70 8.77 8.29 L 13.11 5.14 Q 14.40 4.20 14.40 5.80 L 14.40 18.20 Q 14.40 19.80 13.11 18.86 L 8.77 15.71 Q 8.20 15.30 7.50 15.30 L 5.60 15.30 Q 4.00 15.30 4.00 13.70 Z M 4.75 13.48 Q 4.75 14.55 5.83 14.55 L 8.09 14.55 Q 8.44 14.55 8.73 14.76 L 12.78 17.70 Q 13.65 18.33 13.65 17.25 L 13.65 6.75 Q 13.65 5.67 12.78 6.30 L 8.73 9.24 Q 8.44 9.45 8.09 9.45 L 5.83 9.45 Q 4.75 9.45 4.75 10.52 Z',
      fill: 'url(#gicon-volume-high-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.84 8.99 A 4.50 4.50 0 0 1 17.84 15.01 A 0.90 0.90 0 0 1 16.51 13.81 A 2.70 2.70 0 0 0 16.51 10.19 A 0.90 0.90 0 0 1 17.84 8.99 Z',
      fill: 'url(#gicon-volume-high-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 19.64 6.68 A 7.40 7.40 0 0 1 19.64 17.32 A 0.90 0.90 0 0 1 18.39 16.03 A 5.60 5.60 0 0 0 18.39 7.97 A 0.90 0.90 0 0 1 19.64 6.68 Z',
      fill: 'url(#gicon-volume-high-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
