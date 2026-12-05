import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'phone-outgoing',
  name: 'Phone outgoing',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-phone-outgoing-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-phone-outgoing-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.93 7.39 Q 4.20 6.40 5.37 5.23 L 5.63 4.97 Q 6.80 3.80 7.97 4.88 L 8.37 5.25 Q 9.40 6.20 8.86 7.37 L 8.66 7.80 Q 8.20 8.80 8.81 9.72 L 9.82 11.24 Q 10.60 12.40 11.73 13.23 L 14.07 14.97 Q 15.20 15.80 16.37 15.26 L 16.80 15.06 Q 17.80 14.60 18.55 15.41 L 19.25 16.17 Q 20.20 17.20 19.21 18.19 L 18.77 18.63 Q 17.60 19.80 15.81 19.97 L 15.29 20.02 Q 13.40 20.20 11.53 19.03 L 10.47 18.37 Q 8.60 17.20 7.23 15.48 L 5.97 13.92 Q 4.60 12.20 4.15 10.58 L 4.05 10.22 Q 3.60 8.60 3.87 7.61 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-phone-outgoing-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.93 7.39 Q 4.20 6.40 5.37 5.23 L 5.63 4.97 Q 6.80 3.80 7.97 4.88 L 8.37 5.25 Q 9.40 6.20 8.86 7.37 L 8.66 7.80 Q 8.20 8.80 8.81 9.72 L 9.82 11.24 Q 10.60 12.40 11.73 13.23 L 14.07 14.97 Q 15.20 15.80 16.37 15.26 L 16.80 15.06 Q 17.80 14.60 18.55 15.41 L 19.25 16.17 Q 20.20 17.20 19.21 18.19 L 18.77 18.63 Q 17.60 19.80 15.81 19.97 L 15.29 20.02 Q 13.40 20.20 11.53 19.03 L 10.47 18.37 Q 8.60 17.20 7.23 15.48 L 5.97 13.92 Q 4.60 12.20 4.15 10.58 L 4.05 10.22 Q 3.60 8.60 3.87 7.61 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-outgoing-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-outgoing-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 10.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-outgoing-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-phone-outgoing-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-phone-outgoing-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.68 8.24 Q 4.95 7.25 6.12 6.08 L 6.38 5.82 Q 7.55 4.65 8.72 5.73 L 9.12 6.10 Q 10.15 7.05 9.61 8.22 L 9.41 8.65 Q 8.95 9.65 9.56 10.57 L 10.57 12.09 Q 11.35 13.25 12.48 14.08 L 14.82 15.82 Q 15.95 16.65 17.12 16.11 L 17.55 15.91 Q 18.55 15.45 19.30 16.26 L 20.00 17.02 Q 20.95 18.05 19.96 19.04 L 19.52 19.48 Q 18.35 20.65 16.56 20.82 L 16.04 20.87 Q 14.15 21.05 12.28 19.88 L 11.22 19.22 Q 9.35 18.05 7.98 16.33 L 6.72 14.77 Q 5.35 13.05 4.90 11.43 L 4.80 11.07 Q 4.35 9.45 4.62 8.46 Z',
          fill: 'url(#gicon-phone-outgoing-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-phone-outgoing-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.87 10.27 Q 14.51 10.91 15.14 10.27 L 18.38 7.03 Q 18.70 6.71 19.02 7.03 L 19.66 7.67 Q 20.19 8.20 20.22 7.45 L 20.37 4.35 Q 20.40 3.60 19.65 3.63 L 16.55 3.78 Q 15.80 3.81 16.33 4.34 L 16.97 4.98 Q 17.29 5.30 16.97 5.62 L 13.73 8.86 Q 13.09 9.49 13.73 10.13 Z',
          fill: 'url(#gicon-phone-outgoing-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-phone-outgoing-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-phone-outgoing-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.68 8.24 Q 4.95 7.25 6.12 6.08 L 6.38 5.82 Q 7.55 4.65 8.72 5.73 L 9.12 6.10 Q 10.15 7.05 9.61 8.22 L 9.41 8.65 Q 8.95 9.65 9.56 10.57 L 10.57 12.09 Q 11.35 13.25 12.48 14.08 L 14.82 15.82 Q 15.95 16.65 17.12 16.11 L 17.55 15.91 Q 18.55 15.45 19.30 16.26 L 20.00 17.02 Q 20.95 18.05 19.96 19.04 L 19.52 19.48 Q 18.35 20.65 16.56 20.82 L 16.04 20.87 Q 14.15 21.05 12.28 19.88 L 11.22 19.22 Q 9.35 18.05 7.98 16.33 L 6.72 14.77 Q 5.35 13.05 4.90 11.43 L 4.80 11.07 Q 4.35 9.45 4.62 8.46 Z',
              fill: 'url(#gicon-phone-outgoing-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 13.87 10.27 Q 14.51 10.91 15.14 10.27 L 18.38 7.03 Q 18.70 6.71 19.02 7.03 L 19.66 7.67 Q 20.19 8.20 20.22 7.45 L 20.37 4.35 Q 20.40 3.60 19.65 3.63 L 16.55 3.78 Q 15.80 3.81 16.33 4.34 L 16.97 4.98 Q 17.29 5.30 16.97 5.62 L 13.73 8.86 Q 13.09 9.49 13.73 10.13 Z',
              fill: 'url(#gicon-phone-outgoing-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.93 7.39 Q 4.20 6.40 5.37 5.23 L 5.63 4.97 Q 6.80 3.80 7.97 4.88 L 8.37 5.25 Q 9.40 6.20 8.86 7.37 L 8.66 7.80 Q 8.20 8.80 8.81 9.72 L 9.82 11.24 Q 10.60 12.40 11.73 13.23 L 14.07 14.97 Q 15.20 15.80 16.37 15.26 L 16.80 15.06 Q 17.80 14.60 18.55 15.41 L 19.25 16.17 Q 20.20 17.20 19.21 18.19 L 18.77 18.63 Q 17.60 19.80 15.81 19.97 L 15.29 20.02 Q 13.40 20.20 11.53 19.03 L 10.47 18.37 Q 8.60 17.20 7.23 15.48 L 5.97 13.92 Q 4.60 12.20 4.15 10.58 L 4.05 10.22 Q 3.60 8.60 3.87 7.61 Z',
      fill: 'url(#gicon-phone-outgoing-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.93 7.39 Q 4.20 6.40 5.37 5.23 L 5.63 4.97 Q 6.80 3.80 7.97 4.88 L 8.37 5.25 Q 9.40 6.20 8.86 7.37 L 8.66 7.80 Q 8.20 8.80 8.81 9.72 L 9.82 11.24 Q 10.60 12.40 11.73 13.23 L 14.07 14.97 Q 15.20 15.80 16.37 15.26 L 16.80 15.06 Q 17.80 14.60 18.55 15.41 L 19.25 16.17 Q 20.20 17.20 19.21 18.19 L 18.77 18.63 Q 17.60 19.80 15.81 19.97 L 15.29 20.02 Q 13.40 20.20 11.53 19.03 L 10.47 18.37 Q 8.60 17.20 7.23 15.48 L 5.97 13.92 Q 4.60 12.20 4.15 10.58 L 4.05 10.22 Q 3.60 8.60 3.87 7.61 Z M 4.60 7.78 Q 4.38 8.60 4.72 9.83 L 4.87 10.39 Q 5.28 11.85 6.33 13.16 L 8.06 15.32 Q 9.11 16.63 10.53 17.52 L 12.16 18.54 Q 13.58 19.43 15.24 19.27 L 15.99 19.20 Q 17.26 19.08 18.12 18.22 L 18.54 17.80 Q 19.16 17.18 18.57 16.54 L 18.01 15.93 Q 17.62 15.51 17.10 15.75 L 15.91 16.30 Q 15.11 16.67 14.41 16.15 L 10.75 13.45 Q 10.05 12.93 9.56 12.20 L 7.66 9.35 Q 7.34 8.87 7.58 8.34 L 8.12 7.18 Q 8.49 6.38 7.85 5.79 L 7.57 5.53 Q 6.82 4.84 5.94 5.72 L 5.75 5.91 Q 4.87 6.79 4.65 7.60 Z',
      fill: 'url(#gicon-phone-outgoing-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
