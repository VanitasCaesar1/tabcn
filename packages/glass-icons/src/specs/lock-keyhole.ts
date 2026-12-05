import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'lock-keyhole',
  name: 'Lock keyhole',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-lock-keyhole-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-lock-keyhole-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.20 10.20 L 16.80 10.20 A 3.60 3.60 0 0 1 20.40 13.80 L 20.40 18.00 A 3.60 3.60 0 0 1 16.80 21.60 L 7.20 21.60 A 3.60 3.60 0 0 1 3.60 18.00 L 3.60 13.80 A 3.60 3.60 0 0 1 7.20 10.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-lock-keyhole-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.20 10.20 L 16.80 10.20 A 3.60 3.60 0 0 1 20.40 13.80 L 20.40 18.00 A 3.60 3.60 0 0 1 16.80 21.60 L 7.20 21.60 A 3.60 3.60 0 0 1 3.60 18.00 L 3.60 13.80 A 3.60 3.60 0 0 1 7.20 10.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 12.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.2,
      x2: 0,
      y2: 17.27,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.15,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-lock-keyhole-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.35 11.40 L 6.35 7.72 L 6.53 6.33 L 7.10 4.97 L 8.00 3.80 L 9.17 2.90 L 10.53 2.33 L 12.00 2.14 L 13.47 2.33 L 14.83 2.90 L 16.00 3.80 L 16.90 4.97 L 17.47 6.33 L 17.65 7.72 L 17.65 11.40 A 1.25 1.25 0 0 1 15.15 11.40 L 15.15 7.88 L 15.03 6.99 L 14.72 6.23 L 14.22 5.58 L 13.57 5.08 L 12.81 4.77 L 12.00 4.66 L 11.19 4.77 L 10.43 5.08 L 9.78 5.58 L 9.28 6.23 L 8.97 6.99 L 8.85 7.88 L 8.85 11.40 A 1.25 1.25 0 0 1 6.35 11.40 Z',
          fill: 'url(#gicon-lock-keyhole-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-lock-keyhole-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-lock-keyhole-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.35 11.40 L 6.35 7.72 L 6.53 6.33 L 7.10 4.97 L 8.00 3.80 L 9.17 2.90 L 10.53 2.33 L 12.00 2.14 L 13.47 2.33 L 14.83 2.90 L 16.00 3.80 L 16.90 4.97 L 17.47 6.33 L 17.65 7.72 L 17.65 11.40 A 1.25 1.25 0 0 1 15.15 11.40 L 15.15 7.88 L 15.03 6.99 L 14.72 6.23 L 14.22 5.58 L 13.57 5.08 L 12.81 4.77 L 12.00 4.66 L 11.19 4.77 L 10.43 5.08 L 9.78 5.58 L 9.28 6.23 L 8.97 6.99 L 8.85 7.88 L 8.85 11.40 A 1.25 1.25 0 0 1 6.35 11.40 Z',
              fill: 'url(#gicon-lock-keyhole-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.20 10.20 L 16.80 10.20 A 3.60 3.60 0 0 1 20.40 13.80 L 20.40 18.00 A 3.60 3.60 0 0 1 16.80 21.60 L 7.20 21.60 A 3.60 3.60 0 0 1 3.60 18.00 L 3.60 13.80 A 3.60 3.60 0 0 1 7.20 10.20 Z',
      fill: 'url(#gicon-lock-keyhole-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.20 10.20 L 16.80 10.20 A 3.60 3.60 0 0 1 20.40 13.80 L 20.40 18.00 A 3.60 3.60 0 0 1 16.80 21.60 L 7.20 21.60 A 3.60 3.60 0 0 1 3.60 18.00 L 3.60 13.80 A 3.60 3.60 0 0 1 7.20 10.20 Z M 7.20 10.95 A 2.85 2.85 0 0 0 4.35 13.80 L 4.35 18.00 A 2.85 2.85 0 0 0 7.20 20.85 L 16.80 20.85 A 2.85 2.85 0 0 0 19.65 18.00 L 19.65 13.80 A 2.85 2.85 0 0 0 16.80 10.95 Z',
      fill: 'url(#gicon-lock-keyhole-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.35 14.80 A 1.65 1.65 0 1 1 13.65 14.80 A 1.65 1.65 0 1 1 10.35 14.80 Z M 12.00 15.40 L 12.00 15.40 A 0.90 0.90 0 0 1 12.90 16.30 L 12.90 17.70 A 0.90 0.90 0 0 1 12.00 18.60 L 12.00 18.60 A 0.90 0.90 0 0 1 11.10 17.70 L 11.10 16.30 A 0.90 0.90 0 0 1 12.00 15.40 Z',
      fill: 'url(#gicon-lock-keyhole-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
