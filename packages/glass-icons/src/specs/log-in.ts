import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'log-in',
  name: 'Log in',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-log-in-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-log-in-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 12.75 Q 2.40 14.05 3.70 14.05 L 10.00 14.05 Q 10.80 14.05 10.80 14.85 L 10.80 15.60 Q 10.80 16.70 11.63 15.98 L 15.29 12.79 Q 16.20 12.00 15.29 11.21 L 11.63 8.02 Q 10.80 7.30 10.80 8.40 L 10.80 9.15 Q 10.80 9.95 10.00 9.95 L 3.70 9.95 Q 2.40 9.95 2.40 11.25 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-log-in-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 12.75 Q 2.40 14.05 3.70 14.05 L 10.00 14.05 Q 10.80 14.05 10.80 14.85 L 10.80 15.60 Q 10.80 16.70 11.63 15.98 L 15.29 12.79 Q 16.20 12.00 15.29 11.21 L 11.63 8.02 Q 10.80 7.30 10.80 8.40 L 10.80 9.15 Q 10.80 9.95 10.00 9.95 L 3.70 9.95 Q 2.40 9.95 2.40 11.25 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-log-in-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-log-in-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.3,
      x2: 0,
      y2: 16.7,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-log-in-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.3,
      x2: 0,
      y2: 13.13,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-log-in-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.20 4.19 Q 11.20 2.70 12.80 2.70 L 18.20 2.70 Q 21.50 2.70 21.50 6.00 L 21.50 18.00 Q 21.50 21.30 18.20 21.30 L 12.80 21.30 Q 11.20 21.30 11.20 19.82 L 11.20 19.40 Q 11.20 18.00 12.60 18.00 L 16.20 18.00 Q 18.00 18.00 18.00 16.20 L 18.00 7.80 Q 18.00 6.00 16.20 6.00 L 12.60 6.00 Q 11.20 6.00 11.20 4.60 Z',
          fill: 'url(#gicon-log-in-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-log-in-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-log-in-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.20 4.19 Q 11.20 2.70 12.80 2.70 L 18.20 2.70 Q 21.50 2.70 21.50 6.00 L 21.50 18.00 Q 21.50 21.30 18.20 21.30 L 12.80 21.30 Q 11.20 21.30 11.20 19.82 L 11.20 19.40 Q 11.20 18.00 12.60 18.00 L 16.20 18.00 Q 18.00 18.00 18.00 16.20 L 18.00 7.80 Q 18.00 6.00 16.20 6.00 L 12.60 6.00 Q 11.20 6.00 11.20 4.60 Z',
              fill: 'url(#gicon-log-in-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 12.75 Q 2.40 14.05 3.70 14.05 L 10.00 14.05 Q 10.80 14.05 10.80 14.85 L 10.80 15.60 Q 10.80 16.70 11.63 15.98 L 15.29 12.79 Q 16.20 12.00 15.29 11.21 L 11.63 8.02 Q 10.80 7.30 10.80 8.40 L 10.80 9.15 Q 10.80 9.95 10.00 9.95 L 3.70 9.95 Q 2.40 9.95 2.40 11.25 Z',
      fill: 'url(#gicon-log-in-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.40 12.75 Q 2.40 14.05 3.70 14.05 L 10.00 14.05 Q 10.80 14.05 10.80 14.85 L 10.80 15.60 Q 10.80 16.70 11.63 15.98 L 15.29 12.79 Q 16.20 12.00 15.29 11.21 L 11.63 8.02 Q 10.80 7.30 10.80 8.40 L 10.80 9.15 Q 10.80 9.95 10.00 9.95 L 3.70 9.95 Q 2.40 9.95 2.40 11.25 Z M 3.15 11.47 Q 3.15 10.70 3.93 10.70 L 11.20 10.70 Q 11.55 10.70 11.55 10.35 L 11.55 9.52 Q 11.55 8.95 11.98 9.32 L 14.55 11.56 Q 15.06 12.00 14.55 12.44 L 11.98 14.68 Q 11.55 15.05 11.55 14.48 L 11.55 13.65 Q 11.55 13.30 11.20 13.30 L 3.92 13.30 Q 3.15 13.30 3.15 12.53 Z',
      fill: 'url(#gicon-log-in-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
