import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'paintbrush',
  name: 'Paintbrush',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-paintbrush-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-paintbrush-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.18 12.18 Q 11.40 11.40 11.47 10.30 L 11.51 9.64 Q 11.60 8.20 12.79 6.85 L 13.41 6.15 Q 14.60 4.80 16.34 4.32 L 19.44 3.47 Q 20.40 3.20 20.49 4.19 L 20.51 4.41 Q 20.60 5.40 20.25 6.44 L 19.77 7.89 Q 19.20 9.60 17.85 10.79 L 17.15 11.41 Q 15.80 12.60 14.72 12.96 L 14.44 13.05 Q 13.40 13.40 12.62 12.62 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-paintbrush-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.18 12.18 Q 11.40 11.40 11.47 10.30 L 11.51 9.64 Q 11.60 8.20 12.79 6.85 L 13.41 6.15 Q 14.60 4.80 16.34 4.32 L 19.44 3.47 Q 20.40 3.20 20.49 4.19 L 20.51 4.41 Q 20.60 5.40 20.25 6.44 L 19.77 7.89 Q 19.20 9.60 17.85 10.79 L 17.15 11.41 Q 15.80 12.60 14.72 12.96 L 14.44 13.05 Q 13.40 13.40 12.62 12.62 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paintbrush-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paintbrush-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 13.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paintbrush-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 9.52,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paintbrush-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.4,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-paintbrush-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.37 19.57 L 9.57 12.37 A 1.45 1.45 0 0 1 11.63 14.43 L 4.43 21.63 A 1.45 1.45 0 0 1 2.37 19.57 Z M 9.97 11.83 Q 9.40 12.40 9.97 12.97 L 11.63 14.63 Q 12.20 15.20 12.77 14.63 L 13.43 13.97 Q 14.00 13.40 13.43 12.83 L 11.77 11.17 Q 11.20 10.60 10.63 11.17 Z M 12.73 12.83 Q 11.95 12.05 12.02 10.95 L 12.06 10.29 Q 12.15 8.85 13.34 7.50 L 13.96 6.80 Q 15.15 5.45 16.89 4.97 L 19.99 4.12 Q 20.95 3.85 21.04 4.84 L 21.06 5.06 Q 21.15 6.05 20.80 7.09 L 20.32 8.54 Q 19.75 10.25 18.40 11.44 L 17.70 12.06 Q 16.35 13.25 15.27 13.61 L 14.99 13.70 Q 13.95 14.05 13.17 13.27 Z',
          fill: 'url(#gicon-paintbrush-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-paintbrush-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-paintbrush-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.37 19.57 L 9.57 12.37 A 1.45 1.45 0 0 1 11.63 14.43 L 4.43 21.63 A 1.45 1.45 0 0 1 2.37 19.57 Z M 9.97 11.83 Q 9.40 12.40 9.97 12.97 L 11.63 14.63 Q 12.20 15.20 12.77 14.63 L 13.43 13.97 Q 14.00 13.40 13.43 12.83 L 11.77 11.17 Q 11.20 10.60 10.63 11.17 Z M 12.73 12.83 Q 11.95 12.05 12.02 10.95 L 12.06 10.29 Q 12.15 8.85 13.34 7.50 L 13.96 6.80 Q 15.15 5.45 16.89 4.97 L 19.99 4.12 Q 20.95 3.85 21.04 4.84 L 21.06 5.06 Q 21.15 6.05 20.80 7.09 L 20.32 8.54 Q 19.75 10.25 18.40 11.44 L 17.70 12.06 Q 16.35 13.25 15.27 13.61 L 14.99 13.70 Q 13.95 14.05 13.17 13.27 Z',
              fill: 'url(#gicon-paintbrush-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.18 12.18 Q 11.40 11.40 11.47 10.30 L 11.51 9.64 Q 11.60 8.20 12.79 6.85 L 13.41 6.15 Q 14.60 4.80 16.34 4.32 L 19.44 3.47 Q 20.40 3.20 20.49 4.19 L 20.51 4.41 Q 20.60 5.40 20.25 6.44 L 19.77 7.89 Q 19.20 9.60 17.85 10.79 L 17.15 11.41 Q 15.80 12.60 14.72 12.96 L 14.44 13.05 Q 13.40 13.40 12.62 12.62 Z',
      fill: 'url(#gicon-paintbrush-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.18 12.18 Q 11.40 11.40 11.47 10.30 L 11.51 9.64 Q 11.60 8.20 12.79 6.85 L 13.41 6.15 Q 14.60 4.80 16.34 4.32 L 19.44 3.47 Q 20.40 3.20 20.49 4.19 L 20.51 4.41 Q 20.60 5.40 20.25 6.44 L 19.77 7.89 Q 19.20 9.60 17.85 10.79 L 17.15 11.41 Q 15.80 12.60 14.72 12.96 L 14.44 13.05 Q 13.40 13.40 12.62 12.62 Z M 13.20 12.14 Q 13.60 12.54 14.15 12.36 L 14.60 12.21 Q 15.42 11.94 16.37 11.09 L 17.60 10.01 Q 18.55 9.17 18.96 7.96 L 19.66 5.86 Q 19.84 5.31 19.79 4.79 L 19.78 4.63 Q 19.73 4.16 19.28 4.29 L 16.24 5.12 Q 15.01 5.46 14.17 6.42 L 13.18 7.55 Q 12.33 8.50 12.26 9.68 L 12.21 10.54 Q 12.17 11.11 12.58 11.52 Z',
      fill: 'url(#gicon-paintbrush-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.00 11.60 Q 9.40 12.20 10.00 12.80 L 11.80 14.60 Q 12.40 15.20 13.00 14.60 L 13.60 14.00 Q 14.20 13.40 13.60 12.80 L 11.80 11.00 Q 11.20 10.40 10.60 11.00 Z',
      fill: 'url(#gicon-paintbrush-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
