import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'traffic-cone',
  name: 'Traffic cone',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-traffic-cone-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-traffic-cone-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.08 3.96 Q 9.40 2.60 10.80 2.60 L 13.20 2.60 Q 14.60 2.60 14.92 3.96 L 18.18 17.65 Q 18.60 19.40 16.80 19.40 L 7.20 19.40 Q 5.40 19.40 5.82 17.65 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-traffic-cone-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.08 3.96 Q 9.40 2.60 10.80 2.60 L 13.20 2.60 Q 14.60 2.60 14.92 3.96 L 18.18 17.65 Q 18.60 19.40 16.80 19.40 L 7.20 19.40 Q 5.40 19.40 5.82 17.65 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-traffic-cone-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-traffic-cone-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-traffic-cone-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 13.02,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-traffic-cone-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-traffic-cone-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.40 18.20 L 19.60 18.20 A 1.60 1.60 0 0 1 21.20 19.80 L 21.20 20.00 A 1.60 1.60 0 0 1 19.60 21.60 L 4.40 21.60 A 1.60 1.60 0 0 1 2.80 20.00 L 2.80 19.80 A 1.60 1.60 0 0 1 4.40 18.20 Z M 9.68 4.61 Q 10.00 3.25 11.40 3.25 L 13.80 3.25 Q 15.20 3.25 15.52 4.61 L 18.78 18.30 Q 19.20 20.05 17.40 20.05 L 7.80 20.05 Q 6.00 20.05 6.42 18.30 Z',
          fill: 'url(#gicon-traffic-cone-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-traffic-cone-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-traffic-cone-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.40 18.20 L 19.60 18.20 A 1.60 1.60 0 0 1 21.20 19.80 L 21.20 20.00 A 1.60 1.60 0 0 1 19.60 21.60 L 4.40 21.60 A 1.60 1.60 0 0 1 2.80 20.00 L 2.80 19.80 A 1.60 1.60 0 0 1 4.40 18.20 Z M 9.68 4.61 Q 10.00 3.25 11.40 3.25 L 13.80 3.25 Q 15.20 3.25 15.52 4.61 L 18.78 18.30 Q 19.20 20.05 17.40 20.05 L 7.80 20.05 Q 6.00 20.05 6.42 18.30 Z',
              fill: 'url(#gicon-traffic-cone-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.08 3.96 Q 9.40 2.60 10.80 2.60 L 13.20 2.60 Q 14.60 2.60 14.92 3.96 L 18.18 17.65 Q 18.60 19.40 16.80 19.40 L 7.20 19.40 Q 5.40 19.40 5.82 17.65 Z',
      fill: 'url(#gicon-traffic-cone-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.08 3.96 Q 9.40 2.60 10.80 2.60 L 13.20 2.60 Q 14.60 2.60 14.92 3.96 L 18.18 17.65 Q 18.60 19.40 16.80 19.40 L 7.20 19.40 Q 5.40 19.40 5.82 17.65 Z M 6.64 17.41 Q 6.35 18.65 7.62 18.65 L 16.38 18.65 Q 17.65 18.65 17.36 17.41 L 14.21 4.20 Q 14.01 3.35 13.13 3.35 L 10.87 3.35 Q 9.99 3.35 9.79 4.20 Z',
      fill: 'url(#gicon-traffic-cone-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.40 11.40 L 15.60 11.40 A 1.00 1.00 0 0 1 16.60 12.40 L 16.60 13.20 A 1.00 1.00 0 0 1 15.60 14.20 L 8.40 14.20 A 1.00 1.00 0 0 1 7.40 13.20 L 7.40 12.40 A 1.00 1.00 0 0 1 8.40 11.40 Z',
      fill: 'url(#gicon-traffic-cone-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
