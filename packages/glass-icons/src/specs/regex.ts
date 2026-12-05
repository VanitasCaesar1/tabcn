import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'regex',
  name: 'Regex',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-regex-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-regex-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 14.49 4.40 Q 14.80 3.40 15.11 4.40 L 15.92 7.01 Q 16.05 7.43 16.49 7.34 L 19.15 6.73 Q 20.17 6.50 19.46 7.27 L 17.61 9.27 Q 17.30 9.60 17.61 9.93 L 19.46 11.93 Q 20.17 12.70 19.15 12.47 L 16.49 11.86 Q 16.05 11.77 15.92 12.19 L 15.11 14.80 Q 14.80 15.80 14.49 14.80 L 13.68 12.19 Q 13.55 11.77 13.11 11.86 L 10.45 12.47 Q 9.43 12.70 10.14 11.93 L 11.99 9.93 Q 12.30 9.60 11.99 9.27 L 10.14 7.27 Q 9.43 6.50 10.45 6.73 L 13.11 7.34 Q 13.55 7.43 13.68 7.01 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-regex-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 14.49 4.40 Q 14.80 3.40 15.11 4.40 L 15.92 7.01 Q 16.05 7.43 16.49 7.34 L 19.15 6.73 Q 20.17 6.50 19.46 7.27 L 17.61 9.27 Q 17.30 9.60 17.61 9.93 L 19.46 11.93 Q 20.17 12.70 19.15 12.47 L 16.49 11.86 Q 16.05 11.77 15.92 12.19 L 15.11 14.80 Q 14.80 15.80 14.49 14.80 L 13.68 12.19 Q 13.55 11.77 13.11 11.86 L 10.45 12.47 Q 9.43 12.70 10.14 11.93 L 11.99 9.93 Q 12.30 9.60 11.99 9.27 L 10.14 7.27 Q 9.43 6.50 10.45 6.73 L 13.11 7.34 Q 13.55 7.43 13.68 7.01 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-regex-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-regex-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 16.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-regex-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-regex-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 11.09,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-regex-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.00 17.60 A 2.60 2.60 0 1 1 8.20 17.60 A 2.60 2.60 0 1 1 3.00 17.60 Z',
          fill: 'url(#gicon-regex-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-regex-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.29 5.25 Q 15.60 4.25 15.91 5.25 L 16.72 7.86 Q 16.85 8.28 17.29 8.19 L 19.95 7.58 Q 20.97 7.35 20.26 8.12 L 18.41 10.12 Q 18.10 10.45 18.41 10.78 L 20.26 12.78 Q 20.97 13.55 19.95 13.32 L 17.29 12.71 Q 16.85 12.62 16.72 13.04 L 15.91 15.65 Q 15.60 16.65 15.29 15.65 L 14.48 13.04 Q 14.35 12.62 13.91 12.71 L 11.25 13.32 Q 10.23 13.55 10.94 12.78 L 12.79 10.78 Q 13.10 10.45 12.79 10.12 L 10.94 8.12 Q 10.23 7.35 11.25 7.58 L 13.91 8.19 Q 14.35 8.28 14.48 7.86 Z',
          fill: 'url(#gicon-regex-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-regex-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-regex-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.00 17.60 A 2.60 2.60 0 1 1 8.20 17.60 A 2.60 2.60 0 1 1 3.00 17.60 Z',
              fill: 'url(#gicon-regex-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 15.29 5.25 Q 15.60 4.25 15.91 5.25 L 16.72 7.86 Q 16.85 8.28 17.29 8.19 L 19.95 7.58 Q 20.97 7.35 20.26 8.12 L 18.41 10.12 Q 18.10 10.45 18.41 10.78 L 20.26 12.78 Q 20.97 13.55 19.95 13.32 L 17.29 12.71 Q 16.85 12.62 16.72 13.04 L 15.91 15.65 Q 15.60 16.65 15.29 15.65 L 14.48 13.04 Q 14.35 12.62 13.91 12.71 L 11.25 13.32 Q 10.23 13.55 10.94 12.78 L 12.79 10.78 Q 13.10 10.45 12.79 10.12 L 10.94 8.12 Q 10.23 7.35 11.25 7.58 L 13.91 8.19 Q 14.35 8.28 14.48 7.86 Z',
              fill: 'url(#gicon-regex-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 14.49 4.40 Q 14.80 3.40 15.11 4.40 L 15.92 7.01 Q 16.05 7.43 16.49 7.34 L 19.15 6.73 Q 20.17 6.50 19.46 7.27 L 17.61 9.27 Q 17.30 9.60 17.61 9.93 L 19.46 11.93 Q 20.17 12.70 19.15 12.47 L 16.49 11.86 Q 16.05 11.77 15.92 12.19 L 15.11 14.80 Q 14.80 15.80 14.49 14.80 L 13.68 12.19 Q 13.55 11.77 13.11 11.86 L 10.45 12.47 Q 9.43 12.70 10.14 11.93 L 11.99 9.93 Q 12.30 9.60 11.99 9.27 L 10.14 7.27 Q 9.43 6.50 10.45 6.73 L 13.11 7.34 Q 13.55 7.43 13.68 7.01 Z',
      fill: 'url(#gicon-regex-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.49 4.40 Q 14.80 3.40 15.11 4.40 L 15.92 7.01 Q 16.05 7.43 16.49 7.34 L 19.15 6.73 Q 20.17 6.50 19.46 7.27 L 17.61 9.27 Q 17.30 9.60 17.61 9.93 L 19.46 11.93 Q 20.17 12.70 19.15 12.47 L 16.49 11.86 Q 16.05 11.77 15.92 12.19 L 15.11 14.80 Q 14.80 15.80 14.49 14.80 L 13.68 12.19 Q 13.55 11.77 13.11 11.86 L 10.45 12.47 Q 9.43 12.70 10.14 11.93 L 11.99 9.93 Q 12.30 9.60 11.99 9.27 L 10.14 7.27 Q 9.43 6.50 10.45 6.73 L 13.11 7.34 Q 13.55 7.43 13.68 7.01 Z M 14.16 7.98 Q 14.06 8.32 13.72 8.24 L 12.02 7.82 Q 11.51 7.70 11.87 8.08 L 13.08 9.35 Q 13.32 9.60 13.08 9.85 L 11.87 11.12 Q 11.51 11.50 12.02 11.38 L 13.72 10.96 Q 14.06 10.88 14.16 11.22 L 14.65 12.90 Q 14.80 13.40 14.95 12.90 L 15.44 11.22 Q 15.54 10.88 15.88 10.96 L 17.58 11.38 Q 18.09 11.50 17.73 11.12 L 16.52 9.85 Q 16.28 9.60 16.52 9.35 L 17.73 8.08 Q 18.09 7.70 17.58 7.82 L 15.88 8.24 Q 15.54 8.32 15.44 7.98 L 14.95 6.30 Q 14.80 5.80 14.65 6.30 Z',
      fill: 'url(#gicon-regex-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
