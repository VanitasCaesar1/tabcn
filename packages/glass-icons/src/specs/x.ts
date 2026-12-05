import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'x',
  name: 'X',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-x-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-x-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.34 7.66 L 16.34 19.66 A 2.35 2.35 0 0 0 19.66 16.34 L 7.66 4.34 A 2.35 2.35 0 0 0 4.34 7.66 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-x-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.34 7.66 L 16.34 19.66 A 2.35 2.35 0 0 0 19.66 16.34 L 7.66 4.34 A 2.35 2.35 0 0 0 4.34 7.66 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-x-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-x-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.65,
      x2: 0,
      y2: 20.35,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-x-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.65,
      x2: 0,
      y2: 14,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-x-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.34 4.34 L 4.34 16.34 A 2.35 2.35 0 0 0 7.66 19.66 L 19.66 7.66 A 2.35 2.35 0 0 0 16.34 4.34 Z',
          fill: 'url(#gicon-x-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-x-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-x-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 16.34 4.34 L 4.34 16.34 A 2.35 2.35 0 0 0 7.66 19.66 L 19.66 7.66 A 2.35 2.35 0 0 0 16.34 4.34 Z',
              fill: 'url(#gicon-x-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.34 7.66 L 16.34 19.66 A 2.35 2.35 0 0 0 19.66 16.34 L 7.66 4.34 A 2.35 2.35 0 0 0 4.34 7.66 Z',
      fill: 'url(#gicon-x-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.34 7.66 L 16.34 19.66 A 2.35 2.35 0 0 0 19.66 16.34 L 7.66 4.34 A 2.35 2.35 0 0 0 4.34 7.66 Z M 4.87 7.13 A 1.60 1.60 0 0 1 7.13 4.87 L 19.13 16.87 A 1.60 1.60 0 0 1 16.87 19.13 Z',
      fill: 'url(#gicon-x-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
