import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pen-tool',
  name: 'Pen tool',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pen-tool-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pen-tool-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.90 14.74 Q 6.00 13.80 6.89 12.85 L 11.31 8.15 Q 12.20 7.20 13.38 6.65 L 19.62 3.75 Q 20.80 3.20 20.21 4.36 L 16.99 10.64 Q 16.40 11.80 15.44 12.67 L 10.76 16.93 Q 9.80 17.80 8.90 16.86 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pen-tool-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.90 14.74 Q 6.00 13.80 6.89 12.85 L 11.31 8.15 Q 12.20 7.20 13.38 6.65 L 19.62 3.75 Q 20.80 3.20 20.21 4.36 L 16.99 10.64 Q 16.40 11.80 15.44 12.67 L 10.76 16.93 Q 9.80 17.80 8.90 16.86 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-tool-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.6,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-tool-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-tool-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-tool-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 12.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-tool-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 13.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pen-tool-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.05 16.95 Q 2.20 17.80 3.05 18.65 L 5.35 20.95 Q 6.20 21.80 7.05 20.95 L 8.55 19.45 Q 9.40 18.60 8.55 17.75 L 6.25 15.45 Q 5.40 14.60 4.55 15.45 Z',
          fill: 'url(#gicon-pen-tool-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pen-tool-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.70 15.54 Q 6.80 14.60 7.69 13.65 L 12.11 8.95 Q 13.00 8.00 14.17 7.44 L 20.23 4.56 Q 21.40 4.00 20.83 5.17 L 17.77 11.43 Q 17.20 12.60 16.24 13.47 L 11.56 17.73 Q 10.60 18.60 9.70 17.66 Z',
          fill: 'url(#gicon-pen-tool-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pen-tool-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pen-tool-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.05 16.95 Q 2.20 17.80 3.05 18.65 L 5.35 20.95 Q 6.20 21.80 7.05 20.95 L 8.55 19.45 Q 9.40 18.60 8.55 17.75 L 6.25 15.45 Q 5.40 14.60 4.55 15.45 Z',
              fill: 'url(#gicon-pen-tool-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.70 15.54 Q 6.80 14.60 7.69 13.65 L 12.11 8.95 Q 13.00 8.00 14.17 7.44 L 20.23 4.56 Q 21.40 4.00 20.83 5.17 L 17.77 11.43 Q 17.20 12.60 16.24 13.47 L 11.56 17.73 Q 10.60 18.60 9.70 17.66 Z',
              fill: 'url(#gicon-pen-tool-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.90 14.74 Q 6.00 13.80 6.89 12.85 L 11.31 8.15 Q 12.20 7.20 13.38 6.65 L 19.62 3.75 Q 20.80 3.20 20.21 4.36 L 16.99 10.64 Q 16.40 11.80 15.44 12.67 L 10.76 16.93 Q 9.80 17.80 8.90 16.86 Z',
      fill: 'url(#gicon-pen-tool-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.90 14.74 Q 6.00 13.80 6.89 12.85 L 11.31 8.15 Q 12.20 7.20 13.38 6.65 L 19.62 3.75 Q 20.80 3.20 20.21 4.36 L 16.99 10.64 Q 16.40 11.80 15.44 12.67 L 10.76 16.93 Q 9.80 17.80 8.90 16.86 Z M 9.30 16.19 Q 9.84 16.75 10.41 16.23 L 15.22 11.86 Q 15.79 11.34 16.15 10.65 L 18.79 5.49 Q 19.14 4.80 18.44 5.13 L 13.35 7.49 Q 12.65 7.82 12.12 8.38 L 7.56 13.23 Q 7.03 13.80 7.57 14.36 Z',
      fill: 'url(#gicon-pen-tool-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 20.14 2.94 L 13.14 9.94 A 0.65 0.65 0 0 0 14.06 10.86 L 21.06 3.86 A 0.65 0.65 0 0 0 20.14 2.94 Z M 10.75 11.80 A 1.45 1.45 0 1 1 13.65 11.80 A 1.45 1.45 0 1 1 10.75 11.80 Z',
      fill: 'url(#gicon-pen-tool-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
