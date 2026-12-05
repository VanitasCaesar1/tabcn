import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'log-out',
  name: 'Log out',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-log-out-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-log-out-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.50 6.00 Q 2.50 2.70 5.80 2.70 L 11.20 2.70 Q 12.80 2.70 12.80 4.19 L 12.80 4.60 Q 12.80 6.00 11.40 6.00 L 7.80 6.00 Q 6.00 6.00 6.00 7.80 L 6.00 16.20 Q 6.00 18.00 7.80 18.00 L 11.40 18.00 Q 12.80 18.00 12.80 19.40 L 12.80 19.82 Q 12.80 21.30 11.20 21.30 L 5.80 21.30 Q 2.50 21.30 2.50 18.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-log-out-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.50 6.00 Q 2.50 2.70 5.80 2.70 L 11.20 2.70 Q 12.80 2.70 12.80 4.19 L 12.80 4.60 Q 12.80 6.00 11.40 6.00 L 7.80 6.00 Q 6.00 6.00 6.00 7.80 L 6.00 16.20 Q 6.00 18.00 7.80 18.00 L 11.40 18.00 Q 12.80 18.00 12.80 19.40 L 12.80 19.82 Q 12.80 21.30 11.20 21.30 L 5.80 21.30 Q 2.50 21.30 2.50 18.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-log-out-glass-b0',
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
      id: 'gicon-log-out-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-log-out-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 14.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-log-out-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-log-out-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.70 6.00 Q 3.70 2.70 7.00 2.70 L 12.00 2.70 Q 13.60 2.70 13.60 4.19 L 13.60 4.60 Q 13.60 6.00 12.20 6.00 L 9.00 6.00 Q 7.20 6.00 7.20 7.80 L 7.20 16.20 Q 7.20 18.00 9.00 18.00 L 12.20 18.00 Q 13.60 18.00 13.60 19.40 L 13.60 19.82 Q 13.60 21.30 12.00 21.30 L 7.00 21.30 Q 3.70 21.30 3.70 18.00 Z',
          fill: 'url(#gicon-log-out-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-log-out-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-log-out-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.70 6.00 Q 3.70 2.70 7.00 2.70 L 12.00 2.70 Q 13.60 2.70 13.60 4.19 L 13.60 4.60 Q 13.60 6.00 12.20 6.00 L 9.00 6.00 Q 7.20 6.00 7.20 7.80 L 7.20 16.20 Q 7.20 18.00 9.00 18.00 L 12.20 18.00 Q 13.60 18.00 13.60 19.40 L 13.60 19.82 Q 13.60 21.30 12.00 21.30 L 7.00 21.30 Q 3.70 21.30 3.70 18.00 Z',
              fill: 'url(#gicon-log-out-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.50 6.00 Q 2.50 2.70 5.80 2.70 L 11.20 2.70 Q 12.80 2.70 12.80 4.19 L 12.80 4.60 Q 12.80 6.00 11.40 6.00 L 7.80 6.00 Q 6.00 6.00 6.00 7.80 L 6.00 16.20 Q 6.00 18.00 7.80 18.00 L 11.40 18.00 Q 12.80 18.00 12.80 19.40 L 12.80 19.82 Q 12.80 21.30 11.20 21.30 L 5.80 21.30 Q 2.50 21.30 2.50 18.00 Z',
      fill: 'url(#gicon-log-out-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.50 6.00 Q 2.50 2.70 5.80 2.70 L 11.20 2.70 Q 12.80 2.70 12.80 4.19 L 12.80 4.60 Q 12.80 6.00 11.40 6.00 L 7.80 6.00 Q 6.00 6.00 6.00 7.80 L 6.00 16.20 Q 6.00 18.00 7.80 18.00 L 11.40 18.00 Q 12.80 18.00 12.80 19.40 L 12.80 19.82 Q 12.80 21.30 11.20 21.30 L 5.80 21.30 Q 2.50 21.30 2.50 18.00 Z M 3.25 17.78 Q 3.25 20.55 6.03 20.55 L 10.98 20.55 Q 12.05 20.55 12.05 19.74 L 12.05 19.56 Q 12.05 18.75 11.18 18.75 L 6.53 18.75 Q 5.25 18.75 5.25 17.48 L 5.25 6.53 Q 5.25 5.25 6.53 5.25 L 11.18 5.25 Q 12.05 5.25 12.05 4.44 L 12.05 4.26 Q 12.05 3.45 10.98 3.45 L 6.03 3.45 Q 3.25 3.45 3.25 6.22 Z',
      fill: 'url(#gicon-log-out-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 12.65 Q 9.60 13.85 10.80 13.85 L 15.70 13.85 Q 16.40 13.85 16.40 14.55 L 16.40 15.40 Q 16.40 16.40 17.16 15.75 L 20.68 12.78 Q 21.60 12.00 20.68 11.22 L 17.16 8.25 Q 16.40 7.60 16.40 8.60 L 16.40 9.45 Q 16.40 10.15 15.70 10.15 L 10.80 10.15 Q 9.60 10.15 9.60 11.35 Z',
      fill: 'url(#gicon-log-out-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
