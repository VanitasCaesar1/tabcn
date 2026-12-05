import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'corner-up-right',
  name: 'Corner up right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-corner-up-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-corner-up-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 18.80 Q 4.30 18.80 4.30 17.30 L 4.30 11.40 Q 4.30 9.60 5.07 8.83 L 5.24 8.67 Q 6.00 7.90 7.80 7.90 L 13.30 7.90 Q 13.80 7.90 13.80 7.40 L 13.80 5.30 Q 13.80 4.40 14.49 4.98 L 19.23 8.96 Q 20.00 9.60 19.23 10.24 L 14.49 14.22 Q 13.80 14.80 13.80 13.90 L 13.80 11.80 Q 13.80 11.30 13.30 11.30 L 8.90 11.30 Q 7.70 11.30 7.70 12.50 L 7.70 17.30 Q 7.70 18.80 6.20 18.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-corner-up-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 18.80 Q 4.30 18.80 4.30 17.30 L 4.30 11.40 Q 4.30 9.60 5.07 8.83 L 5.24 8.67 Q 6.00 7.90 7.80 7.90 L 13.30 7.90 Q 13.80 7.90 13.80 7.40 L 13.80 5.30 Q 13.80 4.40 14.49 4.98 L 19.23 8.96 Q 20.00 9.60 19.23 10.24 L 14.49 14.22 Q 13.80 14.80 13.80 13.90 L 13.80 11.80 Q 13.80 11.30 13.30 11.30 L 8.90 11.30 Q 7.70 11.30 7.70 12.50 L 7.70 17.30 Q 7.70 18.80 6.20 18.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-up-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-up-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-up-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.33,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-corner-up-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.60 20.20 Q 3.10 20.20 3.10 18.70 L 3.10 12.80 Q 3.10 11.00 3.87 10.23 L 4.04 10.07 Q 4.80 9.30 6.60 9.30 L 12.10 9.30 Q 12.60 9.30 12.60 8.80 L 12.60 6.70 Q 12.60 5.80 13.29 6.38 L 18.03 10.36 Q 18.80 11.00 18.03 11.64 L 13.29 15.62 Q 12.60 16.20 12.60 15.30 L 12.60 13.20 Q 12.60 12.70 12.10 12.70 L 7.70 12.70 Q 6.50 12.70 6.50 13.90 L 6.50 18.70 Q 6.50 20.20 5.00 20.20 Z',
          fill: 'url(#gicon-corner-up-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-corner-up-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-corner-up-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.60 20.20 Q 3.10 20.20 3.10 18.70 L 3.10 12.80 Q 3.10 11.00 3.87 10.23 L 4.04 10.07 Q 4.80 9.30 6.60 9.30 L 12.10 9.30 Q 12.60 9.30 12.60 8.80 L 12.60 6.70 Q 12.60 5.80 13.29 6.38 L 18.03 10.36 Q 18.80 11.00 18.03 11.64 L 13.29 15.62 Q 12.60 16.20 12.60 15.30 L 12.60 13.20 Q 12.60 12.70 12.10 12.70 L 7.70 12.70 Q 6.50 12.70 6.50 13.90 L 6.50 18.70 Q 6.50 20.20 5.00 20.20 Z',
              fill: 'url(#gicon-corner-up-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 18.80 Q 4.30 18.80 4.30 17.30 L 4.30 11.40 Q 4.30 9.60 5.07 8.83 L 5.24 8.67 Q 6.00 7.90 7.80 7.90 L 13.30 7.90 Q 13.80 7.90 13.80 7.40 L 13.80 5.30 Q 13.80 4.40 14.49 4.98 L 19.23 8.96 Q 20.00 9.60 19.23 10.24 L 14.49 14.22 Q 13.80 14.80 13.80 13.90 L 13.80 11.80 Q 13.80 11.30 13.30 11.30 L 8.90 11.30 Q 7.70 11.30 7.70 12.50 L 7.70 17.30 Q 7.70 18.80 6.20 18.80 Z',
      fill: 'url(#gicon-corner-up-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 18.80 Q 4.30 18.80 4.30 17.30 L 4.30 11.40 Q 4.30 9.60 5.07 8.83 L 5.24 8.67 Q 6.00 7.90 7.80 7.90 L 13.30 7.90 Q 13.80 7.90 13.80 7.40 L 13.80 5.30 Q 13.80 4.40 14.49 4.98 L 19.23 8.96 Q 20.00 9.60 19.23 10.24 L 14.49 14.22 Q 13.80 14.80 13.80 13.90 L 13.80 11.80 Q 13.80 11.30 13.30 11.30 L 8.90 11.30 Q 7.70 11.30 7.70 12.50 L 7.70 17.30 Q 7.70 18.80 6.20 18.80 Z M 6.09 18.05 Q 6.95 18.05 6.95 17.07 L 6.95 11.23 Q 6.95 10.55 7.62 10.55 L 14.20 10.55 Q 14.55 10.55 14.55 10.90 L 14.55 12.82 Q 14.55 13.19 14.84 12.95 L 18.47 9.91 Q 18.83 9.60 18.47 9.29 L 14.84 6.25 Q 14.55 6.01 14.55 6.38 L 14.55 8.30 Q 14.55 8.65 14.20 8.65 L 7.59 8.65 Q 6.31 8.65 5.74 9.22 L 5.62 9.34 Q 5.05 9.91 5.05 11.19 L 5.05 17.07 Q 5.05 18.05 5.91 18.05 Z',
      fill: 'url(#gicon-corner-up-right-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
