import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'radar',
  name: 'Radar',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-radar-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-radar-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.00 12.00 A 8.00 8.00 0 1 1 20.00 12.00 A 8.00 8.00 0 1 1 4.00 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-radar-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.00 12.00 A 8.00 8.00 0 1 1 20.00 12.00 A 8.00 8.00 0 1 1 4.00 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radar-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radar-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radar-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radar-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.3,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-radar-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
          fill: 'url(#gicon-radar-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-radar-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-radar-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
              fill: 'url(#gicon-radar-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.00 12.00 A 8.00 8.00 0 1 1 20.00 12.00 A 8.00 8.00 0 1 1 4.00 12.00 Z',
      fill: 'url(#gicon-radar-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.00 12.00 A 8.00 8.00 0 1 1 20.00 12.00 A 8.00 8.00 0 1 1 4.00 12.00 Z M 4.75 12.00 A 7.25 7.25 0 1 0 19.25 12.00 A 7.25 7.25 0 1 0 4.75 12.00 Z',
      fill: 'url(#gicon-radar-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.80 12.00 A 5.20 5.20 0 1 1 17.20 12.00 A 5.20 5.20 0 1 1 6.80 12.00 Z M 8.15 12.00 A 3.85 3.85 0 1 0 15.85 12.00 A 3.85 3.85 0 1 0 8.15 12.00 Z M 12.55 12.55 L 17.45 7.65 A 0.78 0.78 0 0 0 16.35 6.55 L 11.45 11.45 A 0.78 0.78 0 0 0 12.55 12.55 Z M 10.55 12.00 A 1.45 1.45 0 1 1 13.45 12.00 A 1.45 1.45 0 1 1 10.55 12.00 Z',
      fill: 'url(#gicon-radar-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
