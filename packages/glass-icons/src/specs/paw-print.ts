import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'paw-print',
  name: 'Paw print',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-paw-print-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-paw-print-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.26 18.40 Q 6.00 16.60 7.17 14.51 L 7.63 13.69 Q 8.80 11.60 11.20 11.60 L 12.80 11.60 Q 15.20 11.60 16.37 13.69 L 16.83 14.51 Q 18.00 16.60 16.74 18.40 L 16.46 18.80 Q 15.20 20.60 12.80 20.60 L 11.20 20.60 Q 8.80 20.60 7.54 18.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-paw-print-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.26 18.40 Q 6.00 16.60 7.17 14.51 L 7.63 13.69 Q 8.80 11.60 11.20 11.60 L 12.80 11.60 Q 15.20 11.60 16.37 13.69 L 16.83 14.51 Q 18.00 16.60 16.74 18.40 L 16.46 18.80 Q 15.20 20.60 12.80 20.60 L 11.20 20.60 Q 8.80 20.60 7.54 18.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paw-print-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.85,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paw-print-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paw-print-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paw-print-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 17.18,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-paw-print-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.80 10.40 A 2.20 2.20 0 1 1 7.20 10.40 A 2.20 2.20 0 1 1 2.80 10.40 Z M 6.85 6.20 A 2.35 2.35 0 1 1 11.55 6.20 A 2.35 2.35 0 1 1 6.85 6.20 Z M 12.45 6.20 A 2.35 2.35 0 1 1 17.15 6.20 A 2.35 2.35 0 1 1 12.45 6.20 Z M 16.80 10.40 A 2.20 2.20 0 1 1 21.20 10.40 A 2.20 2.20 0 1 1 16.80 10.40 Z',
          fill: 'url(#gicon-paw-print-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-paw-print-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.08 18.91 Q 7.00 17.20 8.07 15.05 L 8.33 14.55 Q 9.40 12.40 11.80 12.40 L 13.40 12.40 Q 15.80 12.40 16.94 14.51 L 17.26 15.09 Q 18.40 17.20 17.23 18.91 L 16.97 19.29 Q 15.80 21.00 13.40 21.00 L 11.80 21.00 Q 9.40 21.00 8.32 19.29 Z',
          fill: 'url(#gicon-paw-print-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-paw-print-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-paw-print-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.80 10.40 A 2.20 2.20 0 1 1 7.20 10.40 A 2.20 2.20 0 1 1 2.80 10.40 Z M 6.85 6.20 A 2.35 2.35 0 1 1 11.55 6.20 A 2.35 2.35 0 1 1 6.85 6.20 Z M 12.45 6.20 A 2.35 2.35 0 1 1 17.15 6.20 A 2.35 2.35 0 1 1 12.45 6.20 Z M 16.80 10.40 A 2.20 2.20 0 1 1 21.20 10.40 A 2.20 2.20 0 1 1 16.80 10.40 Z',
              fill: 'url(#gicon-paw-print-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 8.08 18.91 Q 7.00 17.20 8.07 15.05 L 8.33 14.55 Q 9.40 12.40 11.80 12.40 L 13.40 12.40 Q 15.80 12.40 16.94 14.51 L 17.26 15.09 Q 18.40 17.20 17.23 18.91 L 16.97 19.29 Q 15.80 21.00 13.40 21.00 L 11.80 21.00 Q 9.40 21.00 8.32 19.29 Z',
              fill: 'url(#gicon-paw-print-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.26 18.40 Q 6.00 16.60 7.17 14.51 L 7.63 13.69 Q 8.80 11.60 11.20 11.60 L 12.80 11.60 Q 15.20 11.60 16.37 13.69 L 16.83 14.51 Q 18.00 16.60 16.74 18.40 L 16.46 18.80 Q 15.20 20.60 12.80 20.60 L 11.20 20.60 Q 8.80 20.60 7.54 18.80 Z',
      fill: 'url(#gicon-paw-print-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.26 18.40 Q 6.00 16.60 7.17 14.51 L 7.63 13.69 Q 8.80 11.60 11.20 11.60 L 12.80 11.60 Q 15.20 11.60 16.37 13.69 L 16.83 14.51 Q 18.00 16.60 16.74 18.40 L 16.46 18.80 Q 15.20 20.60 12.80 20.60 L 11.20 20.60 Q 8.80 20.60 7.54 18.80 Z M 8.15 18.37 Q 9.19 19.85 11.07 19.85 L 12.93 19.85 Q 14.81 19.85 15.85 18.37 L 16.08 18.04 Q 17.12 16.56 16.20 14.92 L 15.68 13.99 Q 14.76 12.35 12.89 12.35 L 11.11 12.35 Q 9.24 12.35 8.32 13.99 L 7.80 14.92 Q 6.88 16.56 7.92 18.04 Z',
      fill: 'url(#gicon-paw-print-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
