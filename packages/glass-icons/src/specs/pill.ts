import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pill',
  name: 'Pill',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pill-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pill-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 14.79 14.79 L 19.59 9.99 A 3.95 3.95 0 0 0 14.01 4.41 L 9.21 9.21 A 3.95 3.95 0 0 0 14.79 14.79 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pill-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 14.79 14.79 L 19.59 9.99 A 3.95 3.95 0 0 0 14.01 4.41 L 9.21 9.21 A 3.95 3.95 0 0 0 14.79 14.79 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pill-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pill-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.25,
      x2: 0,
      y2: 15.95,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pill-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.25,
      x2: 0,
      y2: 11.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pill-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.99 19.59 L 14.79 14.79 A 3.95 3.95 0 0 0 9.21 9.21 L 4.41 14.01 A 3.95 3.95 0 0 0 9.99 19.59 Z M 15.54 15.64 L 20.34 10.84 A 3.95 3.95 0 0 0 14.76 5.26 L 9.96 10.06 A 3.95 3.95 0 0 0 15.54 15.64 Z',
          fill: 'url(#gicon-pill-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pill-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pill-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.99 19.59 L 14.79 14.79 A 3.95 3.95 0 0 0 9.21 9.21 L 4.41 14.01 A 3.95 3.95 0 0 0 9.99 19.59 Z M 15.54 15.64 L 20.34 10.84 A 3.95 3.95 0 0 0 14.76 5.26 L 9.96 10.06 A 3.95 3.95 0 0 0 15.54 15.64 Z',
              fill: 'url(#gicon-pill-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 14.79 14.79 L 19.59 9.99 A 3.95 3.95 0 0 0 14.01 4.41 L 9.21 9.21 A 3.95 3.95 0 0 0 14.79 14.79 Z',
      fill: 'url(#gicon-pill-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.79 14.79 L 19.59 9.99 A 3.95 3.95 0 0 0 14.01 4.41 L 9.21 9.21 A 3.95 3.95 0 0 0 14.79 14.79 Z M 14.26 14.26 A 3.20 3.20 0 0 1 9.74 9.74 L 14.54 4.94 A 3.20 3.20 0 0 1 19.06 9.46 Z',
      fill: 'url(#gicon-pill-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
