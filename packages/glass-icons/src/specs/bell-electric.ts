import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bell-electric',
  name: 'Bell electric',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bell-electric-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bell-electric-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.40 9.20 A 6.60 6.60 0 1 1 16.60 9.20 A 6.60 6.60 0 1 1 3.40 9.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bell-electric-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.40 9.20 A 6.60 6.60 0 1 1 16.60 9.20 A 6.60 6.60 0 1 1 3.40 9.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bell-electric-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.3,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bell-electric-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bell-electric-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 10.78,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bell-electric-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.1,
      x2: 0,
      y2: 11.3,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bell-electric-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.60 19.00 L 17.40 19.00 A 1.20 1.20 0 0 1 18.60 20.20 L 18.60 20.20 A 1.20 1.20 0 0 1 17.40 21.40 L 6.60 21.40 A 1.20 1.20 0 0 1 5.40 20.20 L 5.40 20.20 A 1.20 1.20 0 0 1 6.60 19.00 Z M 12.00 12.80 L 19.60 12.80 A 1.00 1.00 0 0 1 19.60 14.80 L 12.00 14.80 A 1.00 1.00 0 0 1 12.00 12.80 Z M 17.80 13.80 A 2.20 2.20 0 1 1 22.20 13.80 A 2.20 2.20 0 1 1 17.80 13.80 Z M 4.10 9.90 A 6.60 6.60 0 1 1 17.30 9.90 A 6.60 6.60 0 1 1 4.10 9.90 Z',
          fill: 'url(#gicon-bell-electric-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bell-electric-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bell-electric-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.60 19.00 L 17.40 19.00 A 1.20 1.20 0 0 1 18.60 20.20 L 18.60 20.20 A 1.20 1.20 0 0 1 17.40 21.40 L 6.60 21.40 A 1.20 1.20 0 0 1 5.40 20.20 L 5.40 20.20 A 1.20 1.20 0 0 1 6.60 19.00 Z M 12.00 12.80 L 19.60 12.80 A 1.00 1.00 0 0 1 19.60 14.80 L 12.00 14.80 A 1.00 1.00 0 0 1 12.00 12.80 Z M 17.80 13.80 A 2.20 2.20 0 1 1 22.20 13.80 A 2.20 2.20 0 1 1 17.80 13.80 Z M 4.10 9.90 A 6.60 6.60 0 1 1 17.30 9.90 A 6.60 6.60 0 1 1 4.10 9.90 Z',
              fill: 'url(#gicon-bell-electric-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.40 9.20 A 6.60 6.60 0 1 1 16.60 9.20 A 6.60 6.60 0 1 1 3.40 9.20 Z',
      fill: 'url(#gicon-bell-electric-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.40 9.20 A 6.60 6.60 0 1 1 16.60 9.20 A 6.60 6.60 0 1 1 3.40 9.20 Z M 4.15 9.20 A 5.85 5.85 0 1 0 15.85 9.20 A 5.85 5.85 0 1 0 4.15 9.20 Z',
      fill: 'url(#gicon-bell-electric-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.90 9.20 A 2.10 2.10 0 1 1 12.10 9.20 A 2.10 2.10 0 1 1 7.90 9.20 Z',
      fill: 'url(#gicon-bell-electric-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
