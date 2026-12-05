import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'clock-3',
  name: 'Clock 3',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-clock-3-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-clock-3-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-clock-3-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clock-3-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clock-3-glass-g0',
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
      id: 'gicon-clock-3-glass-r0',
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
      id: 'gicon-clock-3-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 13.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-clock-3-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 12.70 A 9.20 9.20 0 1 1 21.80 12.70 A 9.20 9.20 0 1 1 3.40 12.70 Z',
          fill: 'url(#gicon-clock-3-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-clock-3-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-clock-3-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 12.70 A 9.20 9.20 0 1 1 21.80 12.70 A 9.20 9.20 0 1 1 3.40 12.70 Z',
              fill: 'url(#gicon-clock-3-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z',
      fill: 'url(#gicon-clock-3-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z M 3.55 12.00 A 8.45 8.45 0 1 0 20.45 12.00 A 8.45 8.45 0 1 0 3.55 12.00 Z',
      fill: 'url(#gicon-clock-3-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.95 6.80 L 12.95 11.05 L 16.80 11.05 A 0.95 0.95 0 0 1 16.80 12.95 L 11.05 12.95 L 11.05 6.80 A 0.95 0.95 0 0 1 12.95 6.80 Z M 10.55 12.00 A 1.45 1.45 0 1 1 13.45 12.00 A 1.45 1.45 0 1 1 10.55 12.00 Z',
      fill: 'url(#gicon-clock-3-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
