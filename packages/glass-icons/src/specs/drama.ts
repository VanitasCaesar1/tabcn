import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'drama',
  name: 'Drama',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-drama-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-drama-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.00 9.60 Q 10.00 7.80 11.80 7.80 L 18.40 7.80 Q 20.20 7.80 20.20 9.60 L 20.20 13.00 Q 20.20 14.80 19.37 16.40 L 18.23 18.60 Q 17.40 20.20 16.36 20.65 L 16.13 20.75 Q 15.10 21.20 14.06 20.75 L 13.84 20.65 Q 12.80 20.20 11.97 18.60 L 10.83 16.40 Q 10.00 14.80 10.00 13.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-drama-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.00 9.60 Q 10.00 7.80 11.80 7.80 L 18.40 7.80 Q 20.20 7.80 20.20 9.60 L 20.20 13.00 Q 20.20 14.80 19.37 16.40 L 18.23 18.60 Q 17.40 20.20 16.36 20.65 L 16.13 20.75 Q 15.10 21.20 14.06 20.75 L 13.84 20.65 Q 12.80 20.20 11.97 18.60 L 10.83 16.40 Q 10.00 14.80 10.00 13.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drama-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.85,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drama-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drama-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 16.11,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drama-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-drama-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 6.00 Q 3.40 4.20 5.20 4.20 L 11.80 4.20 Q 13.60 4.20 13.60 6.00 L 13.60 9.40 Q 13.60 11.20 12.77 12.80 L 11.63 15.00 Q 10.80 16.60 9.77 17.05 L 9.54 17.15 Q 8.50 17.60 7.46 17.15 L 7.24 17.05 Q 6.20 16.60 5.37 15.00 L 4.23 12.80 Q 3.40 11.20 3.40 9.40 Z M 10.55 10.25 Q 10.55 8.45 12.35 8.45 L 18.95 8.45 Q 20.75 8.45 20.75 10.25 L 20.75 13.65 Q 20.75 15.45 19.92 17.05 L 18.78 19.25 Q 17.95 20.85 16.91 21.30 L 16.68 21.40 Q 15.65 21.85 14.62 21.40 L 14.39 21.30 Q 13.35 20.85 12.52 19.25 L 11.38 17.05 Q 10.55 15.45 10.55 13.65 Z',
          fill: 'url(#gicon-drama-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-drama-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-drama-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 6.00 Q 3.40 4.20 5.20 4.20 L 11.80 4.20 Q 13.60 4.20 13.60 6.00 L 13.60 9.40 Q 13.60 11.20 12.77 12.80 L 11.63 15.00 Q 10.80 16.60 9.77 17.05 L 9.54 17.15 Q 8.50 17.60 7.46 17.15 L 7.24 17.05 Q 6.20 16.60 5.37 15.00 L 4.23 12.80 Q 3.40 11.20 3.40 9.40 Z M 10.55 10.25 Q 10.55 8.45 12.35 8.45 L 18.95 8.45 Q 20.75 8.45 20.75 10.25 L 20.75 13.65 Q 20.75 15.45 19.92 17.05 L 18.78 19.25 Q 17.95 20.85 16.91 21.30 L 16.68 21.40 Q 15.65 21.85 14.62 21.40 L 14.39 21.30 Q 13.35 20.85 12.52 19.25 L 11.38 17.05 Q 10.55 15.45 10.55 13.65 Z',
              fill: 'url(#gicon-drama-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.00 9.60 Q 10.00 7.80 11.80 7.80 L 18.40 7.80 Q 20.20 7.80 20.20 9.60 L 20.20 13.00 Q 20.20 14.80 19.37 16.40 L 18.23 18.60 Q 17.40 20.20 16.36 20.65 L 16.13 20.75 Q 15.10 21.20 14.06 20.75 L 13.84 20.65 Q 12.80 20.20 11.97 18.60 L 10.83 16.40 Q 10.00 14.80 10.00 13.00 Z',
      fill: 'url(#gicon-drama-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.00 9.60 Q 10.00 7.80 11.80 7.80 L 18.40 7.80 Q 20.20 7.80 20.20 9.60 L 20.20 13.00 Q 20.20 14.80 19.37 16.40 L 18.23 18.60 Q 17.40 20.20 16.36 20.65 L 16.13 20.75 Q 15.10 21.20 14.06 20.75 L 13.84 20.65 Q 12.80 20.20 11.97 18.60 L 10.83 16.40 Q 10.00 14.80 10.00 13.00 Z M 10.75 13.34 Q 10.75 14.62 11.34 15.75 L 12.76 18.49 Q 13.34 19.62 14.13 19.96 L 14.31 20.04 Q 15.10 20.38 15.89 20.04 L 16.07 19.96 Q 16.86 19.62 17.44 18.49 L 18.86 15.75 Q 19.45 14.62 19.45 13.34 L 19.45 9.83 Q 19.45 8.55 18.18 8.55 L 12.03 8.55 Q 10.75 8.55 10.75 9.83 Z',
      fill: 'url(#gicon-drama-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 12.20 A 1.00 1.00 0 1 1 14.00 12.20 A 1.00 1.00 0 1 1 12.00 12.20 Z M 16.20 12.20 A 1.00 1.00 0 1 1 18.20 12.20 A 1.00 1.00 0 1 1 16.20 12.20 Z M 17.94 15.23 A 3.02 3.02 0 0 1 12.26 15.23 A 0.72 0.72 0 0 1 13.62 14.74 A 1.58 1.58 0 0 0 16.58 14.74 A 0.72 0.72 0 0 1 17.94 15.23 Z',
      fill: 'url(#gicon-drama-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
