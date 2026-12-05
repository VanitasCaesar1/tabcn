import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'piggy-bank',
  name: 'Piggy bank',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-piggy-bank-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-piggy-bank-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.16 14.83 Q 4.20 12.20 4.83 9.95 L 4.97 9.45 Q 5.60 7.20 8.28 6.40 L 8.90 6.21 Q 11.60 5.40 14.30 6.03 L 14.90 6.17 Q 17.60 6.80 18.50 8.15 L 18.70 8.45 Q 19.60 9.80 20.50 9.98 L 20.70 10.02 Q 21.60 10.20 21.60 11.30 L 21.60 12.70 Q 21.60 13.80 20.58 14.22 L 20.28 14.35 Q 19.20 14.80 18.39 16.33 L 18.21 16.67 Q 17.40 18.20 14.60 18.20 L 9.20 18.20 Q 6.40 18.20 5.44 15.57 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-piggy-bank-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.16 14.83 Q 4.20 12.20 4.83 9.95 L 4.97 9.45 Q 5.60 7.20 8.28 6.40 L 8.90 6.21 Q 11.60 5.40 14.30 6.03 L 14.90 6.17 Q 17.60 6.80 18.50 8.15 L 18.70 8.45 Q 19.60 9.80 20.50 9.98 L 20.70 10.02 Q 21.60 10.20 21.60 11.30 L 21.60 12.70 Q 21.60 13.80 20.58 14.22 L 20.28 14.35 Q 19.20 14.80 18.39 16.33 L 18.21 16.67 Q 17.40 18.20 14.60 18.20 L 9.20 18.20 Q 6.40 18.20 5.44 15.57 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piggy-bank-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piggy-bank-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piggy-bank-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piggy-bank-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.34,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piggy-bank-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 11.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-piggy-bank-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.43 6.58 Q 13.40 6.20 14.12 5.37 L 15.48 3.83 Q 16.20 3.00 16.43 4.07 L 16.97 6.53 Q 17.20 7.60 16.17 7.22 Z',
          fill: 'url(#gicon-piggy-bank-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-piggy-bank-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.60 16.40 L 8.00 16.40 A 1.40 1.40 0 0 1 9.40 17.80 L 9.40 19.60 A 1.40 1.40 0 0 1 8.00 21.00 L 7.60 21.00 A 1.40 1.40 0 0 1 6.20 19.60 L 6.20 17.80 A 1.40 1.40 0 0 1 7.60 16.40 Z M 15.40 16.40 L 15.80 16.40 A 1.40 1.40 0 0 1 17.20 17.80 L 17.20 19.60 A 1.40 1.40 0 0 1 15.80 21.00 L 15.40 21.00 A 1.40 1.40 0 0 1 14.00 19.60 L 14.00 17.80 A 1.40 1.40 0 0 1 15.40 16.40 Z M 2.52 10.55 L 4.92 9.75 A 0.90 0.90 0 0 1 5.48 11.45 L 3.08 12.25 A 0.90 0.90 0 0 1 2.52 10.55 Z M 5.81 15.58 Q 4.85 12.95 5.48 10.70 L 5.62 10.20 Q 6.25 7.95 8.93 7.15 L 9.55 6.96 Q 12.25 6.15 14.95 6.78 L 15.55 6.92 Q 18.25 7.55 19.15 8.90 L 19.35 9.20 Q 20.25 10.55 21.15 10.73 L 21.35 10.77 Q 22.25 10.95 22.25 12.05 L 22.25 13.45 Q 22.25 14.55 21.23 14.97 L 20.93 15.10 Q 19.85 15.55 19.04 17.08 L 18.86 17.42 Q 18.05 18.95 15.25 18.95 L 9.85 18.95 Q 7.05 18.95 6.09 16.32 Z',
          fill: 'url(#gicon-piggy-bank-glass-b1)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-piggy-bank-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-piggy-bank-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.43 6.58 Q 13.40 6.20 14.12 5.37 L 15.48 3.83 Q 16.20 3.00 16.43 4.07 L 16.97 6.53 Q 17.20 7.60 16.17 7.22 Z',
              fill: 'url(#gicon-piggy-bank-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.60 16.40 L 8.00 16.40 A 1.40 1.40 0 0 1 9.40 17.80 L 9.40 19.60 A 1.40 1.40 0 0 1 8.00 21.00 L 7.60 21.00 A 1.40 1.40 0 0 1 6.20 19.60 L 6.20 17.80 A 1.40 1.40 0 0 1 7.60 16.40 Z M 15.40 16.40 L 15.80 16.40 A 1.40 1.40 0 0 1 17.20 17.80 L 17.20 19.60 A 1.40 1.40 0 0 1 15.80 21.00 L 15.40 21.00 A 1.40 1.40 0 0 1 14.00 19.60 L 14.00 17.80 A 1.40 1.40 0 0 1 15.40 16.40 Z M 2.52 10.55 L 4.92 9.75 A 0.90 0.90 0 0 1 5.48 11.45 L 3.08 12.25 A 0.90 0.90 0 0 1 2.52 10.55 Z M 5.81 15.58 Q 4.85 12.95 5.48 10.70 L 5.62 10.20 Q 6.25 7.95 8.93 7.15 L 9.55 6.96 Q 12.25 6.15 14.95 6.78 L 15.55 6.92 Q 18.25 7.55 19.15 8.90 L 19.35 9.20 Q 20.25 10.55 21.15 10.73 L 21.35 10.77 Q 22.25 10.95 22.25 12.05 L 22.25 13.45 Q 22.25 14.55 21.23 14.97 L 20.93 15.10 Q 19.85 15.55 19.04 17.08 L 18.86 17.42 Q 18.05 18.95 15.25 18.95 L 9.85 18.95 Q 7.05 18.95 6.09 16.32 Z',
              fill: 'url(#gicon-piggy-bank-glass-b1)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.16 14.83 Q 4.20 12.20 4.83 9.95 L 4.97 9.45 Q 5.60 7.20 8.28 6.40 L 8.90 6.21 Q 11.60 5.40 14.30 6.03 L 14.90 6.17 Q 17.60 6.80 18.50 8.15 L 18.70 8.45 Q 19.60 9.80 20.50 9.98 L 20.70 10.02 Q 21.60 10.20 21.60 11.30 L 21.60 12.70 Q 21.60 13.80 20.58 14.22 L 20.28 14.35 Q 19.20 14.80 18.39 16.33 L 18.21 16.67 Q 17.40 18.20 14.60 18.20 L 9.20 18.20 Q 6.40 18.20 5.44 15.57 Z',
      fill: 'url(#gicon-piggy-bank-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.16 14.83 Q 4.20 12.20 4.83 9.95 L 4.97 9.45 Q 5.60 7.20 8.28 6.40 L 8.90 6.21 Q 11.60 5.40 14.30 6.03 L 14.90 6.17 Q 17.60 6.80 18.50 8.15 L 18.70 8.45 Q 19.60 9.80 20.50 9.98 L 20.70 10.02 Q 21.60 10.20 21.60 11.30 L 21.60 12.70 Q 21.60 13.80 20.58 14.22 L 20.28 14.35 Q 19.20 14.80 18.39 16.33 L 18.21 16.67 Q 17.40 18.20 14.60 18.20 L 9.20 18.20 Q 6.40 18.20 5.44 15.57 Z M 6.14 15.31 Q 6.92 17.45 9.20 17.45 L 14.67 17.45 Q 16.95 17.45 17.72 15.99 L 18.07 15.34 Q 18.66 14.21 19.65 13.80 L 20.32 13.52 Q 20.85 13.30 20.85 12.73 L 20.85 11.39 Q 20.85 10.81 20.29 10.70 L 19.91 10.63 Q 19.15 10.47 18.44 9.41 L 18.04 8.82 Q 17.14 7.46 14.93 6.95 L 14.03 6.74 Q 11.62 6.18 9.25 6.89 L 8.39 7.15 Q 6.21 7.80 5.66 9.77 L 5.54 10.20 Q 4.99 12.17 5.77 14.31 Z',
      fill: 'url(#gicon-piggy-bank-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.12 7.40 L 13.48 7.40 A 0.72 0.72 0 0 1 14.20 8.12 L 14.20 8.13 A 0.72 0.72 0 0 1 13.48 8.85 L 10.12 8.85 A 0.72 0.72 0 0 1 9.40 8.13 L 9.40 8.12 A 0.72 0.72 0 0 1 10.12 7.40 Z M 15.65 10.40 A 0.95 0.95 0 1 1 17.55 10.40 A 0.95 0.95 0 1 1 15.65 10.40 Z',
      fill: 'url(#gicon-piggy-bank-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
