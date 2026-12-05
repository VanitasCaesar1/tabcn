import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'flag',
  name: 'Flag',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-flag-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-flag-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 5.20 Q 6.40 3.40 8.19 3.17 L 10.41 2.88 Q 11.80 2.70 13.18 2.95 L 15.83 3.44 Q 17.80 3.80 17.80 5.80 L 17.80 10.60 Q 17.80 12.60 15.82 12.30 L 13.18 11.91 Q 11.80 11.70 10.41 11.88 L 8.19 12.17 Q 6.40 12.40 6.40 10.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-flag-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 5.20 Q 6.40 3.40 8.19 3.17 L 10.41 2.88 Q 11.80 2.70 13.18 2.95 L 15.83 3.44 Q 17.80 3.80 17.80 5.80 L 17.80 10.60 Q 17.80 12.60 15.82 12.30 L 13.18 11.91 Q 11.80 11.70 10.41 11.88 L 8.19 12.17 Q 6.40 12.40 6.40 10.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flag-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 14.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flag-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flag-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 8.84,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flag-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.75,
      x2: 0,
      y2: 22.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-flag-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.20 6.60 Q 12.20 5.40 13.40 5.40 L 19.70 5.40 Q 21.20 5.40 20.53 6.74 L 19.40 9.00 Q 19.00 9.80 19.40 10.60 L 20.53 12.86 Q 21.20 14.20 19.70 14.20 L 13.40 14.20 Q 12.20 14.20 12.20 13.00 Z',
          fill: 'url(#gicon-flag-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flag-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-flag-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.20 6.60 Q 12.20 5.40 13.40 5.40 L 19.70 5.40 Q 21.20 5.40 20.53 6.74 L 19.40 9.00 Q 19.00 9.80 19.40 10.60 L 20.53 12.86 Q 21.20 14.20 19.70 14.20 L 13.40 14.20 Q 12.20 14.20 12.20 13.00 Z',
              fill: 'url(#gicon-flag-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 5.20 Q 6.40 3.40 8.19 3.17 L 10.41 2.88 Q 11.80 2.70 13.18 2.95 L 15.83 3.44 Q 17.80 3.80 17.80 5.80 L 17.80 10.60 Q 17.80 12.60 15.82 12.30 L 13.18 11.91 Q 11.80 11.70 10.41 11.88 L 8.19 12.17 Q 6.40 12.40 6.40 10.60 Z',
      fill: 'url(#gicon-flag-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 5.20 Q 6.40 3.40 8.19 3.17 L 10.41 2.88 Q 11.80 2.70 13.18 2.95 L 15.83 3.44 Q 17.80 3.80 17.80 5.80 L 17.80 10.60 Q 17.80 12.60 15.82 12.30 L 13.18 11.91 Q 11.80 11.70 10.41 11.88 L 8.19 12.17 Q 6.40 12.40 6.40 10.60 Z M 7.15 10.27 Q 7.15 11.55 8.41 11.38 L 10.94 11.06 Q 11.81 10.94 12.67 11.07 L 15.59 11.51 Q 17.05 11.73 17.05 10.25 L 17.05 5.90 Q 17.05 4.42 15.60 4.16 L 12.64 3.62 Q 11.78 3.46 10.91 3.57 L 8.41 3.90 Q 7.15 4.06 7.15 5.33 Z',
      fill: 'url(#gicon-flag-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.95 3.00 L 3.95 21.00 A 1.25 1.25 0 0 0 6.45 21.00 L 6.45 3.00 A 1.25 1.25 0 0 0 3.95 3.00 Z',
      fill: 'url(#gicon-flag-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
