import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'plus',
  name: 'Plus',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-plus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-plus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 9.40 L 19.00 9.40 A 2.60 2.60 0 0 1 21.60 12.00 L 21.60 12.00 A 2.60 2.60 0 0 1 19.00 14.60 L 5.00 14.60 A 2.60 2.60 0 0 1 2.40 12.00 L 2.40 12.00 A 2.60 2.60 0 0 1 5.00 9.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-plus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 9.40 L 19.00 9.40 A 2.60 2.60 0 0 1 21.60 12.00 L 21.60 12.00 A 2.60 2.60 0 0 1 19.00 14.60 L 5.00 14.60 A 2.60 2.60 0 0 1 2.40 12.00 L 2.40 12.00 A 2.60 2.60 0 0 1 5.00 9.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plus-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plus-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plus-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 12.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-plus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.40 L 12.00 2.40 A 2.60 2.60 0 0 1 14.60 5.00 L 14.60 19.00 A 2.60 2.60 0 0 1 12.00 21.60 L 12.00 21.60 A 2.60 2.60 0 0 1 9.40 19.00 L 9.40 5.00 A 2.60 2.60 0 0 1 12.00 2.40 Z',
          fill: 'url(#gicon-plus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-plus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.00 2.40 L 12.00 2.40 A 2.60 2.60 0 0 1 14.60 5.00 L 14.60 19.00 A 2.60 2.60 0 0 1 12.00 21.60 L 12.00 21.60 A 2.60 2.60 0 0 1 9.40 19.00 L 9.40 5.00 A 2.60 2.60 0 0 1 12.00 2.40 Z',
              fill: 'url(#gicon-plus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 9.40 L 19.00 9.40 A 2.60 2.60 0 0 1 21.60 12.00 L 21.60 12.00 A 2.60 2.60 0 0 1 19.00 14.60 L 5.00 14.60 A 2.60 2.60 0 0 1 2.40 12.00 L 2.40 12.00 A 2.60 2.60 0 0 1 5.00 9.40 Z',
      fill: 'url(#gicon-plus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 9.40 L 19.00 9.40 A 2.60 2.60 0 0 1 21.60 12.00 L 21.60 12.00 A 2.60 2.60 0 0 1 19.00 14.60 L 5.00 14.60 A 2.60 2.60 0 0 1 2.40 12.00 L 2.40 12.00 A 2.60 2.60 0 0 1 5.00 9.40 Z M 5.00 10.15 A 1.85 1.85 0 0 0 3.15 12.00 L 3.15 12.00 A 1.85 1.85 0 0 0 5.00 13.85 L 19.00 13.85 A 1.85 1.85 0 0 0 20.85 12.00 L 20.85 12.00 A 1.85 1.85 0 0 0 19.00 10.15 Z',
      fill: 'url(#gicon-plus-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
