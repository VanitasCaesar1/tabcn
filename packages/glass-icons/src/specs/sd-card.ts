import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sd-card',
  name: 'SD card',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-sd-card-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-sd-card-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 4.80 Q 4.40 2.80 6.40 2.80 L 14.30 2.80 Q 15.40 2.80 16.18 3.58 L 18.82 6.22 Q 19.60 7.00 19.60 8.10 L 19.60 19.00 Q 19.60 21.20 17.40 21.20 L 6.60 21.20 Q 4.40 21.20 4.40 19.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-sd-card-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 4.80 Q 4.40 2.80 6.40 2.80 L 14.30 2.80 Q 15.40 2.80 16.18 3.58 L 18.82 6.22 Q 19.60 7.00 19.60 8.10 L 19.60 19.00 Q 19.60 21.20 17.40 21.20 L 6.60 21.20 Q 4.40 21.20 4.40 19.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sd-card-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.7,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sd-card-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sd-card-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sd-card-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 9.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-sd-card-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.30 5.70 Q 5.30 3.70 7.30 3.70 L 15.20 3.70 Q 16.30 3.70 17.08 4.48 L 19.72 7.12 Q 20.50 7.90 20.50 9.00 L 20.50 19.90 Q 20.50 22.10 18.30 22.10 L 7.50 22.10 Q 5.30 22.10 5.30 19.90 Z',
          fill: 'url(#gicon-sd-card-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sd-card-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-sd-card-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.30 5.70 Q 5.30 3.70 7.30 3.70 L 15.20 3.70 Q 16.30 3.70 17.08 4.48 L 19.72 7.12 Q 20.50 7.90 20.50 9.00 L 20.50 19.90 Q 20.50 22.10 18.30 22.10 L 7.50 22.10 Q 5.30 22.10 5.30 19.90 Z',
              fill: 'url(#gicon-sd-card-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 4.80 Q 4.40 2.80 6.40 2.80 L 14.30 2.80 Q 15.40 2.80 16.18 3.58 L 18.82 6.22 Q 19.60 7.00 19.60 8.10 L 19.60 19.00 Q 19.60 21.20 17.40 21.20 L 6.60 21.20 Q 4.40 21.20 4.40 19.00 Z',
      fill: 'url(#gicon-sd-card-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 4.80 Q 4.40 2.80 6.40 2.80 L 14.30 2.80 Q 15.40 2.80 16.18 3.58 L 18.82 6.22 Q 19.60 7.00 19.60 8.10 L 19.60 19.00 Q 19.60 21.20 17.40 21.20 L 6.60 21.20 Q 4.40 21.20 4.40 19.00 Z M 5.15 18.77 Q 5.15 20.45 6.83 20.45 L 17.18 20.45 Q 18.85 20.45 18.85 18.77 L 18.85 7.89 Q 18.85 7.31 18.44 6.90 L 15.50 3.96 Q 15.09 3.55 14.51 3.55 L 6.62 3.55 Q 5.15 3.55 5.15 5.03 Z',
      fill: 'url(#gicon-sd-card-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.10 5.20 L 8.30 5.20 A 0.70 0.70 0 0 1 9.00 5.90 L 9.00 8.90 A 0.70 0.70 0 0 1 8.30 9.60 L 8.10 9.60 A 0.70 0.70 0 0 1 7.40 8.90 L 7.40 5.90 A 0.70 0.70 0 0 1 8.10 5.20 Z M 11.10 5.20 L 11.30 5.20 A 0.70 0.70 0 0 1 12.00 5.90 L 12.00 8.90 A 0.70 0.70 0 0 1 11.30 9.60 L 11.10 9.60 A 0.70 0.70 0 0 1 10.40 8.90 L 10.40 5.90 A 0.70 0.70 0 0 1 11.10 5.20 Z M 14.10 5.20 L 14.30 5.20 A 0.70 0.70 0 0 1 15.00 5.90 L 15.00 8.90 A 0.70 0.70 0 0 1 14.30 9.60 L 14.10 9.60 A 0.70 0.70 0 0 1 13.40 8.90 L 13.40 5.90 A 0.70 0.70 0 0 1 14.10 5.20 Z',
      fill: 'url(#gicon-sd-card-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
