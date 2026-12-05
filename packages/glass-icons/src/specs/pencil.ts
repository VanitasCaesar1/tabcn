import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pencil',
  name: 'Pencil',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pencil-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pencil-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.04 14.64 Q 6.40 14.00 7.04 13.36 L 13.96 6.44 Q 14.60 5.80 15.24 6.44 L 17.56 8.76 Q 18.20 9.40 17.56 10.04 L 10.64 16.96 Q 10.00 17.60 9.36 16.96 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pencil-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.04 14.64 Q 6.40 14.00 7.04 13.36 L 13.96 6.44 Q 14.60 5.80 15.24 6.44 L 17.56 8.76 Q 18.20 9.40 17.56 10.04 L 10.64 16.96 Q 10.00 17.60 9.36 16.96 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pencil-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pencil-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pencil-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 13.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pencil-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.77 20.77 Q 3.00 21.00 3.23 20.23 L 4.40 16.27 Q 4.60 15.60 5.09 16.09 L 7.91 18.91 Q 8.40 19.40 7.73 19.60 Z M 16.57 4.97 Q 16.00 4.40 16.61 3.89 L 17.48 3.17 Q 18.40 2.40 19.25 3.25 L 20.75 4.75 Q 21.60 5.60 20.83 6.52 L 20.11 7.39 Q 19.60 8.00 19.03 7.43 Z M 7.69 15.39 Q 7.05 14.75 7.69 14.11 L 14.61 7.19 Q 15.25 6.55 15.89 7.19 L 18.21 9.51 Q 18.85 10.15 18.21 10.79 L 11.29 17.71 Q 10.65 18.35 10.01 17.71 Z',
          fill: 'url(#gicon-pencil-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pencil-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pencil-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.77 20.77 Q 3.00 21.00 3.23 20.23 L 4.40 16.27 Q 4.60 15.60 5.09 16.09 L 7.91 18.91 Q 8.40 19.40 7.73 19.60 Z M 16.57 4.97 Q 16.00 4.40 16.61 3.89 L 17.48 3.17 Q 18.40 2.40 19.25 3.25 L 20.75 4.75 Q 21.60 5.60 20.83 6.52 L 20.11 7.39 Q 19.60 8.00 19.03 7.43 Z M 7.69 15.39 Q 7.05 14.75 7.69 14.11 L 14.61 7.19 Q 15.25 6.55 15.89 7.19 L 18.21 9.51 Q 18.85 10.15 18.21 10.79 L 11.29 17.71 Q 10.65 18.35 10.01 17.71 Z',
              fill: 'url(#gicon-pencil-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.04 14.64 Q 6.40 14.00 7.04 13.36 L 13.96 6.44 Q 14.60 5.80 15.24 6.44 L 17.56 8.76 Q 18.20 9.40 17.56 10.04 L 10.64 16.96 Q 10.00 17.60 9.36 16.96 Z',
      fill: 'url(#gicon-pencil-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.04 14.64 Q 6.40 14.00 7.04 13.36 L 13.96 6.44 Q 14.60 5.80 15.24 6.44 L 17.56 8.76 Q 18.20 9.40 17.56 10.04 L 10.64 16.96 Q 10.00 17.60 9.36 16.96 Z M 9.73 16.27 Q 10.00 16.54 10.27 16.27 L 16.87 9.67 Q 17.14 9.40 16.87 9.13 L 14.87 7.13 Q 14.60 6.86 14.33 7.13 L 7.73 13.73 Q 7.46 14.00 7.73 14.27 Z',
      fill: 'url(#gicon-pencil-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
