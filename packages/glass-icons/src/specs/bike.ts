import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bike',
  name: 'Bike',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bike-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bike-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.05 15.60 L 9.09 7.95 L 16.81 7.95 L 12.11 16.85 L 5.80 16.85 A 0.85 0.85 0 0 1 5.80 15.15 L 11.09 15.15 L 13.99 9.65 L 10.11 9.65 L 6.55 16.40 A 0.85 0.85 0 0 1 5.05 15.60 Z M 10.78 16.24 L 8.18 7.44 A 0.85 0.85 0 0 1 9.82 6.96 L 12.42 15.76 A 0.85 0.85 0 0 1 10.78 16.24 Z M 17.40 16.28 L 14.00 6.48 A 0.85 0.85 0 0 1 15.60 5.92 L 19.00 15.72 A 0.85 0.85 0 0 1 17.40 16.28 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bike-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.05 15.60 L 9.09 7.95 L 16.81 7.95 L 12.11 16.85 L 5.80 16.85 A 0.85 0.85 0 0 1 5.80 15.15 L 11.09 15.15 L 13.99 9.65 L 10.11 9.65 L 6.55 16.40 A 0.85 0.85 0 0 1 5.05 15.60 Z M 10.78 16.24 L 8.18 7.44 A 0.85 0.85 0 0 1 9.82 6.96 L 12.42 15.76 A 0.85 0.85 0 0 1 10.78 16.24 Z M 17.40 16.28 L 14.00 6.48 A 0.85 0.85 0 0 1 15.60 5.92 L 19.00 15.72 A 0.85 0.85 0 0 1 17.40 16.28 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bike-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.9,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bike-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.3,
      x2: 0,
      y2: 17.65,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bike-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bike-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bike-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 12.7,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-bike-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.05 15.60 L 9.09 7.95 L 16.81 7.95 L 12.11 16.85 L 5.80 16.85 A 0.85 0.85 0 0 1 5.80 15.15 L 11.09 15.15 L 13.99 9.65 L 10.11 9.65 L 6.55 16.40 A 0.85 0.85 0 0 1 5.05 15.60 Z M 10.78 16.24 L 8.18 7.44 A 0.85 0.85 0 0 1 9.82 6.96 L 12.42 15.76 A 0.85 0.85 0 0 1 10.78 16.24 Z M 17.40 16.28 L 14.00 6.48 A 0.85 0.85 0 0 1 15.60 5.92 L 19.00 15.72 A 0.85 0.85 0 0 1 17.40 16.28 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bike-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 1.70 16.00 A 4.10 4.10 0 1 1 9.90 16.00 A 4.10 4.10 0 1 1 1.70 16.00 Z M 3.25 16.00 A 2.55 2.55 0 1 0 8.35 16.00 A 2.55 2.55 0 1 0 3.25 16.00 Z M 14.10 16.00 A 4.10 4.10 0 1 1 22.30 16.00 A 4.10 4.10 0 1 1 14.10 16.00 Z M 15.65 16.00 A 2.55 2.55 0 1 0 20.75 16.00 A 2.55 2.55 0 1 0 15.65 16.00 Z',
          fill: 'url(#gicon-bike-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bike-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.90 5.80 L 10.50 5.80 A 0.90 0.90 0 0 1 11.40 6.70 L 11.40 6.70 A 0.90 0.90 0 0 1 10.50 7.60 L 7.90 7.60 A 0.90 0.90 0 0 1 7.00 6.70 L 7.00 6.70 A 0.90 0.90 0 0 1 7.90 5.80 Z M 14.70 5.30 L 16.90 5.30 A 0.90 0.90 0 0 1 17.80 6.20 L 17.80 6.20 A 0.90 0.90 0 0 1 16.90 7.10 L 14.70 7.10 A 0.90 0.90 0 0 1 13.80 6.20 L 13.80 6.20 A 0.90 0.90 0 0 1 14.70 5.30 Z M 9.95 16.00 A 1.65 1.65 0 1 1 13.25 16.00 A 1.65 1.65 0 1 1 9.95 16.00 Z',
          fill: 'url(#gicon-bike-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bike-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 16.20 L 9.64 8.55 L 17.36 8.55 L 12.66 17.45 L 6.35 17.45 A 0.85 0.85 0 0 1 6.35 15.75 L 11.64 15.75 L 14.54 10.25 L 10.66 10.25 L 7.10 17.00 A 0.85 0.85 0 0 1 5.60 16.20 Z M 11.33 16.84 L 8.73 8.04 A 0.85 0.85 0 0 1 10.37 7.56 L 12.97 16.36 A 0.85 0.85 0 0 1 11.33 16.84 Z M 17.95 16.88 L 14.55 7.08 A 0.85 0.85 0 0 1 16.15 6.52 L 19.55 16.32 A 0.85 0.85 0 0 1 17.95 16.88 Z',
          fill: 'url(#gicon-bike-glass-b2)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bike-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bike-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 1.70 16.00 A 4.10 4.10 0 1 1 9.90 16.00 A 4.10 4.10 0 1 1 1.70 16.00 Z M 3.25 16.00 A 2.55 2.55 0 1 0 8.35 16.00 A 2.55 2.55 0 1 0 3.25 16.00 Z M 14.10 16.00 A 4.10 4.10 0 1 1 22.30 16.00 A 4.10 4.10 0 1 1 14.10 16.00 Z M 15.65 16.00 A 2.55 2.55 0 1 0 20.75 16.00 A 2.55 2.55 0 1 0 15.65 16.00 Z',
              fill: 'url(#gicon-bike-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.90 5.80 L 10.50 5.80 A 0.90 0.90 0 0 1 11.40 6.70 L 11.40 6.70 A 0.90 0.90 0 0 1 10.50 7.60 L 7.90 7.60 A 0.90 0.90 0 0 1 7.00 6.70 L 7.00 6.70 A 0.90 0.90 0 0 1 7.90 5.80 Z M 14.70 5.30 L 16.90 5.30 A 0.90 0.90 0 0 1 17.80 6.20 L 17.80 6.20 A 0.90 0.90 0 0 1 16.90 7.10 L 14.70 7.10 A 0.90 0.90 0 0 1 13.80 6.20 L 13.80 6.20 A 0.90 0.90 0 0 1 14.70 5.30 Z M 9.95 16.00 A 1.65 1.65 0 1 1 13.25 16.00 A 1.65 1.65 0 1 1 9.95 16.00 Z',
              fill: 'url(#gicon-bike-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 5.60 16.20 L 9.64 8.55 L 17.36 8.55 L 12.66 17.45 L 6.35 17.45 A 0.85 0.85 0 0 1 6.35 15.75 L 11.64 15.75 L 14.54 10.25 L 10.66 10.25 L 7.10 17.00 A 0.85 0.85 0 0 1 5.60 16.20 Z M 11.33 16.84 L 8.73 8.04 A 0.85 0.85 0 0 1 10.37 7.56 L 12.97 16.36 A 0.85 0.85 0 0 1 11.33 16.84 Z M 17.95 16.88 L 14.55 7.08 A 0.85 0.85 0 0 1 16.15 6.52 L 19.55 16.32 A 0.85 0.85 0 0 1 17.95 16.88 Z',
              fill: 'url(#gicon-bike-glass-b2)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.05 15.60 L 9.09 7.95 L 16.81 7.95 L 12.11 16.85 L 5.80 16.85 A 0.85 0.85 0 0 1 5.80 15.15 L 11.09 15.15 L 13.99 9.65 L 10.11 9.65 L 6.55 16.40 A 0.85 0.85 0 0 1 5.05 15.60 Z M 10.78 16.24 L 8.18 7.44 A 0.85 0.85 0 0 1 9.82 6.96 L 12.42 15.76 A 0.85 0.85 0 0 1 10.78 16.24 Z M 17.40 16.28 L 14.00 6.48 A 0.85 0.85 0 0 1 15.60 5.92 L 19.00 15.72 A 0.85 0.85 0 0 1 17.40 16.28 Z',
      fill: 'url(#gicon-bike-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bike-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 5.05 15.60 L 9.09 7.95 L 16.81 7.95 L 12.11 16.85 L 5.80 16.85 A 0.85 0.85 0 0 1 5.80 15.15 L 11.09 15.15 L 13.99 9.65 L 10.11 9.65 L 6.55 16.40 A 0.85 0.85 0 0 1 5.05 15.60 Z M 10.78 16.24 L 8.18 7.44 A 0.85 0.85 0 0 1 9.82 6.96 L 12.42 15.76 A 0.85 0.85 0 0 1 10.78 16.24 Z M 17.40 16.28 L 14.00 6.48 A 0.85 0.85 0 0 1 15.60 5.92 L 19.00 15.72 A 0.85 0.85 0 0 1 17.40 16.28 Z',
          fill: 'none',
          stroke: 'url(#gicon-bike-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
