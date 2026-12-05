import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'alarm-smoke',
  name: 'Alarm smoke',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-alarm-smoke-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-alarm-smoke-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.27 7.57 Q 5.00 6.20 6.40 6.20 L 17.60 6.20 Q 19.00 6.20 18.73 7.57 L 18.26 10.04 Q 17.80 12.40 15.40 12.40 L 8.60 12.40 Q 6.20 12.40 5.74 10.04 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-alarm-smoke-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.27 7.57 Q 5.00 6.20 6.40 6.20 L 17.60 6.20 Q 19.00 6.20 18.73 7.57 L 18.26 10.04 Q 17.80 12.40 15.40 12.40 L 8.60 12.40 Q 6.20 12.40 5.74 10.04 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-smoke-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-smoke-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 12.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-smoke-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 10.04,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-smoke-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 10.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-alarm-smoke-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.80 3.20 L 19.20 3.20 A 1.80 1.80 0 0 1 21.00 5.00 L 21.00 5.20 A 1.80 1.80 0 0 1 19.20 7.00 L 4.80 7.00 A 1.80 1.80 0 0 1 3.00 5.20 L 3.00 5.00 A 1.80 1.80 0 0 1 4.80 3.20 Z M 8.20 6.20 L 17.00 6.20 A 2.60 2.60 0 0 1 19.60 8.80 L 19.60 10.40 A 2.60 2.60 0 0 1 17.00 13.00 L 8.20 13.00 A 2.60 2.60 0 0 1 5.60 10.40 L 5.60 8.80 A 2.60 2.60 0 0 1 8.20 6.20 Z M 6.00 20.20 L 7.18 17.83 L 5.82 15.45 A 0.90 0.90 0 0 1 7.38 14.55 L 9.22 17.77 L 7.60 21.00 A 0.90 0.90 0 0 1 6.00 20.20 Z M 11.18 20.62 L 12.39 18.03 L 11.01 15.42 A 0.90 0.90 0 0 1 12.59 14.58 L 14.41 17.97 L 12.82 21.38 A 0.90 0.90 0 0 1 11.18 20.62 Z M 16.40 20.20 L 17.58 17.83 L 16.22 15.45 A 0.90 0.90 0 0 1 17.78 14.55 L 19.62 17.77 L 18.00 21.00 A 0.90 0.90 0 0 1 16.40 20.20 Z',
          fill: 'url(#gicon-alarm-smoke-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-alarm-smoke-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-alarm-smoke-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.80 3.20 L 19.20 3.20 A 1.80 1.80 0 0 1 21.00 5.00 L 21.00 5.20 A 1.80 1.80 0 0 1 19.20 7.00 L 4.80 7.00 A 1.80 1.80 0 0 1 3.00 5.20 L 3.00 5.00 A 1.80 1.80 0 0 1 4.80 3.20 Z M 8.20 6.20 L 17.00 6.20 A 2.60 2.60 0 0 1 19.60 8.80 L 19.60 10.40 A 2.60 2.60 0 0 1 17.00 13.00 L 8.20 13.00 A 2.60 2.60 0 0 1 5.60 10.40 L 5.60 8.80 A 2.60 2.60 0 0 1 8.20 6.20 Z M 6.00 20.20 L 7.18 17.83 L 5.82 15.45 A 0.90 0.90 0 0 1 7.38 14.55 L 9.22 17.77 L 7.60 21.00 A 0.90 0.90 0 0 1 6.00 20.20 Z M 11.18 20.62 L 12.39 18.03 L 11.01 15.42 A 0.90 0.90 0 0 1 12.59 14.58 L 14.41 17.97 L 12.82 21.38 A 0.90 0.90 0 0 1 11.18 20.62 Z M 16.40 20.20 L 17.58 17.83 L 16.22 15.45 A 0.90 0.90 0 0 1 17.78 14.55 L 19.62 17.77 L 18.00 21.00 A 0.90 0.90 0 0 1 16.40 20.20 Z',
              fill: 'url(#gicon-alarm-smoke-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.27 7.57 Q 5.00 6.20 6.40 6.20 L 17.60 6.20 Q 19.00 6.20 18.73 7.57 L 18.26 10.04 Q 17.80 12.40 15.40 12.40 L 8.60 12.40 Q 6.20 12.40 5.74 10.04 Z',
      fill: 'url(#gicon-alarm-smoke-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.27 7.57 Q 5.00 6.20 6.40 6.20 L 17.60 6.20 Q 19.00 6.20 18.73 7.57 L 18.26 10.04 Q 17.80 12.40 15.40 12.40 L 8.60 12.40 Q 6.20 12.40 5.74 10.04 Z M 6.46 9.81 Q 6.82 11.65 8.69 11.65 L 15.31 11.65 Q 17.18 11.65 17.54 9.81 L 17.92 7.81 Q 18.09 6.95 17.22 6.95 L 6.78 6.95 Q 5.91 6.95 6.08 7.81 Z',
      fill: 'url(#gicon-alarm-smoke-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.35 8.60 L 13.65 8.60 A 0.75 0.75 0 0 1 14.40 9.35 L 14.40 9.35 A 0.75 0.75 0 0 1 13.65 10.10 L 10.35 10.10 A 0.75 0.75 0 0 1 9.60 9.35 L 9.60 9.35 A 0.75 0.75 0 0 1 10.35 8.60 Z',
      fill: 'url(#gicon-alarm-smoke-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
