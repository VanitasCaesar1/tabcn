import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'circle',
  name: 'Circle',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-circle-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-circle-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.95 12.00 A 8.05 8.05 0 1 1 20.05 12.00 A 8.05 8.05 0 1 1 3.95 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-circle-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.95 12.00 A 8.05 8.05 0 1 1 20.05 12.00 A 8.05 8.05 0 1 1 3.95 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.35,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.95,
      x2: 0,
      y2: 20.05,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.95,
      x2: 0,
      y2: 13.93,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-circle-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
          fill: 'url(#gicon-circle-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-circle-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-circle-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
              fill: 'url(#gicon-circle-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.95 12.00 A 8.05 8.05 0 1 1 20.05 12.00 A 8.05 8.05 0 1 1 3.95 12.00 Z',
      fill: 'url(#gicon-circle-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.95 12.00 A 8.05 8.05 0 1 1 20.05 12.00 A 8.05 8.05 0 1 1 3.95 12.00 Z M 4.70 12.00 A 7.30 7.30 0 1 0 19.30 12.00 A 7.30 7.30 0 1 0 4.70 12.00 Z',
      fill: 'url(#gicon-circle-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
