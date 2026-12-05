import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'corner-down-left',
  name: 'Corner down left',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-corner-down-left-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-corner-down-left-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 18.20 5.20 Q 19.70 5.20 19.70 6.70 L 19.70 12.60 Q 19.70 14.40 18.93 15.17 L 18.77 15.34 Q 18.00 16.10 16.20 16.10 L 10.70 16.10 Q 10.20 16.10 10.20 16.60 L 10.20 18.70 Q 10.20 19.60 9.51 19.02 L 4.77 15.04 Q 4.00 14.40 4.77 13.76 L 9.51 9.78 Q 10.20 9.20 10.20 10.10 L 10.20 12.20 Q 10.20 12.70 10.70 12.70 L 15.10 12.70 Q 16.30 12.70 16.30 11.50 L 16.30 6.70 Q 16.30 5.20 17.80 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-corner-down-left-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 18.20 5.20 Q 19.70 5.20 19.70 6.70 L 19.70 12.60 Q 19.70 14.40 18.93 15.17 L 18.77 15.34 Q 18.00 16.10 16.20 16.10 L 10.70 16.10 Q 10.20 16.10 10.20 16.60 L 10.20 18.70 Q 10.20 19.60 9.51 19.02 L 4.77 15.04 Q 4.00 14.40 4.77 13.76 L 9.51 9.78 Q 10.20 9.20 10.20 10.10 L 10.20 12.20 Q 10.20 12.70 10.70 12.70 L 15.10 12.70 Q 16.30 12.70 16.30 11.50 L 16.30 6.70 Q 16.30 5.20 17.80 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-down-left-glass-b0',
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
      id: 'gicon-corner-down-left-glass-g0',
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
      id: 'gicon-corner-down-left-glass-r0',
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
      mask: 'url(#gicon-corner-down-left-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.40 3.80 Q 20.90 3.80 20.90 5.30 L 20.90 11.20 Q 20.90 13.00 20.13 13.77 L 19.96 13.94 Q 19.20 14.70 17.40 14.70 L 11.90 14.70 Q 11.40 14.70 11.40 15.20 L 11.40 17.30 Q 11.40 18.20 10.71 17.62 L 5.97 13.64 Q 5.20 13.00 5.97 12.36 L 10.71 8.38 Q 11.40 7.80 11.40 8.70 L 11.40 10.80 Q 11.40 11.30 11.90 11.30 L 16.30 11.30 Q 17.50 11.30 17.50 10.10 L 17.50 5.30 Q 17.50 3.80 19.00 3.80 Z',
          fill: 'url(#gicon-corner-down-left-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-corner-down-left-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-corner-down-left-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.40 3.80 Q 20.90 3.80 20.90 5.30 L 20.90 11.20 Q 20.90 13.00 20.13 13.77 L 19.96 13.94 Q 19.20 14.70 17.40 14.70 L 11.90 14.70 Q 11.40 14.70 11.40 15.20 L 11.40 17.30 Q 11.40 18.20 10.71 17.62 L 5.97 13.64 Q 5.20 13.00 5.97 12.36 L 10.71 8.38 Q 11.40 7.80 11.40 8.70 L 11.40 10.80 Q 11.40 11.30 11.90 11.30 L 16.30 11.30 Q 17.50 11.30 17.50 10.10 L 17.50 5.30 Q 17.50 3.80 19.00 3.80 Z',
              fill: 'url(#gicon-corner-down-left-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 18.20 5.20 Q 19.70 5.20 19.70 6.70 L 19.70 12.60 Q 19.70 14.40 18.93 15.17 L 18.77 15.34 Q 18.00 16.10 16.20 16.10 L 10.70 16.10 Q 10.20 16.10 10.20 16.60 L 10.20 18.70 Q 10.20 19.60 9.51 19.02 L 4.77 15.04 Q 4.00 14.40 4.77 13.76 L 9.51 9.78 Q 10.20 9.20 10.20 10.10 L 10.20 12.20 Q 10.20 12.70 10.70 12.70 L 15.10 12.70 Q 16.30 12.70 16.30 11.50 L 16.30 6.70 Q 16.30 5.20 17.80 5.20 Z',
      fill: 'url(#gicon-corner-down-left-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.20 5.20 Q 19.70 5.20 19.70 6.70 L 19.70 12.60 Q 19.70 14.40 18.93 15.17 L 18.77 15.34 Q 18.00 16.10 16.20 16.10 L 10.70 16.10 Q 10.20 16.10 10.20 16.60 L 10.20 18.70 Q 10.20 19.60 9.51 19.02 L 4.77 15.04 Q 4.00 14.40 4.77 13.76 L 9.51 9.78 Q 10.20 9.20 10.20 10.10 L 10.20 12.20 Q 10.20 12.70 10.70 12.70 L 15.10 12.70 Q 16.30 12.70 16.30 11.50 L 16.30 6.70 Q 16.30 5.20 17.80 5.20 Z M 17.91 5.95 Q 17.05 5.95 17.05 6.93 L 17.05 12.77 Q 17.05 13.45 16.38 13.45 L 9.80 13.45 Q 9.45 13.45 9.45 13.10 L 9.45 11.18 Q 9.45 10.81 9.16 11.05 L 5.53 14.09 Q 5.17 14.40 5.53 14.71 L 9.16 17.75 Q 9.45 17.99 9.45 17.62 L 9.45 15.70 Q 9.45 15.35 9.80 15.35 L 16.41 15.35 Q 17.69 15.35 18.26 14.78 L 18.38 14.66 Q 18.95 14.09 18.95 12.81 L 18.95 6.92 Q 18.95 5.95 18.09 5.95 Z',
      fill: 'url(#gicon-corner-down-left-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
