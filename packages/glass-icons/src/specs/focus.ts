import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'focus',
  name: 'Focus',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-focus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-focus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.10 12.00 A 3.90 3.90 0 1 1 15.90 12.00 A 3.90 3.90 0 1 1 8.10 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-focus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.10 12.00 A 3.90 3.90 0 1 1 15.90 12.00 A 3.90 3.90 0 1 1 8.10 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-focus-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-focus-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-focus-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-focus-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.1,
      x2: 0,
      y2: 15.9,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-focus-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.1,
      x2: 0,
      y2: 12.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-focus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
          fill: 'url(#gicon-focus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-focus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
          fill: 'url(#gicon-focus-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-focus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 12.60 A 3.80 3.80 0 1 1 16.40 12.60 A 3.80 3.80 0 1 1 8.80 12.60 Z',
          fill: 'url(#gicon-focus-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-focus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-focus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
              fill: 'url(#gicon-focus-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
              fill: 'url(#gicon-focus-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 8.80 12.60 A 3.80 3.80 0 1 1 16.40 12.60 A 3.80 3.80 0 1 1 8.80 12.60 Z',
              fill: 'url(#gicon-focus-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.10 12.00 A 3.90 3.90 0 1 1 15.90 12.00 A 3.90 3.90 0 1 1 8.10 12.00 Z',
      fill: 'url(#gicon-focus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.10 12.00 A 3.90 3.90 0 1 1 15.90 12.00 A 3.90 3.90 0 1 1 8.10 12.00 Z M 8.85 12.00 A 3.15 3.15 0 1 0 15.15 12.00 A 3.15 3.15 0 1 0 8.85 12.00 Z',
      fill: 'url(#gicon-focus-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
