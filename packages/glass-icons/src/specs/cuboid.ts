import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cuboid',
  name: 'Cuboid',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cuboid-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cuboid-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 7.60 L 15.20 7.60 A 2.40 2.40 0 0 1 17.60 10.00 L 17.60 17.60 A 2.40 2.40 0 0 1 15.20 20.00 L 5.40 20.00 A 2.40 2.40 0 0 1 3.00 17.60 L 3.00 10.00 A 2.40 2.40 0 0 1 5.40 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cuboid-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 7.60 L 15.20 7.60 A 2.40 2.40 0 0 1 17.60 10.00 L 17.60 17.60 A 2.40 2.40 0 0 1 15.20 20.00 L 5.40 20.00 A 2.40 2.40 0 0 1 3.00 17.60 L 3.00 10.00 A 2.40 2.40 0 0 1 5.40 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cuboid-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cuboid-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cuboid-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 15.29,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cuboid-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 7.00 Q 5.40 4.80 7.60 4.80 L 18.40 4.80 Q 20.80 4.80 20.80 7.20 L 20.80 14.00 Q 20.80 16.20 19.24 17.76 L 18.76 18.24 Q 17.20 19.80 15.00 19.80 L 7.60 19.80 Q 5.40 19.80 5.40 17.60 Z',
          fill: 'url(#gicon-cuboid-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cuboid-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cuboid-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 7.00 Q 5.40 4.80 7.60 4.80 L 18.40 4.80 Q 20.80 4.80 20.80 7.20 L 20.80 14.00 Q 20.80 16.20 19.24 17.76 L 18.76 18.24 Q 17.20 19.80 15.00 19.80 L 7.60 19.80 Q 5.40 19.80 5.40 17.60 Z',
              fill: 'url(#gicon-cuboid-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 7.60 L 15.20 7.60 A 2.40 2.40 0 0 1 17.60 10.00 L 17.60 17.60 A 2.40 2.40 0 0 1 15.20 20.00 L 5.40 20.00 A 2.40 2.40 0 0 1 3.00 17.60 L 3.00 10.00 A 2.40 2.40 0 0 1 5.40 7.60 Z',
      fill: 'url(#gicon-cuboid-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 7.60 L 15.20 7.60 A 2.40 2.40 0 0 1 17.60 10.00 L 17.60 17.60 A 2.40 2.40 0 0 1 15.20 20.00 L 5.40 20.00 A 2.40 2.40 0 0 1 3.00 17.60 L 3.00 10.00 A 2.40 2.40 0 0 1 5.40 7.60 Z M 5.40 8.35 A 1.65 1.65 0 0 0 3.75 10.00 L 3.75 17.60 A 1.65 1.65 0 0 0 5.40 19.25 L 15.20 19.25 A 1.65 1.65 0 0 0 16.85 17.60 L 16.85 10.00 A 1.65 1.65 0 0 0 15.20 8.35 Z',
      fill: 'url(#gicon-cuboid-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
