import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'divide',
  name: 'Divide',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-divide-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-divide-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 10.40 L 18.60 10.40 A 1.60 1.60 0 0 1 20.20 12.00 L 20.20 12.00 A 1.60 1.60 0 0 1 18.60 13.60 L 5.40 13.60 A 1.60 1.60 0 0 1 3.80 12.00 L 3.80 12.00 A 1.60 1.60 0 0 1 5.40 10.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-divide-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 10.40 L 18.60 10.40 A 1.60 1.60 0 0 1 20.20 12.00 L 20.20 12.00 A 1.60 1.60 0 0 1 18.60 13.60 L 5.40 13.60 A 1.60 1.60 0 0 1 3.80 12.00 L 3.80 12.00 A 1.60 1.60 0 0 1 5.40 10.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-divide-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.85,
      x2: 0,
      y2: 20.15,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-divide-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.4,
      x2: 0,
      y2: 13.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-divide-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.4,
      x2: 0,
      y2: 12.38,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-divide-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.85 6.00 A 2.15 2.15 0 1 1 14.15 6.00 A 2.15 2.15 0 1 1 9.85 6.00 Z M 9.85 18.00 A 2.15 2.15 0 1 1 14.15 18.00 A 2.15 2.15 0 1 1 9.85 18.00 Z M 6.00 11.10 L 19.20 11.10 A 1.60 1.60 0 0 1 20.80 12.70 L 20.80 12.70 A 1.60 1.60 0 0 1 19.20 14.30 L 6.00 14.30 A 1.60 1.60 0 0 1 4.40 12.70 L 4.40 12.70 A 1.60 1.60 0 0 1 6.00 11.10 Z',
          fill: 'url(#gicon-divide-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-divide-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-divide-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.85 6.00 A 2.15 2.15 0 1 1 14.15 6.00 A 2.15 2.15 0 1 1 9.85 6.00 Z M 9.85 18.00 A 2.15 2.15 0 1 1 14.15 18.00 A 2.15 2.15 0 1 1 9.85 18.00 Z M 6.00 11.10 L 19.20 11.10 A 1.60 1.60 0 0 1 20.80 12.70 L 20.80 12.70 A 1.60 1.60 0 0 1 19.20 14.30 L 6.00 14.30 A 1.60 1.60 0 0 1 4.40 12.70 L 4.40 12.70 A 1.60 1.60 0 0 1 6.00 11.10 Z',
              fill: 'url(#gicon-divide-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 10.40 L 18.60 10.40 A 1.60 1.60 0 0 1 20.20 12.00 L 20.20 12.00 A 1.60 1.60 0 0 1 18.60 13.60 L 5.40 13.60 A 1.60 1.60 0 0 1 3.80 12.00 L 3.80 12.00 A 1.60 1.60 0 0 1 5.40 10.40 Z',
      fill: 'url(#gicon-divide-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 10.40 L 18.60 10.40 A 1.60 1.60 0 0 1 20.20 12.00 L 20.20 12.00 A 1.60 1.60 0 0 1 18.60 13.60 L 5.40 13.60 A 1.60 1.60 0 0 1 3.80 12.00 L 3.80 12.00 A 1.60 1.60 0 0 1 5.40 10.40 Z M 5.40 11.15 A 0.85 0.85 0 0 0 4.55 12.00 L 4.55 12.00 A 0.85 0.85 0 0 0 5.40 12.85 L 18.60 12.85 A 0.85 0.85 0 0 0 19.45 12.00 L 19.45 12.00 A 0.85 0.85 0 0 0 18.60 11.15 Z',
      fill: 'url(#gicon-divide-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
