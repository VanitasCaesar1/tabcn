import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'armchair',
  name: 'Armchair',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-armchair-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-armchair-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.20 11.40 Q 3.20 9.80 4.73 9.80 L 5.07 9.80 Q 6.60 9.80 6.60 11.06 L 6.60 11.90 Q 6.60 12.60 7.30 12.60 L 16.70 12.60 Q 17.40 12.60 17.40 11.90 L 17.40 11.06 Q 17.40 9.80 18.93 9.80 L 19.27 9.80 Q 20.80 9.80 20.80 11.40 L 20.80 15.80 Q 20.80 18.40 18.20 18.40 L 5.80 18.40 Q 3.20 18.40 3.20 15.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-armchair-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.20 11.40 Q 3.20 9.80 4.73 9.80 L 5.07 9.80 Q 6.60 9.80 6.60 11.06 L 6.60 11.90 Q 6.60 12.60 7.30 12.60 L 16.70 12.60 Q 17.40 12.60 17.40 11.90 L 17.40 11.06 Q 17.40 9.80 18.93 9.80 L 19.27 9.80 Q 20.80 9.80 20.80 11.40 L 20.80 15.80 Q 20.80 18.40 18.20 18.40 L 5.80 18.40 Q 3.20 18.40 3.20 15.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-armchair-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-armchair-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-armchair-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 15.13,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-armchair-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.20 3.40 L 14.80 3.40 A 3.60 3.60 0 0 1 18.40 7.00 L 18.40 9.40 A 3.60 3.60 0 0 1 14.80 13.00 L 9.20 13.00 A 3.60 3.60 0 0 1 5.60 9.40 L 5.60 7.00 A 3.60 3.60 0 0 1 9.20 3.40 Z M 7.20 17.20 L 7.60 17.20 A 1.00 1.00 0 0 1 8.60 18.20 L 8.60 19.60 A 1.00 1.00 0 0 1 7.60 20.60 L 7.20 20.60 A 1.00 1.00 0 0 1 6.20 19.60 L 6.20 18.20 A 1.00 1.00 0 0 1 7.20 17.20 Z M 16.40 17.20 L 16.80 17.20 A 1.00 1.00 0 0 1 17.80 18.20 L 17.80 19.60 A 1.00 1.00 0 0 1 16.80 20.60 L 16.40 20.60 A 1.00 1.00 0 0 1 15.40 19.60 L 15.40 18.20 A 1.00 1.00 0 0 1 16.40 17.20 Z M 3.75 12.10 Q 3.75 10.50 5.28 10.50 L 5.62 10.50 Q 7.15 10.50 7.15 11.76 L 7.15 12.60 Q 7.15 13.30 7.85 13.30 L 17.25 13.30 Q 17.95 13.30 17.95 12.60 L 17.95 11.76 Q 17.95 10.50 19.48 10.50 L 19.82 10.50 Q 21.35 10.50 21.35 12.10 L 21.35 16.50 Q 21.35 19.10 18.75 19.10 L 6.35 19.10 Q 3.75 19.10 3.75 16.50 Z',
          fill: 'url(#gicon-armchair-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-armchair-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-armchair-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.20 3.40 L 14.80 3.40 A 3.60 3.60 0 0 1 18.40 7.00 L 18.40 9.40 A 3.60 3.60 0 0 1 14.80 13.00 L 9.20 13.00 A 3.60 3.60 0 0 1 5.60 9.40 L 5.60 7.00 A 3.60 3.60 0 0 1 9.20 3.40 Z M 7.20 17.20 L 7.60 17.20 A 1.00 1.00 0 0 1 8.60 18.20 L 8.60 19.60 A 1.00 1.00 0 0 1 7.60 20.60 L 7.20 20.60 A 1.00 1.00 0 0 1 6.20 19.60 L 6.20 18.20 A 1.00 1.00 0 0 1 7.20 17.20 Z M 16.40 17.20 L 16.80 17.20 A 1.00 1.00 0 0 1 17.80 18.20 L 17.80 19.60 A 1.00 1.00 0 0 1 16.80 20.60 L 16.40 20.60 A 1.00 1.00 0 0 1 15.40 19.60 L 15.40 18.20 A 1.00 1.00 0 0 1 16.40 17.20 Z M 3.75 12.10 Q 3.75 10.50 5.28 10.50 L 5.62 10.50 Q 7.15 10.50 7.15 11.76 L 7.15 12.60 Q 7.15 13.30 7.85 13.30 L 17.25 13.30 Q 17.95 13.30 17.95 12.60 L 17.95 11.76 Q 17.95 10.50 19.48 10.50 L 19.82 10.50 Q 21.35 10.50 21.35 12.10 L 21.35 16.50 Q 21.35 19.10 18.75 19.10 L 6.35 19.10 Q 3.75 19.10 3.75 16.50 Z',
              fill: 'url(#gicon-armchair-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.20 11.40 Q 3.20 9.80 4.73 9.80 L 5.07 9.80 Q 6.60 9.80 6.60 11.06 L 6.60 11.90 Q 6.60 12.60 7.30 12.60 L 16.70 12.60 Q 17.40 12.60 17.40 11.90 L 17.40 11.06 Q 17.40 9.80 18.93 9.80 L 19.27 9.80 Q 20.80 9.80 20.80 11.40 L 20.80 15.80 Q 20.80 18.40 18.20 18.40 L 5.80 18.40 Q 3.20 18.40 3.20 15.80 Z',
      fill: 'url(#gicon-armchair-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.20 11.40 Q 3.20 9.80 4.73 9.80 L 5.07 9.80 Q 6.60 9.80 6.60 11.06 L 6.60 11.90 Q 6.60 12.60 7.30 12.60 L 16.70 12.60 Q 17.40 12.60 17.40 11.90 L 17.40 11.06 Q 17.40 9.80 18.93 9.80 L 19.27 9.80 Q 20.80 9.80 20.80 11.40 L 20.80 15.80 Q 20.80 18.40 18.20 18.40 L 5.80 18.40 Q 3.20 18.40 3.20 15.80 Z M 3.95 15.57 Q 3.95 17.65 6.03 17.65 L 17.98 17.65 Q 20.05 17.65 20.05 15.57 L 20.05 11.62 Q 20.05 10.55 19.20 10.55 L 19.00 10.55 Q 18.15 10.55 18.15 11.62 L 18.15 13.00 Q 18.15 13.35 17.80 13.35 L 6.20 13.35 Q 5.85 13.35 5.85 13.00 L 5.85 11.62 Q 5.85 10.55 5.00 10.55 L 4.80 10.55 Q 3.95 10.55 3.95 11.62 Z',
      fill: 'url(#gicon-armchair-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
