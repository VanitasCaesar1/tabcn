import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'torus',
  name: 'Torus',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-torus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-torus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z M 8.70 12.00 A 3.30 3.30 0 1 0 15.30 12.00 A 3.30 3.30 0 1 0 8.70 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-torus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z M 8.70 12.00 A 3.30 3.30 0 1 0 15.30 12.00 A 3.30 3.30 0 1 0 8.70 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-torus-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.7,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-torus-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-torus-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-torus-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-torus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 12.70 A 9.00 9.00 0 1 1 21.60 12.70 A 9.00 9.00 0 1 1 3.60 12.70 Z',
          fill: 'url(#gicon-torus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-torus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-torus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 12.70 A 9.00 9.00 0 1 1 21.60 12.70 A 9.00 9.00 0 1 1 3.60 12.70 Z',
              fill: 'url(#gicon-torus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z M 8.70 12.00 A 3.30 3.30 0 1 0 15.30 12.00 A 3.30 3.30 0 1 0 8.70 12.00 Z',
      fill: 'url(#gicon-torus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z M 3.80 12.00 A 8.20 8.20 0 1 0 20.20 12.00 A 8.20 8.20 0 1 0 3.80 12.00 Z',
      fill: 'url(#gicon-torus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.80 12.00 A 3.20 3.20 0 1 1 15.20 12.00 A 3.20 3.20 0 1 1 8.80 12.00 Z',
      fill: 'url(#gicon-torus-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
