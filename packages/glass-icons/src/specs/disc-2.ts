import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'disc-2',
  name: 'Disc 2',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-disc-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-disc-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z M 9.50 12.00 A 2.50 2.50 0 1 0 14.50 12.00 A 2.50 2.50 0 1 0 9.50 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-disc-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z M 9.50 12.00 A 2.50 2.50 0 1 0 14.50 12.00 A 2.50 2.50 0 1 0 9.50 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-disc-2-glass-b0',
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
      id: 'gicon-disc-2-glass-g0',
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
      id: 'gicon-disc-2-glass-r0',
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
      id: 'gicon-disc-2-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-disc-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 12.70 A 9.20 9.20 0 1 1 21.80 12.70 A 9.20 9.20 0 1 1 3.40 12.70 Z',
          fill: 'url(#gicon-disc-2-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-disc-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-disc-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 12.70 A 9.20 9.20 0 1 1 21.80 12.70 A 9.20 9.20 0 1 1 3.40 12.70 Z',
              fill: 'url(#gicon-disc-2-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z M 9.50 12.00 A 2.50 2.50 0 1 0 14.50 12.00 A 2.50 2.50 0 1 0 9.50 12.00 Z',
      fill: 'url(#gicon-disc-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z M 3.60 12.00 A 8.40 8.40 0 1 0 20.40 12.00 A 8.40 8.40 0 1 0 3.60 12.00 Z',
      fill: 'url(#gicon-disc-2-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.00 12.00 A 3.00 3.00 0 1 1 15.00 12.00 A 3.00 3.00 0 1 1 9.00 12.00 Z',
      fill: 'url(#gicon-disc-2-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
