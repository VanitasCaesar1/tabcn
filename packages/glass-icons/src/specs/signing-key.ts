import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'signing-key',
  name: 'Signing key',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-signing-key-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-signing-key-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'rect',
          x: -12,
          y: -12,
          width: 48,
          height: 48,
          fill: '#fff',
        },
        {
          tag: 'path',
          d: 'M 2.55 17.10 A 4.35 4.35 0 1 1 11.25 17.10 A 4.35 4.35 0 1 1 2.55 17.10 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 10.83 13.80 Q 11.36 14.33 11.92 13.83 L 12.93 12.93 Q 13.38 12.53 13.98 12.59 L 15.06 12.70 Q 16.21 12.81 16.67 11.76 L 19.86 4.57 Q 20.20 3.80 19.43 4.14 L 12.24 7.33 Q 11.19 7.79 11.30 8.94 L 11.41 10.02 Q 11.47 10.62 11.07 11.07 L 10.17 12.08 Q 9.67 12.64 10.20 13.17 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-signing-key-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.55 17.10 A 4.35 4.35 0 1 1 11.25 17.10 A 4.35 4.35 0 1 1 2.55 17.10 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 10.83 13.80 Q 11.36 14.33 11.92 13.83 L 12.93 12.93 Q 13.38 12.53 13.98 12.59 L 15.06 12.70 Q 16.21 12.81 16.67 11.76 L 19.86 4.57 Q 20.20 3.80 19.43 4.14 L 12.24 7.33 Q 11.19 7.79 11.30 8.94 L 11.41 10.02 Q 11.47 10.62 11.07 11.07 L 10.17 12.08 Q 9.67 12.64 10.20 13.17 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signing-key-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 22.25,
      stops: [
        {
          stopColor: '#6c6c72',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#2d2d32',
          stopOpacity: 1,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signing-key-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.75,
      x2: 0,
      y2: 21.45,
      stops: [
        {
          stopColor: '#e3e3e5',
          stopOpacity: 0.62,
        },
        {
          offset: '1',
          stopColor: '#bbbbc0',
          stopOpacity: 0.62,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signing-key-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.75,
      x2: 0,
      y2: 18.14,
      stops: [
        {
          stopColor: '#fff',
        },
        {
          offset: '1',
          stopColor: '#fff',
          stopOpacity: 0,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signing-key-glass-g1',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 14.33,
      stops: [
        {
          stopColor: '#e3e3e5',
          stopOpacity: 0.62,
        },
        {
          offset: '1',
          stopColor: '#bbbbc0',
          stopOpacity: 0.62,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signing-key-glass-r1',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 10.33,
      stops: [
        {
          stopColor: '#fff',
        },
        {
          offset: '1',
          stopColor: '#fff',
          stopOpacity: 0,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signing-key-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.15,
      x2: 0,
      y2: 19.05,
      stops: [
        {
          stopColor: '#5b5b5e',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#161617',
          stopOpacity: 1,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signing-key-glass-f1',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.0,
      x2: 0,
      y2: 9.66,
      stops: [
        {
          stopColor: '#5b5b5e',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#161617',
          stopOpacity: 1,
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-signing-key-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.25 17.90 A 4.35 4.35 0 1 1 11.95 17.90 A 4.35 4.35 0 1 1 3.25 17.90 Z M 10.72 15.77 Q 11.07 16.12 11.43 15.77 L 13.19 14.00 Q 13.55 13.65 13.19 13.29 L 12.21 12.31 Q 11.85 11.95 11.50 12.31 L 9.73 14.07 Q 9.38 14.43 9.73 14.78 Z M 11.53 14.60 Q 12.06 15.13 12.62 14.63 L 13.63 13.73 Q 14.08 13.33 14.68 13.39 L 15.76 13.50 Q 16.91 13.61 17.37 12.56 L 20.56 5.37 Q 20.90 4.60 20.13 4.94 L 12.94 8.13 Q 11.89 8.59 12.00 9.74 L 12.11 10.82 Q 12.17 11.42 11.77 11.87 L 10.87 12.88 Q 10.37 13.44 10.90 13.97 Z',
          fill: 'url(#gicon-signing-key-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-signing-key-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-signing-key-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.25 17.90 A 4.35 4.35 0 1 1 11.95 17.90 A 4.35 4.35 0 1 1 3.25 17.90 Z M 10.72 15.77 Q 11.07 16.12 11.43 15.77 L 13.19 14.00 Q 13.55 13.65 13.19 13.29 L 12.21 12.31 Q 11.85 11.95 11.50 12.31 L 9.73 14.07 Q 9.38 14.43 9.73 14.78 Z M 11.53 14.60 Q 12.06 15.13 12.62 14.63 L 13.63 13.73 Q 14.08 13.33 14.68 13.39 L 15.76 13.50 Q 16.91 13.61 17.37 12.56 L 20.56 5.37 Q 20.90 4.60 20.13 4.94 L 12.94 8.13 Q 11.89 8.59 12.00 9.74 L 12.11 10.82 Q 12.17 11.42 11.77 11.87 L 10.87 12.88 Q 10.37 13.44 10.90 13.97 Z',
              fill: 'url(#gicon-signing-key-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.55 17.10 A 4.35 4.35 0 1 1 11.25 17.10 A 4.35 4.35 0 1 1 2.55 17.10 Z',
      fill: 'url(#gicon-signing-key-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.55 17.10 A 4.35 4.35 0 1 1 11.25 17.10 A 4.35 4.35 0 1 1 2.55 17.10 Z M 3.30 17.10 A 3.60 3.60 0 1 0 10.50 17.10 A 3.60 3.60 0 1 0 3.30 17.10 Z',
      fill: 'url(#gicon-signing-key-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.83 13.80 Q 11.36 14.33 11.92 13.83 L 12.93 12.93 Q 13.38 12.53 13.98 12.59 L 15.06 12.70 Q 16.21 12.81 16.67 11.76 L 19.86 4.57 Q 20.20 3.80 19.43 4.14 L 12.24 7.33 Q 11.19 7.79 11.30 8.94 L 11.41 10.02 Q 11.47 10.62 11.07 11.07 L 10.17 12.08 Q 9.67 12.64 10.20 13.17 Z',
      fill: 'url(#gicon-signing-key-glass-g1)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.20 13.17 Q 9.67 12.64 10.17 12.08 L 11.07 11.07 Q 11.47 10.62 11.41 10.02 L 11.30 8.94 Q 11.19 7.79 12.24 7.33 L 19.43 4.14 Q 20.20 3.80 19.86 4.57 L 16.67 11.76 Q 16.21 12.81 15.06 12.70 L 13.98 12.59 Q 13.38 12.53 12.93 12.93 L 11.92 13.83 Q 11.36 14.33 10.83 13.80 Z M 11.18 13.09 Q 11.39 13.30 11.62 13.10 L 13.01 11.85 Q 13.12 11.75 13.27 11.77 L 15.05 11.94 Q 15.74 12.01 16.03 11.37 L 18.57 5.64 Q 18.73 5.27 18.36 5.43 L 12.63 7.97 Q 11.99 8.26 12.06 8.95 L 12.23 10.73 Q 12.25 10.88 12.15 10.99 L 10.90 12.38 Q 10.70 12.61 10.91 12.82 Z',
      fill: 'url(#gicon-signing-key-glass-r1)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.85 17.60 A 1.45 1.45 0 1 1 7.75 17.60 A 1.45 1.45 0 1 1 4.85 17.60 Z',
      fill: 'url(#gicon-signing-key-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.34 8.61 A 1.05 1.05 0 1 1 16.44 8.61 A 1.05 1.05 0 1 1 14.34 8.61 Z M 16.23 8.45 L 19.83 4.84 A 0.48 0.48 0 0 1 19.16 4.17 L 15.55 7.77 A 0.48 0.48 0 0 1 16.23 8.45 Z',
      fill: 'url(#gicon-signing-key-glass-f1)',
      fillRule: 'nonzero',
    },
  ],
};
