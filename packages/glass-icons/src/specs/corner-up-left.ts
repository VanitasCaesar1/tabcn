import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'corner-up-left',
  name: 'Corner up left',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-corner-up-left-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-corner-up-left-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 17.80 18.80 Q 16.30 18.80 16.30 17.30 L 16.30 12.50 Q 16.30 11.30 15.10 11.30 L 10.70 11.30 Q 10.20 11.30 10.20 11.80 L 10.20 13.90 Q 10.20 14.80 9.51 14.22 L 4.77 10.24 Q 4.00 9.60 4.77 8.96 L 9.51 4.98 Q 10.20 4.40 10.20 5.30 L 10.20 7.40 Q 10.20 7.90 10.70 7.90 L 16.20 7.90 Q 18.00 7.90 18.77 8.67 L 18.93 8.83 Q 19.70 9.60 19.70 11.40 L 19.70 17.30 Q 19.70 18.80 18.20 18.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-corner-up-left-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 17.80 18.80 Q 16.30 18.80 16.30 17.30 L 16.30 12.50 Q 16.30 11.30 15.10 11.30 L 10.70 11.30 Q 10.20 11.30 10.20 11.80 L 10.20 13.90 Q 10.20 14.80 9.51 14.22 L 4.77 10.24 Q 4.00 9.60 4.77 8.96 L 9.51 4.98 Q 10.20 4.40 10.20 5.30 L 10.20 7.40 Q 10.20 7.90 10.70 7.90 L 16.20 7.90 Q 18.00 7.90 18.77 8.67 L 18.93 8.83 Q 19.70 9.60 19.70 11.40 L 19.70 17.30 Q 19.70 18.80 18.20 18.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-up-left-glass-b0',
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
      id: 'gicon-corner-up-left-glass-g0',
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
      id: 'gicon-corner-up-left-glass-r0',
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
      mask: 'url(#gicon-corner-up-left-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.00 20.20 Q 17.50 20.20 17.50 18.70 L 17.50 13.90 Q 17.50 12.70 16.30 12.70 L 11.90 12.70 Q 11.40 12.70 11.40 13.20 L 11.40 15.30 Q 11.40 16.20 10.71 15.62 L 5.97 11.64 Q 5.20 11.00 5.97 10.36 L 10.71 6.38 Q 11.40 5.80 11.40 6.70 L 11.40 8.80 Q 11.40 9.30 11.90 9.30 L 17.40 9.30 Q 19.20 9.30 19.96 10.07 L 20.13 10.23 Q 20.90 11.00 20.90 12.80 L 20.90 18.70 Q 20.90 20.20 19.40 20.20 Z',
          fill: 'url(#gicon-corner-up-left-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-corner-up-left-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-corner-up-left-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.00 20.20 Q 17.50 20.20 17.50 18.70 L 17.50 13.90 Q 17.50 12.70 16.30 12.70 L 11.90 12.70 Q 11.40 12.70 11.40 13.20 L 11.40 15.30 Q 11.40 16.20 10.71 15.62 L 5.97 11.64 Q 5.20 11.00 5.97 10.36 L 10.71 6.38 Q 11.40 5.80 11.40 6.70 L 11.40 8.80 Q 11.40 9.30 11.90 9.30 L 17.40 9.30 Q 19.20 9.30 19.96 10.07 L 20.13 10.23 Q 20.90 11.00 20.90 12.80 L 20.90 18.70 Q 20.90 20.20 19.40 20.20 Z',
              fill: 'url(#gicon-corner-up-left-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 17.80 18.80 Q 16.30 18.80 16.30 17.30 L 16.30 12.50 Q 16.30 11.30 15.10 11.30 L 10.70 11.30 Q 10.20 11.30 10.20 11.80 L 10.20 13.90 Q 10.20 14.80 9.51 14.22 L 4.77 10.24 Q 4.00 9.60 4.77 8.96 L 9.51 4.98 Q 10.20 4.40 10.20 5.30 L 10.20 7.40 Q 10.20 7.90 10.70 7.90 L 16.20 7.90 Q 18.00 7.90 18.77 8.67 L 18.93 8.83 Q 19.70 9.60 19.70 11.40 L 19.70 17.30 Q 19.70 18.80 18.20 18.80 Z',
      fill: 'url(#gicon-corner-up-left-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.80 18.80 Q 16.30 18.80 16.30 17.30 L 16.30 12.50 Q 16.30 11.30 15.10 11.30 L 10.70 11.30 Q 10.20 11.30 10.20 11.80 L 10.20 13.90 Q 10.20 14.80 9.51 14.22 L 4.77 10.24 Q 4.00 9.60 4.77 8.96 L 9.51 4.98 Q 10.20 4.40 10.20 5.30 L 10.20 7.40 Q 10.20 7.90 10.70 7.90 L 16.20 7.90 Q 18.00 7.90 18.77 8.67 L 18.93 8.83 Q 19.70 9.60 19.70 11.40 L 19.70 17.30 Q 19.70 18.80 18.20 18.80 Z M 18.09 18.05 Q 18.95 18.05 18.95 17.07 L 18.95 11.19 Q 18.95 9.91 18.38 9.34 L 18.26 9.22 Q 17.69 8.65 16.41 8.65 L 9.80 8.65 Q 9.45 8.65 9.45 8.30 L 9.45 6.38 Q 9.45 6.01 9.16 6.25 L 5.53 9.29 Q 5.17 9.60 5.53 9.91 L 9.16 12.95 Q 9.45 13.19 9.45 12.82 L 9.45 10.90 Q 9.45 10.55 9.80 10.55 L 16.38 10.55 Q 17.05 10.55 17.05 11.23 L 17.05 17.07 Q 17.05 18.05 17.91 18.05 Z',
      fill: 'url(#gicon-corner-up-left-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
