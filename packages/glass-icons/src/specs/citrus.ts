import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'citrus',
  name: 'Citrus',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-citrus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-citrus-glass-out',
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
      id: 'gicon-citrus-glass-in',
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
      id: 'gicon-citrus-glass-b0',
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
      id: 'gicon-citrus-glass-g0',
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
      id: 'gicon-citrus-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.95,
      x2: 0,
      y2: 13.93,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-citrus-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-citrus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
          fill: 'url(#gicon-citrus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-citrus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-citrus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
              fill: 'url(#gicon-citrus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.95 12.00 A 8.05 8.05 0 1 1 20.05 12.00 A 8.05 8.05 0 1 1 3.95 12.00 Z',
      fill: 'url(#gicon-citrus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.95 12.00 A 8.05 8.05 0 1 1 20.05 12.00 A 8.05 8.05 0 1 1 3.95 12.00 Z M 4.70 12.00 A 7.30 7.30 0 1 0 19.30 12.00 A 7.30 7.30 0 1 0 4.70 12.00 Z',
      fill: 'url(#gicon-citrus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.65 12.00 A 1.35 1.35 0 1 1 13.35 12.00 A 1.35 1.35 0 1 1 10.65 12.00 Z M 12.00 11.35 L 17.80 11.35 A 0.65 0.65 0 0 1 17.80 12.65 L 12.00 12.65 A 0.65 0.65 0 0 1 12.00 11.35 Z M 12.56 11.68 L 15.46 16.70 A 0.65 0.65 0 0 1 14.34 17.35 L 11.44 12.32 A 0.65 0.65 0 0 1 12.56 11.68 Z M 12.56 12.32 L 9.66 17.35 A 0.65 0.65 0 0 1 8.54 16.70 L 11.44 11.68 A 0.65 0.65 0 0 1 12.56 12.32 Z M 12.00 12.65 L 6.20 12.65 A 0.65 0.65 0 0 1 6.20 11.35 L 12.00 11.35 A 0.65 0.65 0 0 1 12.00 12.65 Z M 11.44 12.33 L 8.54 7.30 A 0.65 0.65 0 0 1 9.66 6.65 L 12.56 11.67 A 0.65 0.65 0 0 1 11.44 12.33 Z M 11.44 11.68 L 14.34 6.65 A 0.65 0.65 0 0 1 15.46 7.30 L 12.56 12.32 A 0.65 0.65 0 0 1 11.44 11.68 Z',
      fill: 'url(#gicon-citrus-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
