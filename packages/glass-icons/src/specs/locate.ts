import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'locate',
  name: 'Locate',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-locate-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-locate-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-locate-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-glass-b0',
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
      id: 'gicon-locate-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-locate-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.90 2.20 L 10.90 5.40 A 1.10 1.10 0 0 0 13.10 5.40 L 13.10 2.20 A 1.10 1.10 0 0 0 10.90 2.20 Z M 10.90 18.60 L 10.90 21.80 A 1.10 1.10 0 0 0 13.10 21.80 L 13.10 18.60 A 1.10 1.10 0 0 0 10.90 18.60 Z M 2.20 13.10 L 5.40 13.10 A 1.10 1.10 0 0 0 5.40 10.90 L 2.20 10.90 A 1.10 1.10 0 0 0 2.20 13.10 Z M 18.60 13.10 L 21.80 13.10 A 1.10 1.10 0 0 0 21.80 10.90 L 18.60 10.90 A 1.10 1.10 0 0 0 18.60 13.10 Z',
          fill: 'url(#gicon-locate-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-locate-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-locate-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.90 2.20 L 10.90 5.40 A 1.10 1.10 0 0 0 13.10 5.40 L 13.10 2.20 A 1.10 1.10 0 0 0 10.90 2.20 Z M 10.90 18.60 L 10.90 21.80 A 1.10 1.10 0 0 0 13.10 21.80 L 13.10 18.60 A 1.10 1.10 0 0 0 10.90 18.60 Z M 2.20 13.10 L 5.40 13.10 A 1.10 1.10 0 0 0 5.40 10.90 L 2.20 10.90 A 1.10 1.10 0 0 0 2.20 13.10 Z M 18.60 13.10 L 21.80 13.10 A 1.10 1.10 0 0 0 21.80 10.90 L 18.60 10.90 A 1.10 1.10 0 0 0 18.60 13.10 Z',
              fill: 'url(#gicon-locate-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z',
      fill: 'url(#gicon-locate-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z M 5.95 12.00 A 6.05 6.05 0 1 0 18.05 12.00 A 6.05 6.05 0 1 0 5.95 12.00 Z',
      fill: 'url(#gicon-locate-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 12.00 A 3.80 3.80 0 1 1 15.80 12.00 A 3.80 3.80 0 1 1 8.20 12.00 Z',
      fill: 'url(#gicon-locate-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
