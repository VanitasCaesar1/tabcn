import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'crosshair',
  name: 'Crosshair',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-crosshair-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-crosshair-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.80 12.00 A 7.20 7.20 0 1 1 19.20 12.00 A 7.20 7.20 0 1 1 4.80 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-crosshair-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.80 12.00 A 7.20 7.20 0 1 1 19.20 12.00 A 7.20 7.20 0 1 1 4.80 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crosshair-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crosshair-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crosshair-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.73,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crosshair-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-crosshair-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.00 2.20 L 11.00 6.20 A 1.00 1.00 0 0 0 13.00 6.20 L 13.00 2.20 A 1.00 1.00 0 0 0 11.00 2.20 Z M 11.00 17.80 L 11.00 21.80 A 1.00 1.00 0 0 0 13.00 21.80 L 13.00 17.80 A 1.00 1.00 0 0 0 11.00 17.80 Z M 2.20 13.00 L 6.20 13.00 A 1.00 1.00 0 0 0 6.20 11.00 L 2.20 11.00 A 1.00 1.00 0 0 0 2.20 13.00 Z M 17.80 13.00 L 21.80 13.00 A 1.00 1.00 0 0 0 21.80 11.00 L 17.80 11.00 A 1.00 1.00 0 0 0 17.80 13.00 Z',
          fill: 'url(#gicon-crosshair-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-crosshair-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-crosshair-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.00 2.20 L 11.00 6.20 A 1.00 1.00 0 0 0 13.00 6.20 L 13.00 2.20 A 1.00 1.00 0 0 0 11.00 2.20 Z M 11.00 17.80 L 11.00 21.80 A 1.00 1.00 0 0 0 13.00 21.80 L 13.00 17.80 A 1.00 1.00 0 0 0 11.00 17.80 Z M 2.20 13.00 L 6.20 13.00 A 1.00 1.00 0 0 0 6.20 11.00 L 2.20 11.00 A 1.00 1.00 0 0 0 2.20 13.00 Z M 17.80 13.00 L 21.80 13.00 A 1.00 1.00 0 0 0 21.80 11.00 L 17.80 11.00 A 1.00 1.00 0 0 0 17.80 13.00 Z',
              fill: 'url(#gicon-crosshair-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.80 12.00 A 7.20 7.20 0 1 1 19.20 12.00 A 7.20 7.20 0 1 1 4.80 12.00 Z',
      fill: 'url(#gicon-crosshair-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.80 12.00 A 7.20 7.20 0 1 1 19.20 12.00 A 7.20 7.20 0 1 1 4.80 12.00 Z M 5.55 12.00 A 6.45 6.45 0 1 0 18.45 12.00 A 6.45 6.45 0 1 0 5.55 12.00 Z',
      fill: 'url(#gicon-crosshair-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 12.00 A 4.40 4.40 0 1 1 16.40 12.00 A 4.40 4.40 0 1 1 7.60 12.00 Z M 9.20 12.00 A 2.80 2.80 0 1 0 14.80 12.00 A 2.80 2.80 0 1 0 9.20 12.00 Z M 10.80 12.00 A 1.20 1.20 0 1 1 13.20 12.00 A 1.20 1.20 0 1 1 10.80 12.00 Z',
      fill: 'url(#gicon-crosshair-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
