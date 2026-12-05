import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'reply-all',
  name: 'Reply all',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-reply-all-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-reply-all-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.67 9.80 Q 5.00 9.20 5.67 8.60 L 10.24 4.50 Q 10.80 4.00 10.80 4.75 L 10.80 6.60 Q 10.80 7.00 11.20 7.00 L 13.80 7.00 Q 14.60 7.00 15.34 7.30 L 18.11 8.41 Q 19.60 9.00 20.16 10.50 L 20.77 12.11 Q 21.40 13.80 21.40 15.60 L 21.40 17.90 Q 21.40 19.20 20.10 19.20 L 19.70 19.20 Q 18.40 19.20 18.40 17.90 L 18.40 15.60 Q 18.40 14.40 17.89 13.31 L 17.38 12.22 Q 17.00 11.40 16.12 11.21 L 14.79 10.93 Q 14.20 10.80 13.60 10.80 L 11.20 10.80 Q 10.80 10.80 10.80 11.20 L 10.80 13.65 Q 10.80 14.40 10.24 13.90 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-reply-all-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.67 9.80 Q 5.00 9.20 5.67 8.60 L 10.24 4.50 Q 10.80 4.00 10.80 4.75 L 10.80 6.60 Q 10.80 7.00 11.20 7.00 L 13.80 7.00 Q 14.60 7.00 15.34 7.30 L 18.11 8.41 Q 19.60 9.00 20.16 10.50 L 20.77 12.11 Q 21.40 13.80 21.40 15.60 L 21.40 17.90 Q 21.40 19.20 20.10 19.20 L 19.70 19.20 Q 18.40 19.20 18.40 17.90 L 18.40 15.60 Q 18.40 14.40 17.89 13.31 L 17.38 12.22 Q 17.00 11.40 16.12 11.21 L 14.79 10.93 Q 14.20 10.80 13.60 10.80 L 11.20 10.80 Q 10.80 10.80 10.80 11.20 L 10.80 13.65 Q 10.80 14.40 10.24 13.90 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-reply-all-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-reply-all-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.9,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-reply-all-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-reply-all-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.42,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-reply-all-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.51 5.98 L 3.96 9.20 L 7.51 12.42 A 1.05 1.05 0 0 1 6.09 13.98 L 0.84 9.20 L 6.09 4.42 A 1.05 1.05 0 0 1 7.51 5.98 Z',
          fill: 'url(#gicon-reply-all-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-reply-all-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.47 10.70 Q 5.80 10.10 6.47 9.50 L 11.04 5.40 Q 11.60 4.90 11.60 5.65 L 11.60 7.50 Q 11.60 7.90 12.00 7.90 L 14.60 7.90 Q 15.40 7.90 16.14 8.20 L 18.91 9.31 Q 20.40 9.90 20.96 11.40 L 21.57 13.01 Q 22.20 14.70 22.20 16.50 L 22.20 18.80 Q 22.20 20.10 20.90 20.10 L 20.50 20.10 Q 19.20 20.10 19.20 18.80 L 19.20 16.50 Q 19.20 15.30 18.69 14.21 L 18.18 13.12 Q 17.80 12.30 16.92 12.11 L 15.59 11.83 Q 15.00 11.70 14.40 11.70 L 12.00 11.70 Q 11.60 11.70 11.60 12.10 L 11.60 14.55 Q 11.60 15.30 11.04 14.80 Z',
          fill: 'url(#gicon-reply-all-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-reply-all-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-reply-all-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.51 5.98 L 3.96 9.20 L 7.51 12.42 A 1.05 1.05 0 0 1 6.09 13.98 L 0.84 9.20 L 6.09 4.42 A 1.05 1.05 0 0 1 7.51 5.98 Z',
              fill: 'url(#gicon-reply-all-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 6.47 10.70 Q 5.80 10.10 6.47 9.50 L 11.04 5.40 Q 11.60 4.90 11.60 5.65 L 11.60 7.50 Q 11.60 7.90 12.00 7.90 L 14.60 7.90 Q 15.40 7.90 16.14 8.20 L 18.91 9.31 Q 20.40 9.90 20.96 11.40 L 21.57 13.01 Q 22.20 14.70 22.20 16.50 L 22.20 18.80 Q 22.20 20.10 20.90 20.10 L 20.50 20.10 Q 19.20 20.10 19.20 18.80 L 19.20 16.50 Q 19.20 15.30 18.69 14.21 L 18.18 13.12 Q 17.80 12.30 16.92 12.11 L 15.59 11.83 Q 15.00 11.70 14.40 11.70 L 12.00 11.70 Q 11.60 11.70 11.60 12.10 L 11.60 14.55 Q 11.60 15.30 11.04 14.80 Z',
              fill: 'url(#gicon-reply-all-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.67 9.80 Q 5.00 9.20 5.67 8.60 L 10.24 4.50 Q 10.80 4.00 10.80 4.75 L 10.80 6.60 Q 10.80 7.00 11.20 7.00 L 13.80 7.00 Q 14.60 7.00 15.34 7.30 L 18.11 8.41 Q 19.60 9.00 20.16 10.50 L 20.77 12.11 Q 21.40 13.80 21.40 15.60 L 21.40 17.90 Q 21.40 19.20 20.10 19.20 L 19.70 19.20 Q 18.40 19.20 18.40 17.90 L 18.40 15.60 Q 18.40 14.40 17.89 13.31 L 17.38 12.22 Q 17.00 11.40 16.12 11.21 L 14.79 10.93 Q 14.20 10.80 13.60 10.80 L 11.20 10.80 Q 10.80 10.80 10.80 11.20 L 10.80 13.65 Q 10.80 14.40 10.24 13.90 Z',
      fill: 'url(#gicon-reply-all-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.67 9.80 Q 5.00 9.20 5.67 8.60 L 10.24 4.50 Q 10.80 4.00 10.80 4.75 L 10.80 6.60 Q 10.80 7.00 11.20 7.00 L 13.80 7.00 Q 14.60 7.00 15.34 7.30 L 18.11 8.41 Q 19.60 9.00 20.16 10.50 L 20.77 12.11 Q 21.40 13.80 21.40 15.60 L 21.40 17.90 Q 21.40 19.20 20.10 19.20 L 19.70 19.20 Q 18.40 19.20 18.40 17.90 L 18.40 15.60 Q 18.40 14.40 17.89 13.31 L 17.38 12.22 Q 17.00 11.40 16.12 11.21 L 14.79 10.93 Q 14.20 10.80 13.60 10.80 L 11.20 10.80 Q 10.80 10.80 10.80 11.20 L 10.80 13.65 Q 10.80 14.40 10.24 13.90 Z M 9.79 12.49 Q 10.05 12.72 10.05 12.37 L 10.05 10.40 Q 10.05 10.05 10.40 10.05 L 13.93 10.05 Q 14.28 10.05 14.62 10.12 L 17.16 10.67 Q 17.52 10.74 17.68 11.08 L 18.86 13.62 Q 19.15 14.23 19.15 14.91 L 19.15 17.68 Q 19.15 18.45 19.82 18.45 L 19.97 18.45 Q 20.65 18.45 20.65 17.68 L 20.65 15.21 Q 20.65 13.94 20.20 12.74 L 19.39 10.58 Q 19.01 9.57 18.02 9.17 L 14.78 7.88 Q 14.46 7.75 14.11 7.75 L 10.40 7.75 Q 10.05 7.75 10.05 7.40 L 10.05 6.03 Q 10.05 5.68 9.79 5.91 L 6.40 8.95 Q 6.12 9.20 6.40 9.45 Z',
      fill: 'url(#gicon-reply-all-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
