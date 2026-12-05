import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'rotate-3d',
  name: 'Rotate 3d',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-rotate-3d-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-3d-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.07 16.56 A 9.85 9.85 0 0 0 18.59 19.72 L 19.53 20.76 L 19.97 15.62 L 15.98 16.82 L 16.92 17.86 A 7.35 7.35 0 0 1 5.34 15.51 A 1.25 1.25 0 0 0 3.07 16.56 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-3d-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.07 16.56 A 9.85 9.85 0 0 0 18.59 19.72 L 19.53 20.76 L 19.97 15.62 L 15.98 16.82 L 16.92 17.86 A 7.35 7.35 0 0 1 5.34 15.51 A 1.25 1.25 0 0 0 3.07 16.56 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-3d-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-3d-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 13,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-3d-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.63,
      x2: 0,
      y2: 23.65,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-3d-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.63,
      x2: 0,
      y2: 20.22,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-3d-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.07 16.56 A 9.85 9.85 0 0 0 18.59 19.72 L 19.53 20.76 L 19.97 15.62 L 15.98 16.82 L 16.92 17.86 A 7.35 7.35 0 0 1 5.34 15.51 A 1.25 1.25 0 0 0 3.07 16.56 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-3d-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.75 2.60 L 10.75 21.40 A 1.25 1.25 0 0 0 13.25 21.40 L 13.25 2.60 A 1.25 1.25 0 0 0 10.75 2.60 Z',
          fill: 'url(#gicon-rotate-3d-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-3d-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.97 14.07 L 2.31 12.76 L 2.47 11.10 L 3.48 9.71 L 5.03 8.65 L 7.00 7.87 L 9.28 7.35 L 11.76 7.11 L 14.28 7.16 L 16.71 7.49 L 18.90 8.10 L 20.73 8.97 L 22.12 10.13 L 22.89 11.64 L 22.75 13.00 A 1.10 1.10 0 0 1 20.57 12.78 L 20.64 12.06 L 20.37 11.53 L 19.54 10.84 L 18.13 10.17 L 16.27 9.65 L 14.11 9.36 L 11.84 9.32 L 9.63 9.53 L 7.65 9.98 L 6.07 10.61 L 5.04 11.31 L 4.60 11.91 L 4.56 12.34 L 4.93 13.07 A 1.10 1.10 0 0 1 2.97 14.07 Z',
          fill: 'url(#gicon-rotate-3d-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-3d-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-rotate-3d-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.75 2.60 L 10.75 21.40 A 1.25 1.25 0 0 0 13.25 21.40 L 13.25 2.60 A 1.25 1.25 0 0 0 10.75 2.60 Z',
              fill: 'url(#gicon-rotate-3d-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 2.97 14.07 L 2.31 12.76 L 2.47 11.10 L 3.48 9.71 L 5.03 8.65 L 7.00 7.87 L 9.28 7.35 L 11.76 7.11 L 14.28 7.16 L 16.71 7.49 L 18.90 8.10 L 20.73 8.97 L 22.12 10.13 L 22.89 11.64 L 22.75 13.00 A 1.10 1.10 0 0 1 20.57 12.78 L 20.64 12.06 L 20.37 11.53 L 19.54 10.84 L 18.13 10.17 L 16.27 9.65 L 14.11 9.36 L 11.84 9.32 L 9.63 9.53 L 7.65 9.98 L 6.07 10.61 L 5.04 11.31 L 4.60 11.91 L 4.56 12.34 L 4.93 13.07 A 1.10 1.10 0 0 1 2.97 14.07 Z',
              fill: 'url(#gicon-rotate-3d-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.07 16.56 A 9.85 9.85 0 0 0 18.59 19.72 L 19.53 20.76 L 19.97 15.62 L 15.98 16.82 L 16.92 17.86 A 7.35 7.35 0 0 1 5.34 15.51 A 1.25 1.25 0 0 0 3.07 16.56 Z',
      fill: 'url(#gicon-rotate-3d-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-3d-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 3.07 16.56 A 9.85 9.85 0 0 0 18.59 19.72 L 19.53 20.76 L 19.97 15.62 L 15.98 16.82 L 16.92 17.86 A 7.35 7.35 0 0 1 5.34 15.51 A 1.25 1.25 0 0 0 3.07 16.56 Z',
          fill: 'none',
          stroke: 'url(#gicon-rotate-3d-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
