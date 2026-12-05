import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'school',
  name: 'School',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-school-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-school-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 10.80 Q 5.20 9.20 6.38 8.12 L 10.82 4.08 Q 12.00 3.00 13.18 4.08 L 17.62 8.12 Q 18.80 9.20 18.80 10.80 L 18.80 19.60 Q 18.80 21.20 17.20 21.20 L 6.80 21.20 Q 5.20 21.20 5.20 19.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-school-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 10.80 Q 5.20 9.20 6.38 8.12 L 10.82 4.08 Q 12.00 3.00 13.18 4.08 L 17.62 8.12 Q 18.80 9.20 18.80 10.80 L 18.80 19.60 Q 18.80 21.20 17.20 21.20 L 6.80 21.20 Q 5.20 21.20 5.20 19.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-school-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-school-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-school-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.28,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-school-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.3,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-school-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.00 10.60 L 6.40 10.60 A 1.80 1.80 0 0 1 8.20 12.40 L 8.20 19.40 A 1.80 1.80 0 0 1 6.40 21.20 L 4.00 21.20 A 1.80 1.80 0 0 1 2.20 19.40 L 2.20 12.40 A 1.80 1.80 0 0 1 4.00 10.60 Z M 17.60 10.60 L 20.00 10.60 A 1.80 1.80 0 0 1 21.80 12.40 L 21.80 19.40 A 1.80 1.80 0 0 1 20.00 21.20 L 17.60 21.20 A 1.80 1.80 0 0 1 15.80 19.40 L 15.80 12.40 A 1.80 1.80 0 0 1 17.60 10.60 Z M 5.80 11.40 Q 5.80 9.80 6.98 8.72 L 11.42 4.68 Q 12.60 3.60 13.78 4.68 L 18.22 8.72 Q 19.40 9.80 19.40 11.40 L 19.40 20.20 Q 19.40 21.80 17.80 21.80 L 7.40 21.80 Q 5.80 21.80 5.80 20.20 Z',
          fill: 'url(#gicon-school-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-school-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-school-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.00 10.60 L 6.40 10.60 A 1.80 1.80 0 0 1 8.20 12.40 L 8.20 19.40 A 1.80 1.80 0 0 1 6.40 21.20 L 4.00 21.20 A 1.80 1.80 0 0 1 2.20 19.40 L 2.20 12.40 A 1.80 1.80 0 0 1 4.00 10.60 Z M 17.60 10.60 L 20.00 10.60 A 1.80 1.80 0 0 1 21.80 12.40 L 21.80 19.40 A 1.80 1.80 0 0 1 20.00 21.20 L 17.60 21.20 A 1.80 1.80 0 0 1 15.80 19.40 L 15.80 12.40 A 1.80 1.80 0 0 1 17.60 10.60 Z M 5.80 11.40 Q 5.80 9.80 6.98 8.72 L 11.42 4.68 Q 12.60 3.60 13.78 4.68 L 18.22 8.72 Q 19.40 9.80 19.40 11.40 L 19.40 20.20 Q 19.40 21.80 17.80 21.80 L 7.40 21.80 Q 5.80 21.80 5.80 20.20 Z',
              fill: 'url(#gicon-school-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 10.80 Q 5.20 9.20 6.38 8.12 L 10.82 4.08 Q 12.00 3.00 13.18 4.08 L 17.62 8.12 Q 18.80 9.20 18.80 10.80 L 18.80 19.60 Q 18.80 21.20 17.20 21.20 L 6.80 21.20 Q 5.20 21.20 5.20 19.60 Z',
      fill: 'url(#gicon-school-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 10.80 Q 5.20 9.20 6.38 8.12 L 10.82 4.08 Q 12.00 3.00 13.18 4.08 L 17.62 8.12 Q 18.80 9.20 18.80 10.80 L 18.80 19.60 Q 18.80 21.20 17.20 21.20 L 6.80 21.20 Q 5.20 21.20 5.20 19.60 Z M 5.95 19.38 Q 5.95 20.45 7.02 20.45 L 16.98 20.45 Q 18.05 20.45 18.05 19.38 L 18.05 10.61 Q 18.05 9.53 17.26 8.81 L 12.79 4.74 Q 12.00 4.01 11.21 4.74 L 6.74 8.81 Q 5.95 9.53 5.95 10.61 Z',
      fill: 'url(#gicon-school-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.10 9.20 A 1.90 1.90 0 1 1 13.90 9.20 A 1.90 1.90 0 1 1 10.10 9.20 Z M 11.80 14.80 L 12.20 14.80 A 1.80 1.80 0 0 1 14.00 16.60 L 14.00 19.40 A 1.80 1.80 0 0 1 12.20 21.20 L 11.80 21.20 A 1.80 1.80 0 0 1 10.00 19.40 L 10.00 16.60 A 1.80 1.80 0 0 1 11.80 14.80 Z',
      fill: 'url(#gicon-school-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
