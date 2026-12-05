import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'lamp',
  name: 'Lamp',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-lamp-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-lamp-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.53 4.87 Q 7.20 3.20 9.00 3.20 L 15.00 3.20 Q 16.80 3.20 17.47 4.87 L 19.66 10.34 Q 20.40 12.20 18.40 12.20 L 5.60 12.20 Q 3.60 12.20 4.34 10.34 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-lamp-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.53 4.87 Q 7.20 3.20 9.00 3.20 L 15.00 3.20 Q 16.80 3.20 17.47 4.87 L 19.66 10.34 Q 20.40 12.20 18.40 12.20 L 5.60 12.20 Q 3.60 12.20 4.34 10.34 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lamp-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lamp-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 12.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lamp-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 8.78,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-lamp-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.90 11.40 L 12.10 11.40 A 1.20 1.20 0 0 1 13.30 12.60 L 13.30 18.40 A 1.20 1.20 0 0 1 12.10 19.60 L 11.90 19.60 A 1.20 1.20 0 0 1 10.70 18.40 L 10.70 12.60 A 1.20 1.20 0 0 1 11.90 11.40 Z M 8.00 18.60 L 16.00 18.60 A 1.40 1.40 0 0 1 17.40 20.00 L 17.40 20.00 A 1.40 1.40 0 0 1 16.00 21.40 L 8.00 21.40 A 1.40 1.40 0 0 1 6.60 20.00 L 6.60 20.00 A 1.40 1.40 0 0 1 8.00 18.60 Z M 14.60 11.60 L 14.60 15.60 A 0.80 0.80 0 0 0 16.20 15.60 L 16.20 11.60 A 0.80 0.80 0 0 0 14.60 11.60 Z M 7.13 5.57 Q 7.80 3.90 9.60 3.90 L 15.60 3.90 Q 17.40 3.90 18.07 5.57 L 20.26 11.04 Q 21.00 12.90 19.00 12.90 L 6.20 12.90 Q 4.20 12.90 4.94 11.04 Z',
          fill: 'url(#gicon-lamp-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-lamp-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-lamp-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.90 11.40 L 12.10 11.40 A 1.20 1.20 0 0 1 13.30 12.60 L 13.30 18.40 A 1.20 1.20 0 0 1 12.10 19.60 L 11.90 19.60 A 1.20 1.20 0 0 1 10.70 18.40 L 10.70 12.60 A 1.20 1.20 0 0 1 11.90 11.40 Z M 8.00 18.60 L 16.00 18.60 A 1.40 1.40 0 0 1 17.40 20.00 L 17.40 20.00 A 1.40 1.40 0 0 1 16.00 21.40 L 8.00 21.40 A 1.40 1.40 0 0 1 6.60 20.00 L 6.60 20.00 A 1.40 1.40 0 0 1 8.00 18.60 Z M 14.60 11.60 L 14.60 15.60 A 0.80 0.80 0 0 0 16.20 15.60 L 16.20 11.60 A 0.80 0.80 0 0 0 14.60 11.60 Z M 7.13 5.57 Q 7.80 3.90 9.60 3.90 L 15.60 3.90 Q 17.40 3.90 18.07 5.57 L 20.26 11.04 Q 21.00 12.90 19.00 12.90 L 6.20 12.90 Q 4.20 12.90 4.94 11.04 Z',
              fill: 'url(#gicon-lamp-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.53 4.87 Q 7.20 3.20 9.00 3.20 L 15.00 3.20 Q 16.80 3.20 17.47 4.87 L 19.66 10.34 Q 20.40 12.20 18.40 12.20 L 5.60 12.20 Q 3.60 12.20 4.34 10.34 Z',
      fill: 'url(#gicon-lamp-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.53 4.87 Q 7.20 3.20 9.00 3.20 L 15.00 3.20 Q 16.80 3.20 17.47 4.87 L 19.66 10.34 Q 20.40 12.20 18.40 12.20 L 5.60 12.20 Q 3.60 12.20 4.34 10.34 Z M 5.26 10.08 Q 4.71 11.45 6.18 11.45 L 17.82 11.45 Q 19.29 11.45 18.74 10.08 L 16.77 5.13 Q 16.29 3.95 15.02 3.95 L 8.98 3.95 Q 7.71 3.95 7.23 5.13 Z',
      fill: 'url(#gicon-lamp-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
