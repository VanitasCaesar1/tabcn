import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'car',
  name: 'Car',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-car-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-car-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 13.00 Q 2.40 11.40 3.66 10.59 L 3.94 10.41 Q 5.20 9.60 7.00 9.60 L 17.00 9.60 Q 18.80 9.60 20.06 10.41 L 20.34 10.59 Q 21.60 11.40 21.60 13.00 L 21.60 15.00 Q 21.60 17.20 19.40 17.20 L 4.60 17.20 Q 2.40 17.20 2.40 15.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-car-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 13.00 Q 2.40 11.40 3.66 10.59 L 3.94 10.41 Q 5.20 9.60 7.00 9.60 L 17.00 9.60 Q 18.80 9.60 20.06 10.41 L 20.34 10.59 Q 21.60 11.40 21.60 13.00 L 21.60 15.00 Q 21.60 17.20 19.40 17.20 L 4.60 17.20 Q 2.40 17.20 2.40 15.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-car-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-car-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-car-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-car-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 14.31,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-car-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.6,
      x2: 0,
      y2: 14.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-car-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.6,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-car-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.00 10.60 Q 5.60 10.60 6.19 9.33 L 7.36 6.81 Q 8.20 5.00 10.20 5.00 L 13.80 5.00 Q 15.80 5.00 16.64 6.81 L 17.81 9.33 Q 18.40 10.60 17.00 10.60 Z M 2.95 13.75 Q 2.95 12.15 4.21 11.34 L 4.49 11.16 Q 5.75 10.35 7.55 10.35 L 17.55 10.35 Q 19.35 10.35 20.61 11.16 L 20.89 11.34 Q 22.15 12.15 22.15 13.75 L 22.15 15.75 Q 22.15 17.95 19.95 17.95 L 5.15 17.95 Q 2.95 17.95 2.95 15.75 Z',
          fill: 'url(#gicon-car-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-car-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.05 17.60 A 2.75 2.75 0 1 1 9.55 17.60 A 2.75 2.75 0 1 1 4.05 17.60 Z M 14.45 17.60 A 2.75 2.75 0 1 1 19.95 17.60 A 2.75 2.75 0 1 1 14.45 17.60 Z',
          fill: 'url(#gicon-car-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-car-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-car-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.00 10.60 Q 5.60 10.60 6.19 9.33 L 7.36 6.81 Q 8.20 5.00 10.20 5.00 L 13.80 5.00 Q 15.80 5.00 16.64 6.81 L 17.81 9.33 Q 18.40 10.60 17.00 10.60 Z M 2.95 13.75 Q 2.95 12.15 4.21 11.34 L 4.49 11.16 Q 5.75 10.35 7.55 10.35 L 17.55 10.35 Q 19.35 10.35 20.61 11.16 L 20.89 11.34 Q 22.15 12.15 22.15 13.75 L 22.15 15.75 Q 22.15 17.95 19.95 17.95 L 5.15 17.95 Q 2.95 17.95 2.95 15.75 Z',
              fill: 'url(#gicon-car-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 4.05 17.60 A 2.75 2.75 0 1 1 9.55 17.60 A 2.75 2.75 0 1 1 4.05 17.60 Z M 14.45 17.60 A 2.75 2.75 0 1 1 19.95 17.60 A 2.75 2.75 0 1 1 14.45 17.60 Z',
              fill: 'url(#gicon-car-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 13.00 Q 2.40 11.40 3.66 10.59 L 3.94 10.41 Q 5.20 9.60 7.00 9.60 L 17.00 9.60 Q 18.80 9.60 20.06 10.41 L 20.34 10.59 Q 21.60 11.40 21.60 13.00 L 21.60 15.00 Q 21.60 17.20 19.40 17.20 L 4.60 17.20 Q 2.40 17.20 2.40 15.00 Z',
      fill: 'url(#gicon-car-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.40 13.00 Q 2.40 11.40 3.66 10.59 L 3.94 10.41 Q 5.20 9.60 7.00 9.60 L 17.00 9.60 Q 18.80 9.60 20.06 10.41 L 20.34 10.59 Q 21.60 11.40 21.60 13.00 L 21.60 15.00 Q 21.60 17.20 19.40 17.20 L 4.60 17.20 Q 2.40 17.20 2.40 15.00 Z M 3.15 14.77 Q 3.15 16.45 4.83 16.45 L 19.18 16.45 Q 20.85 16.45 20.85 14.77 L 20.85 12.88 Q 20.85 11.81 19.95 11.23 L 19.60 11.01 Q 18.58 10.35 17.30 10.35 L 6.70 10.35 Q 5.42 10.35 4.40 11.01 L 4.05 11.23 Q 3.15 11.81 3.15 12.88 Z',
      fill: 'url(#gicon-car-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.30 12.60 L 6.30 12.60 A 0.90 0.90 0 0 1 7.20 13.50 L 7.20 13.50 A 0.90 0.90 0 0 1 6.30 14.40 L 5.30 14.40 A 0.90 0.90 0 0 1 4.40 13.50 L 4.40 13.50 A 0.90 0.90 0 0 1 5.30 12.60 Z M 17.70 12.60 L 18.70 12.60 A 0.90 0.90 0 0 1 19.60 13.50 L 19.60 13.50 A 0.90 0.90 0 0 1 18.70 14.40 L 17.70 14.40 A 0.90 0.90 0 0 1 16.80 13.50 L 16.80 13.50 A 0.90 0.90 0 0 1 17.70 12.60 Z',
      fill: 'url(#gicon-car-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 17.60 A 1.00 1.00 0 1 1 7.80 17.60 A 1.00 1.00 0 1 1 5.80 17.60 Z M 16.20 17.60 A 1.00 1.00 0 1 1 18.20 17.60 A 1.00 1.00 0 1 1 16.20 17.60 Z',
      fill: 'url(#gicon-car-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
