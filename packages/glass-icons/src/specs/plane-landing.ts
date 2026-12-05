import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'plane-landing',
  name: 'Plane landing',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-plane-landing-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-plane-landing-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.05 10.85 Q 2.60 10.40 2.57 9.70 L 2.44 6.45 Q 2.40 5.60 3.25 5.60 L 3.95 5.60 Q 4.80 5.60 5.38 6.22 L 7.16 8.12 Q 7.60 8.60 8.23 8.77 L 10.57 9.43 Q 11.20 9.60 10.99 8.98 L 9.47 4.41 Q 9.20 3.60 10.05 3.66 L 11.35 3.74 Q 12.20 3.80 12.63 4.53 L 16.07 10.44 Q 16.40 11.00 17.01 11.23 L 19.76 12.28 Q 20.60 12.60 21.14 13.32 L 21.26 13.48 Q 21.80 14.20 20.99 14.65 L 20.79 14.76 Q 20.00 15.20 19.13 14.98 L 12.13 13.19 Q 11.40 13.00 10.67 12.85 L 4.33 11.55 Q 3.60 11.40 3.15 10.95 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-plane-landing-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.05 10.85 Q 2.60 10.40 2.57 9.70 L 2.44 6.45 Q 2.40 5.60 3.25 5.60 L 3.95 5.60 Q 4.80 5.60 5.38 6.22 L 7.16 8.12 Q 7.60 8.60 8.23 8.77 L 10.57 9.43 Q 11.20 9.60 10.99 8.98 L 9.47 4.41 Q 9.20 3.60 10.05 3.66 L 11.35 3.74 Q 12.20 3.80 12.63 4.53 L 16.07 10.44 Q 16.40 11.00 17.01 11.23 L 19.76 12.28 Q 20.60 12.60 21.14 13.32 L 21.26 13.48 Q 21.80 14.20 20.99 14.65 L 20.79 14.76 Q 20.00 15.20 19.13 14.98 L 12.13 13.19 Q 11.40 13.00 10.67 12.85 L 4.33 11.55 Q 3.60 11.40 3.15 10.95 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-landing-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-landing-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 19,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-landing-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plane-landing-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 10.79,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-plane-landing-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.70 11.70 Q 3.25 11.25 3.22 10.55 L 3.09 7.30 Q 3.05 6.45 3.90 6.45 L 4.60 6.45 Q 5.45 6.45 6.03 7.07 L 7.81 8.97 Q 8.25 9.45 8.88 9.62 L 11.22 10.28 Q 11.85 10.45 11.64 9.83 L 10.12 5.26 Q 9.85 4.45 10.70 4.51 L 12.00 4.59 Q 12.85 4.65 13.28 5.38 L 16.72 11.29 Q 17.05 11.85 17.66 12.08 L 20.41 13.13 Q 21.25 13.45 21.79 14.17 L 21.91 14.33 Q 22.45 15.05 21.64 15.50 L 21.44 15.61 Q 20.65 16.05 19.78 15.83 L 12.78 14.04 Q 12.05 13.85 11.32 13.70 L 4.98 12.40 Q 4.25 12.25 3.80 11.80 Z',
          fill: 'url(#gicon-plane-landing-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plane-landing-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 19.00 L 19.80 19.00 A 1.20 1.20 0 0 1 21.00 20.20 L 21.00 20.20 A 1.20 1.20 0 0 1 19.80 21.40 L 4.20 21.40 A 1.20 1.20 0 0 1 3.00 20.20 L 3.00 20.20 A 1.20 1.20 0 0 1 4.20 19.00 Z',
          fill: 'url(#gicon-plane-landing-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plane-landing-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-plane-landing-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.70 11.70 Q 3.25 11.25 3.22 10.55 L 3.09 7.30 Q 3.05 6.45 3.90 6.45 L 4.60 6.45 Q 5.45 6.45 6.03 7.07 L 7.81 8.97 Q 8.25 9.45 8.88 9.62 L 11.22 10.28 Q 11.85 10.45 11.64 9.83 L 10.12 5.26 Q 9.85 4.45 10.70 4.51 L 12.00 4.59 Q 12.85 4.65 13.28 5.38 L 16.72 11.29 Q 17.05 11.85 17.66 12.08 L 20.41 13.13 Q 21.25 13.45 21.79 14.17 L 21.91 14.33 Q 22.45 15.05 21.64 15.50 L 21.44 15.61 Q 20.65 16.05 19.78 15.83 L 12.78 14.04 Q 12.05 13.85 11.32 13.70 L 4.98 12.40 Q 4.25 12.25 3.80 11.80 Z',
              fill: 'url(#gicon-plane-landing-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 4.20 19.00 L 19.80 19.00 A 1.20 1.20 0 0 1 21.00 20.20 L 21.00 20.20 A 1.20 1.20 0 0 1 19.80 21.40 L 4.20 21.40 A 1.20 1.20 0 0 1 3.00 20.20 L 3.00 20.20 A 1.20 1.20 0 0 1 4.20 19.00 Z',
              fill: 'url(#gicon-plane-landing-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.05 10.85 Q 2.60 10.40 2.57 9.70 L 2.44 6.45 Q 2.40 5.60 3.25 5.60 L 3.95 5.60 Q 4.80 5.60 5.38 6.22 L 7.16 8.12 Q 7.60 8.60 8.23 8.77 L 10.57 9.43 Q 11.20 9.60 10.99 8.98 L 9.47 4.41 Q 9.20 3.60 10.05 3.66 L 11.35 3.74 Q 12.20 3.80 12.63 4.53 L 16.07 10.44 Q 16.40 11.00 17.01 11.23 L 19.76 12.28 Q 20.60 12.60 21.14 13.32 L 21.26 13.48 Q 21.80 14.20 20.99 14.65 L 20.79 14.76 Q 20.00 15.20 19.13 14.98 L 12.13 13.19 Q 11.40 13.00 10.67 12.85 L 4.33 11.55 Q 3.60 11.40 3.15 10.95 Z',
      fill: 'url(#gicon-plane-landing-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.05 10.85 Q 2.60 10.40 2.57 9.70 L 2.44 6.45 Q 2.40 5.60 3.25 5.60 L 3.95 5.60 Q 4.80 5.60 5.38 6.22 L 7.16 8.12 Q 7.60 8.60 8.23 8.77 L 10.57 9.43 Q 11.20 9.60 10.99 8.98 L 9.47 4.41 Q 9.20 3.60 10.05 3.66 L 11.35 3.74 Q 12.20 3.80 12.63 4.53 L 16.07 10.44 Q 16.40 11.00 17.01 11.23 L 19.76 12.28 Q 20.60 12.60 21.14 13.32 L 21.26 13.48 Q 21.80 14.20 20.99 14.65 L 20.79 14.76 Q 20.00 15.20 19.13 14.98 L 12.13 13.19 Q 11.40 13.00 10.67 12.85 L 4.33 11.55 Q 3.60 11.40 3.15 10.95 Z M 3.72 10.46 Q 3.97 10.71 4.31 10.78 L 11.23 12.20 Q 11.57 12.27 11.91 12.36 L 19.53 14.31 Q 19.90 14.40 20.22 14.22 L 20.33 14.16 Q 20.68 13.96 20.43 13.63 L 20.36 13.52 Q 20.13 13.22 19.78 13.09 L 16.21 11.73 Q 15.89 11.61 15.71 11.30 L 11.93 4.82 Q 11.75 4.52 11.40 4.50 L 10.61 4.45 Q 10.26 4.42 10.38 4.75 L 12.25 10.37 Q 12.36 10.70 12.02 10.61 L 7.53 9.36 Q 7.20 9.27 6.96 9.01 L 4.71 6.61 Q 4.47 6.35 4.12 6.35 L 3.53 6.35 Q 3.18 6.35 3.20 6.70 L 3.32 9.73 Q 3.34 10.08 3.58 10.32 Z',
      fill: 'url(#gicon-plane-landing-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
