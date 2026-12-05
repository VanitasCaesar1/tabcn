import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'shower-head',
  name: 'Shower head',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-shower-head-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-shower-head-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.79 8.98 Q 8.60 7.60 10.20 7.60 L 15.80 7.60 Q 17.40 7.60 18.21 8.98 L 19.39 11.02 Q 20.20 12.40 18.60 12.40 L 7.40 12.40 Q 5.80 12.40 6.61 11.02 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-shower-head-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.79 8.98 Q 8.60 7.60 10.20 7.60 L 15.80 7.60 Q 17.40 7.60 18.21 8.98 L 19.39 11.02 Q 20.20 12.40 18.60 12.40 L 7.40 12.40 Q 5.80 12.40 6.61 11.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shower-head-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shower-head-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 12.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shower-head-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 10.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-shower-head-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.55 20.60 L 2.55 4.95 L 14.05 4.95 L 14.05 8.00 A 1.05 1.05 0 0 1 11.95 8.00 L 11.95 7.05 L 4.65 7.05 L 4.65 20.60 A 1.05 1.05 0 0 1 2.55 20.60 Z M 8.25 14.40 L 8.25 14.40 A 0.85 0.85 0 0 1 9.10 15.25 L 9.10 16.55 A 0.85 0.85 0 0 1 8.25 17.40 L 8.25 17.40 A 0.85 0.85 0 0 1 7.40 16.55 L 7.40 15.25 A 0.85 0.85 0 0 1 8.25 14.40 Z M 13.00 14.40 L 13.00 14.40 A 0.85 0.85 0 0 1 13.85 15.25 L 13.85 16.55 A 0.85 0.85 0 0 1 13.00 17.40 L 13.00 17.40 A 0.85 0.85 0 0 1 12.15 16.55 L 12.15 15.25 A 0.85 0.85 0 0 1 13.00 14.40 Z M 17.75 14.40 L 17.75 14.40 A 0.85 0.85 0 0 1 18.60 15.25 L 18.60 16.55 A 0.85 0.85 0 0 1 17.75 17.40 L 17.75 17.40 A 0.85 0.85 0 0 1 16.90 16.55 L 16.90 15.25 A 0.85 0.85 0 0 1 17.75 14.40 Z M 10.45 18.20 L 10.45 18.20 A 0.85 0.85 0 0 1 11.30 19.05 L 11.30 20.35 A 0.85 0.85 0 0 1 10.45 21.20 L 10.45 21.20 A 0.85 0.85 0 0 1 9.60 20.35 L 9.60 19.05 A 0.85 0.85 0 0 1 10.45 18.20 Z M 15.25 18.20 L 15.25 18.20 A 0.85 0.85 0 0 1 16.10 19.05 L 16.10 20.35 A 0.85 0.85 0 0 1 15.25 21.20 L 15.25 21.20 A 0.85 0.85 0 0 1 14.40 20.35 L 14.40 19.05 A 0.85 0.85 0 0 1 15.25 18.20 Z M 8.34 9.63 Q 9.15 8.25 10.75 8.25 L 16.35 8.25 Q 17.95 8.25 18.76 9.63 L 19.94 11.67 Q 20.75 13.05 19.15 13.05 L 7.95 13.05 Q 6.35 13.05 7.16 11.67 Z',
          fill: 'url(#gicon-shower-head-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-shower-head-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-shower-head-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.55 20.60 L 2.55 4.95 L 14.05 4.95 L 14.05 8.00 A 1.05 1.05 0 0 1 11.95 8.00 L 11.95 7.05 L 4.65 7.05 L 4.65 20.60 A 1.05 1.05 0 0 1 2.55 20.60 Z M 8.25 14.40 L 8.25 14.40 A 0.85 0.85 0 0 1 9.10 15.25 L 9.10 16.55 A 0.85 0.85 0 0 1 8.25 17.40 L 8.25 17.40 A 0.85 0.85 0 0 1 7.40 16.55 L 7.40 15.25 A 0.85 0.85 0 0 1 8.25 14.40 Z M 13.00 14.40 L 13.00 14.40 A 0.85 0.85 0 0 1 13.85 15.25 L 13.85 16.55 A 0.85 0.85 0 0 1 13.00 17.40 L 13.00 17.40 A 0.85 0.85 0 0 1 12.15 16.55 L 12.15 15.25 A 0.85 0.85 0 0 1 13.00 14.40 Z M 17.75 14.40 L 17.75 14.40 A 0.85 0.85 0 0 1 18.60 15.25 L 18.60 16.55 A 0.85 0.85 0 0 1 17.75 17.40 L 17.75 17.40 A 0.85 0.85 0 0 1 16.90 16.55 L 16.90 15.25 A 0.85 0.85 0 0 1 17.75 14.40 Z M 10.45 18.20 L 10.45 18.20 A 0.85 0.85 0 0 1 11.30 19.05 L 11.30 20.35 A 0.85 0.85 0 0 1 10.45 21.20 L 10.45 21.20 A 0.85 0.85 0 0 1 9.60 20.35 L 9.60 19.05 A 0.85 0.85 0 0 1 10.45 18.20 Z M 15.25 18.20 L 15.25 18.20 A 0.85 0.85 0 0 1 16.10 19.05 L 16.10 20.35 A 0.85 0.85 0 0 1 15.25 21.20 L 15.25 21.20 A 0.85 0.85 0 0 1 14.40 20.35 L 14.40 19.05 A 0.85 0.85 0 0 1 15.25 18.20 Z M 8.34 9.63 Q 9.15 8.25 10.75 8.25 L 16.35 8.25 Q 17.95 8.25 18.76 9.63 L 19.94 11.67 Q 20.75 13.05 19.15 13.05 L 7.95 13.05 Q 6.35 13.05 7.16 11.67 Z',
              fill: 'url(#gicon-shower-head-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.79 8.98 Q 8.60 7.60 10.20 7.60 L 15.80 7.60 Q 17.40 7.60 18.21 8.98 L 19.39 11.02 Q 20.20 12.40 18.60 12.40 L 7.40 12.40 Q 5.80 12.40 6.61 11.02 Z',
      fill: 'url(#gicon-shower-head-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.79 8.98 Q 8.60 7.60 10.20 7.60 L 15.80 7.60 Q 17.40 7.60 18.21 8.98 L 19.39 11.02 Q 20.20 12.40 18.60 12.40 L 7.40 12.40 Q 5.80 12.40 6.61 11.02 Z M 7.65 10.72 Q 7.11 11.65 8.18 11.65 L 17.82 11.65 Q 18.89 11.65 18.35 10.72 L 17.51 9.28 Q 16.97 8.35 15.89 8.35 L 10.11 8.35 Q 9.03 8.35 8.49 9.28 Z',
      fill: 'url(#gicon-shower-head-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
