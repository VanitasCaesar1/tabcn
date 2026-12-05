import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'calendar-fold',
  name: 'Calendar fold',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-calendar-fold-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-fold-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 10.20 Q 3.00 7.20 6.00 7.20 L 17.60 7.20 Q 20.60 7.20 20.60 10.20 L 20.60 14.20 Q 20.60 15.20 19.89 15.91 L 15.91 19.89 Q 15.20 20.60 14.20 20.60 L 6.00 20.60 Q 3.00 20.60 3.00 17.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-fold-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 10.20 Q 3.00 7.20 6.00 7.20 L 17.60 7.20 Q 20.60 7.20 20.60 10.20 L 20.60 14.20 Q 20.60 15.20 19.89 15.91 L 15.91 19.89 Q 15.20 20.60 14.20 20.60 L 6.00 20.60 Q 3.00 20.60 3.00 17.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-fold-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-fold-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-fold-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 15.51,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-fold-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.2,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-fold-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.90 2.00 L 7.90 2.00 A 1.10 1.10 0 0 1 9.00 3.10 L 9.00 4.90 A 1.10 1.10 0 0 1 7.90 6.00 L 7.90 6.00 A 1.10 1.10 0 0 1 6.80 4.90 L 6.80 3.10 A 1.10 1.10 0 0 1 7.90 2.00 Z M 15.90 2.00 L 15.90 2.00 A 1.10 1.10 0 0 1 17.00 3.10 L 17.00 4.90 A 1.10 1.10 0 0 1 15.90 6.00 L 15.90 6.00 A 1.10 1.10 0 0 1 14.80 4.90 L 14.80 3.10 A 1.10 1.10 0 0 1 15.90 2.00 Z M 5.60 3.80 L 18.40 3.80 A 2.40 2.40 0 0 1 20.80 6.20 L 20.80 6.80 A 2.40 2.40 0 0 1 18.40 9.20 L 5.60 9.20 A 2.40 2.40 0 0 1 3.20 6.80 L 3.20 6.20 A 2.40 2.40 0 0 1 5.60 3.80 Z M 3.70 10.95 Q 3.70 7.95 6.70 7.95 L 18.30 7.95 Q 21.30 7.95 21.30 10.95 L 21.30 14.95 Q 21.30 15.95 20.59 16.66 L 16.61 20.64 Q 15.90 21.35 14.90 21.35 L 6.70 21.35 Q 3.70 21.35 3.70 18.35 Z',
          fill: 'url(#gicon-calendar-fold-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-fold-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-calendar-fold-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.90 2.00 L 7.90 2.00 A 1.10 1.10 0 0 1 9.00 3.10 L 9.00 4.90 A 1.10 1.10 0 0 1 7.90 6.00 L 7.90 6.00 A 1.10 1.10 0 0 1 6.80 4.90 L 6.80 3.10 A 1.10 1.10 0 0 1 7.90 2.00 Z M 15.90 2.00 L 15.90 2.00 A 1.10 1.10 0 0 1 17.00 3.10 L 17.00 4.90 A 1.10 1.10 0 0 1 15.90 6.00 L 15.90 6.00 A 1.10 1.10 0 0 1 14.80 4.90 L 14.80 3.10 A 1.10 1.10 0 0 1 15.90 2.00 Z M 5.60 3.80 L 18.40 3.80 A 2.40 2.40 0 0 1 20.80 6.20 L 20.80 6.80 A 2.40 2.40 0 0 1 18.40 9.20 L 5.60 9.20 A 2.40 2.40 0 0 1 3.20 6.80 L 3.20 6.20 A 2.40 2.40 0 0 1 5.60 3.80 Z M 3.70 10.95 Q 3.70 7.95 6.70 7.95 L 18.30 7.95 Q 21.30 7.95 21.30 10.95 L 21.30 14.95 Q 21.30 15.95 20.59 16.66 L 16.61 20.64 Q 15.90 21.35 14.90 21.35 L 6.70 21.35 Q 3.70 21.35 3.70 18.35 Z',
              fill: 'url(#gicon-calendar-fold-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 10.20 Q 3.00 7.20 6.00 7.20 L 17.60 7.20 Q 20.60 7.20 20.60 10.20 L 20.60 14.20 Q 20.60 15.20 19.89 15.91 L 15.91 19.89 Q 15.20 20.60 14.20 20.60 L 6.00 20.60 Q 3.00 20.60 3.00 17.60 Z',
      fill: 'url(#gicon-calendar-fold-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 10.20 Q 3.00 7.20 6.00 7.20 L 17.60 7.20 Q 20.60 7.20 20.60 10.20 L 20.60 14.20 Q 20.60 15.20 19.89 15.91 L 15.91 19.89 Q 15.20 20.60 14.20 20.60 L 6.00 20.60 Q 3.00 20.60 3.00 17.60 Z M 3.75 17.38 Q 3.75 19.85 6.22 19.85 L 14.41 19.85 Q 14.89 19.85 15.23 19.51 L 19.51 15.23 Q 19.85 14.89 19.85 14.41 L 19.85 10.43 Q 19.85 7.95 17.38 7.95 L 6.22 7.95 Q 3.75 7.95 3.75 10.43 Z',
      fill: 'url(#gicon-calendar-fold-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.20 16.10 Q 15.20 15.20 16.10 15.20 L 19.50 15.20 Q 20.40 15.20 19.76 15.84 L 15.84 19.76 Q 15.20 20.40 15.20 19.50 Z',
      fill: 'url(#gicon-calendar-fold-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
