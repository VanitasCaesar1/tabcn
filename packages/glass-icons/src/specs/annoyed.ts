import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'annoyed',
  name: 'Annoyed',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-annoyed-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-annoyed-glass-out',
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
      id: 'gicon-annoyed-glass-in',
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
      id: 'gicon-annoyed-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-annoyed-glass-g0',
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
      id: 'gicon-annoyed-glass-r0',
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
      id: 'gicon-annoyed-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.1,
      x2: 0,
      y2: 16.15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-annoyed-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 12.60 A 9.20 9.20 0 1 1 21.80 12.60 A 9.20 9.20 0 1 1 3.40 12.60 Z',
          fill: 'url(#gicon-annoyed-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-annoyed-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-annoyed-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 12.60 A 9.20 9.20 0 1 1 21.80 12.60 A 9.20 9.20 0 1 1 3.40 12.60 Z',
              fill: 'url(#gicon-annoyed-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z',
      fill: 'url(#gicon-annoyed-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z M 3.55 12.00 A 8.45 8.45 0 1 0 20.45 12.00 A 8.45 8.45 0 1 0 3.55 12.00 Z',
      fill: 'url(#gicon-annoyed-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.12 9.10 L 9.88 9.10 A 0.72 0.72 0 0 1 10.60 9.82 L 10.60 9.83 A 0.72 0.72 0 0 1 9.88 10.55 L 8.12 10.55 A 0.72 0.72 0 0 1 7.40 9.83 L 7.40 9.82 A 0.72 0.72 0 0 1 8.12 9.10 Z M 14.12 9.10 L 15.88 9.10 A 0.72 0.72 0 0 1 16.60 9.82 L 16.60 9.83 A 0.72 0.72 0 0 1 15.88 10.55 L 14.12 10.55 A 0.72 0.72 0 0 1 13.40 9.83 L 13.40 9.82 A 0.72 0.72 0 0 1 14.12 9.10 Z M 8.95 14.60 L 15.05 14.60 A 0.75 0.75 0 0 1 15.80 15.35 L 15.80 15.40 A 0.75 0.75 0 0 1 15.05 16.15 L 8.95 16.15 A 0.75 0.75 0 0 1 8.20 15.40 L 8.20 15.35 A 0.75 0.75 0 0 1 8.95 14.60 Z',
      fill: 'url(#gicon-annoyed-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
