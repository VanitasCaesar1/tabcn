import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'corner-down-right',
  name: 'Corner down right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-corner-down-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-corner-down-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 5.20 Q 7.70 5.20 7.70 6.70 L 7.70 11.50 Q 7.70 12.70 8.90 12.70 L 13.30 12.70 Q 13.80 12.70 13.80 12.20 L 13.80 10.10 Q 13.80 9.20 14.49 9.78 L 19.23 13.76 Q 20.00 14.40 19.23 15.04 L 14.49 19.02 Q 13.80 19.60 13.80 18.70 L 13.80 16.60 Q 13.80 16.10 13.30 16.10 L 7.80 16.10 Q 6.00 16.10 5.24 15.34 L 5.07 15.17 Q 4.30 14.40 4.30 12.60 L 4.30 6.70 Q 4.30 5.20 5.80 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-corner-down-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 5.20 Q 7.70 5.20 7.70 6.70 L 7.70 11.50 Q 7.70 12.70 8.90 12.70 L 13.30 12.70 Q 13.80 12.70 13.80 12.20 L 13.80 10.10 Q 13.80 9.20 14.49 9.78 L 19.23 13.76 Q 20.00 14.40 19.23 15.04 L 14.49 19.02 Q 13.80 19.60 13.80 18.70 L 13.80 16.60 Q 13.80 16.10 13.30 16.10 L 7.80 16.10 Q 6.00 16.10 5.24 15.34 L 5.07 15.17 Q 4.30 14.40 4.30 12.60 L 4.30 6.70 Q 4.30 5.20 5.80 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-down-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-down-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-down-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 14.13,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-corner-down-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.00 3.80 Q 6.50 3.80 6.50 5.30 L 6.50 10.10 Q 6.50 11.30 7.70 11.30 L 12.10 11.30 Q 12.60 11.30 12.60 10.80 L 12.60 8.70 Q 12.60 7.80 13.29 8.38 L 18.03 12.36 Q 18.80 13.00 18.03 13.64 L 13.29 17.62 Q 12.60 18.20 12.60 17.30 L 12.60 15.20 Q 12.60 14.70 12.10 14.70 L 6.60 14.70 Q 4.80 14.70 4.04 13.94 L 3.87 13.77 Q 3.10 13.00 3.10 11.20 L 3.10 5.30 Q 3.10 3.80 4.60 3.80 Z',
          fill: 'url(#gicon-corner-down-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-corner-down-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-corner-down-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.00 3.80 Q 6.50 3.80 6.50 5.30 L 6.50 10.10 Q 6.50 11.30 7.70 11.30 L 12.10 11.30 Q 12.60 11.30 12.60 10.80 L 12.60 8.70 Q 12.60 7.80 13.29 8.38 L 18.03 12.36 Q 18.80 13.00 18.03 13.64 L 13.29 17.62 Q 12.60 18.20 12.60 17.30 L 12.60 15.20 Q 12.60 14.70 12.10 14.70 L 6.60 14.70 Q 4.80 14.70 4.04 13.94 L 3.87 13.77 Q 3.10 13.00 3.10 11.20 L 3.10 5.30 Q 3.10 3.80 4.60 3.80 Z',
              fill: 'url(#gicon-corner-down-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 5.20 Q 7.70 5.20 7.70 6.70 L 7.70 11.50 Q 7.70 12.70 8.90 12.70 L 13.30 12.70 Q 13.80 12.70 13.80 12.20 L 13.80 10.10 Q 13.80 9.20 14.49 9.78 L 19.23 13.76 Q 20.00 14.40 19.23 15.04 L 14.49 19.02 Q 13.80 19.60 13.80 18.70 L 13.80 16.60 Q 13.80 16.10 13.30 16.10 L 7.80 16.10 Q 6.00 16.10 5.24 15.34 L 5.07 15.17 Q 4.30 14.40 4.30 12.60 L 4.30 6.70 Q 4.30 5.20 5.80 5.20 Z',
      fill: 'url(#gicon-corner-down-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 5.20 Q 7.70 5.20 7.70 6.70 L 7.70 11.50 Q 7.70 12.70 8.90 12.70 L 13.30 12.70 Q 13.80 12.70 13.80 12.20 L 13.80 10.10 Q 13.80 9.20 14.49 9.78 L 19.23 13.76 Q 20.00 14.40 19.23 15.04 L 14.49 19.02 Q 13.80 19.60 13.80 18.70 L 13.80 16.60 Q 13.80 16.10 13.30 16.10 L 7.80 16.10 Q 6.00 16.10 5.24 15.34 L 5.07 15.17 Q 4.30 14.40 4.30 12.60 L 4.30 6.70 Q 4.30 5.20 5.80 5.20 Z M 5.91 5.95 Q 5.05 5.95 5.05 6.92 L 5.05 12.81 Q 5.05 14.09 5.62 14.66 L 5.74 14.78 Q 6.31 15.35 7.59 15.35 L 14.20 15.35 Q 14.55 15.35 14.55 15.70 L 14.55 17.62 Q 14.55 17.99 14.84 17.75 L 18.47 14.71 Q 18.83 14.40 18.47 14.09 L 14.84 11.05 Q 14.55 10.81 14.55 11.18 L 14.55 13.10 Q 14.55 13.45 14.20 13.45 L 7.62 13.45 Q 6.95 13.45 6.95 12.77 L 6.95 6.92 Q 6.95 5.95 6.09 5.95 Z',
      fill: 'url(#gicon-corner-down-right-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
