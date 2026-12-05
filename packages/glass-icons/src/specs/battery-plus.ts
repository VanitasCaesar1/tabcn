import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'battery-plus',
  name: 'Battery plus',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-battery-plus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-battery-plus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.90 7.60 L 15.70 7.60 A 2.10 2.10 0 0 1 17.80 9.70 L 17.80 14.30 A 2.10 2.10 0 0 1 15.70 16.40 L 5.90 16.40 A 2.10 2.10 0 0 1 3.80 14.30 L 3.80 9.70 A 2.10 2.10 0 0 1 5.90 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-battery-plus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.90 7.60 L 15.70 7.60 A 2.10 2.10 0 0 1 17.80 9.70 L 17.80 14.30 A 2.10 2.10 0 0 1 15.70 16.40 L 5.90 16.40 A 2.10 2.10 0 0 1 3.80 14.30 L 3.80 9.70 A 2.10 2.10 0 0 1 5.90 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-plus-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-plus-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-plus-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 13.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-plus-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.3,
      x2: 0,
      y2: 14.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-battery-plus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 6.20 L 16.20 6.20 A 3.00 3.00 0 0 1 19.20 9.20 L 19.20 14.80 A 3.00 3.00 0 0 1 16.20 17.80 L 5.40 17.80 A 3.00 3.00 0 0 1 2.40 14.80 L 2.40 9.20 A 3.00 3.00 0 0 1 5.40 6.20 Z M 20.10 9.60 L 20.50 9.60 A 1.10 1.10 0 0 1 21.60 10.70 L 21.60 13.30 A 1.10 1.10 0 0 1 20.50 14.40 L 20.10 14.40 A 1.10 1.10 0 0 1 19.00 13.30 L 19.00 10.70 A 1.10 1.10 0 0 1 20.10 9.60 Z',
          fill: 'url(#gicon-battery-plus-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-battery-plus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-battery-plus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 6.20 L 16.20 6.20 A 3.00 3.00 0 0 1 19.20 9.20 L 19.20 14.80 A 3.00 3.00 0 0 1 16.20 17.80 L 5.40 17.80 A 3.00 3.00 0 0 1 2.40 14.80 L 2.40 9.20 A 3.00 3.00 0 0 1 5.40 6.20 Z M 20.10 9.60 L 20.50 9.60 A 1.10 1.10 0 0 1 21.60 10.70 L 21.60 13.30 A 1.10 1.10 0 0 1 20.50 14.40 L 20.10 14.40 A 1.10 1.10 0 0 1 19.00 13.30 L 19.00 10.70 A 1.10 1.10 0 0 1 20.10 9.60 Z',
              fill: 'url(#gicon-battery-plus-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.90 7.60 L 15.70 7.60 A 2.10 2.10 0 0 1 17.80 9.70 L 17.80 14.30 A 2.10 2.10 0 0 1 15.70 16.40 L 5.90 16.40 A 2.10 2.10 0 0 1 3.80 14.30 L 3.80 9.70 A 2.10 2.10 0 0 1 5.90 7.60 Z',
      fill: 'url(#gicon-battery-plus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.90 7.60 L 15.70 7.60 A 2.10 2.10 0 0 1 17.80 9.70 L 17.80 14.30 A 2.10 2.10 0 0 1 15.70 16.40 L 5.90 16.40 A 2.10 2.10 0 0 1 3.80 14.30 L 3.80 9.70 A 2.10 2.10 0 0 1 5.90 7.60 Z M 5.90 8.35 A 1.35 1.35 0 0 0 4.55 9.70 L 4.55 14.30 A 1.35 1.35 0 0 0 5.90 15.65 L 15.70 15.65 A 1.35 1.35 0 0 0 17.05 14.30 L 17.05 9.70 A 1.35 1.35 0 0 0 15.70 8.35 Z',
      fill: 'url(#gicon-battery-plus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.95 9.30 A 0.85 0.85 0 0 1 11.65 9.30 L 11.65 11.15 L 13.50 11.15 A 0.85 0.85 0 0 1 13.50 12.85 L 11.65 12.85 L 11.65 14.70 A 0.85 0.85 0 0 1 9.95 14.70 L 9.95 12.85 L 8.10 12.85 A 0.85 0.85 0 0 1 8.10 11.15 L 9.95 11.15 Z',
      fill: 'url(#gicon-battery-plus-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
