import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'package',
  name: 'Package',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-package-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-package-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.59 3.66 Q 12.00 2.90 13.41 3.66 L 19.34 6.83 Q 20.40 7.40 19.34 7.97 L 12.79 11.48 Q 12.00 11.90 12.00 12.80 L 12.00 19.60 Q 12.00 21.20 10.59 20.44 L 5.19 17.55 Q 3.60 16.70 3.60 14.90 L 3.60 8.60 Q 3.60 7.40 4.66 6.83 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-package-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.59 3.66 Q 12.00 2.90 13.41 3.66 L 19.34 6.83 Q 20.40 7.40 19.34 7.97 L 12.79 11.48 Q 12.00 11.90 12.00 12.80 L 12.00 19.60 Q 12.00 21.20 10.59 20.44 L 5.19 17.55 Q 3.60 16.70 3.60 14.90 L 3.60 8.60 Q 3.60 7.40 4.66 6.83 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.9,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.9,
      x2: 0,
      y2: 14.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-package-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.20 9.00 Q 3.20 7.60 4.43 6.93 L 10.42 3.66 Q 12.00 2.80 13.58 3.66 L 19.57 6.93 Q 20.80 7.60 20.80 9.00 L 20.80 15.00 Q 20.80 16.80 19.22 17.66 L 13.58 20.74 Q 12.00 21.60 10.42 20.74 L 4.78 17.66 Q 3.20 16.80 3.20 15.00 Z',
          fill: 'url(#gicon-package-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-package-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-package-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.20 9.00 Q 3.20 7.60 4.43 6.93 L 10.42 3.66 Q 12.00 2.80 13.58 3.66 L 19.57 6.93 Q 20.80 7.60 20.80 9.00 L 20.80 15.00 Q 20.80 16.80 19.22 17.66 L 13.58 20.74 Q 12.00 21.60 10.42 20.74 L 4.78 17.66 Q 3.20 16.80 3.20 15.00 Z',
              fill: 'url(#gicon-package-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.59 3.66 Q 12.00 2.90 13.41 3.66 L 19.34 6.83 Q 20.40 7.40 19.34 7.97 L 12.79 11.48 Q 12.00 11.90 12.00 12.80 L 12.00 19.60 Q 12.00 21.20 10.59 20.44 L 5.19 17.55 Q 3.60 16.70 3.60 14.90 L 3.60 8.60 Q 3.60 7.40 4.66 6.83 Z',
      fill: 'url(#gicon-package-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.59 3.66 Q 12.00 2.90 13.41 3.66 L 19.34 6.83 Q 20.40 7.40 19.34 7.97 L 12.79 11.48 Q 12.00 11.90 12.00 12.80 L 12.00 19.60 Q 12.00 21.20 10.59 20.44 L 5.19 17.55 Q 3.60 16.70 3.60 14.90 L 3.60 8.60 Q 3.60 7.40 4.66 6.83 Z M 4.94 7.53 Q 4.35 7.85 4.35 8.52 L 4.35 14.98 Q 4.35 16.25 5.47 16.85 L 10.30 19.44 Q 11.25 19.95 11.25 18.87 L 11.25 11.83 Q 11.25 11.45 11.58 11.27 L 18.22 7.72 Q 18.81 7.40 18.22 7.08 L 12.95 4.26 Q 12.00 3.75 11.05 4.26 Z',
      fill: 'url(#gicon-package-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.06 8.64 L 11.66 12.64 A 0.72 0.72 0 0 0 12.34 11.36 L 4.74 7.36 A 0.72 0.72 0 0 0 4.06 8.64 Z M 11.28 12.00 L 11.28 19.80 A 0.72 0.72 0 0 0 12.72 19.80 L 12.72 12.00 A 0.72 0.72 0 0 0 11.28 12.00 Z',
      fill: 'url(#gicon-package-glass-f0)',
      fillRule: 'nonzero',
    },
    {
      tag: 'path',
      d: 'M 8.45 4.36 L 16.75 8.83 L 16.75 13.00 A 0.95 0.95 0 0 1 14.85 13.00 L 14.85 9.97 L 7.55 6.04 A 0.95 0.95 0 0 1 8.45 4.36 Z',
      fill: 'url(#gicon-package-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
