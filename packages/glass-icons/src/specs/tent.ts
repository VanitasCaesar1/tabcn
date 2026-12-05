import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tent',
  name: 'Tent',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tent-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tent-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.08 5.95 Q 12.00 4.40 12.92 5.95 L 20.28 18.25 Q 21.20 19.80 19.40 19.80 L 4.60 19.80 Q 2.80 19.80 3.72 18.25 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tent-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.08 5.95 Q 12.00 4.40 12.92 5.95 L 20.28 18.25 Q 21.20 19.80 19.40 19.80 L 4.60 19.80 Q 2.80 19.80 3.72 18.25 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.95,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tent-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tent-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.26 3.67 L 13.26 8.07 A 1.00 1.00 0 0 0 14.74 6.73 L 10.74 2.33 A 1.00 1.00 0 0 0 9.26 3.67 Z M 13.26 2.33 L 9.26 6.73 A 1.00 1.00 0 0 0 10.74 8.07 L 14.74 3.67 A 1.00 1.00 0 0 0 13.26 2.33 Z M 3.50 18.80 L 20.50 18.80 A 1.30 1.30 0 0 1 21.80 20.10 L 21.80 20.10 A 1.30 1.30 0 0 1 20.50 21.40 L 3.50 21.40 A 1.30 1.30 0 0 1 2.20 20.10 L 2.20 20.10 A 1.30 1.30 0 0 1 3.50 18.80 Z M 11.73 6.70 Q 12.65 5.15 13.57 6.70 L 20.93 19.00 Q 21.85 20.55 20.05 20.55 L 5.25 20.55 Q 3.45 20.55 4.37 19.00 Z',
          fill: 'url(#gicon-tent-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tent-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tent-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.26 3.67 L 13.26 8.07 A 1.00 1.00 0 0 0 14.74 6.73 L 10.74 2.33 A 1.00 1.00 0 0 0 9.26 3.67 Z M 13.26 2.33 L 9.26 6.73 A 1.00 1.00 0 0 0 10.74 8.07 L 14.74 3.67 A 1.00 1.00 0 0 0 13.26 2.33 Z M 3.50 18.80 L 20.50 18.80 A 1.30 1.30 0 0 1 21.80 20.10 L 21.80 20.10 A 1.30 1.30 0 0 1 20.50 21.40 L 3.50 21.40 A 1.30 1.30 0 0 1 2.20 20.10 L 2.20 20.10 A 1.30 1.30 0 0 1 3.50 18.80 Z M 11.73 6.70 Q 12.65 5.15 13.57 6.70 L 20.93 19.00 Q 21.85 20.55 20.05 20.55 L 5.25 20.55 Q 3.45 20.55 4.37 19.00 Z',
              fill: 'url(#gicon-tent-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.08 5.95 Q 12.00 4.40 12.92 5.95 L 20.28 18.25 Q 21.20 19.80 19.40 19.80 L 4.60 19.80 Q 2.80 19.80 3.72 18.25 Z',
      fill: 'url(#gicon-tent-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.08 5.95 Q 12.00 4.40 12.92 5.95 L 20.28 18.25 Q 21.20 19.80 19.40 19.80 L 4.60 19.80 Q 2.80 19.80 3.72 18.25 Z M 4.78 17.96 Q 4.12 19.05 5.40 19.05 L 18.60 19.05 Q 19.88 19.05 19.22 17.96 L 12.65 6.96 Q 12.00 5.86 11.35 6.96 Z',
      fill: 'url(#gicon-tent-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.55 12.51 Q 12.00 11.40 12.45 12.51 L 14.95 18.69 Q 15.40 19.80 14.20 19.80 L 9.80 19.80 Q 8.60 19.80 9.05 18.69 Z',
      fill: 'url(#gicon-tent-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
