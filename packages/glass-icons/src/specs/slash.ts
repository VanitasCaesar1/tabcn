import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'slash',
  name: 'Slash',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-slash-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-slash-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.83 2.87 L 5.43 18.87 A 2.00 2.00 0 0 0 8.97 20.73 L 17.37 4.73 A 2.00 2.00 0 0 0 13.83 2.87 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-slash-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.83 2.87 L 5.43 18.87 A 2.00 2.00 0 0 0 8.97 20.73 L 17.37 4.73 A 2.00 2.00 0 0 0 13.83 2.87 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-slash-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 22.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-slash-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-slash-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 14.2,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-slash-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.92 3.72 L 6.52 19.72 A 1.90 1.90 0 0 0 9.88 21.48 L 18.28 5.48 A 1.90 1.90 0 0 0 14.92 3.72 Z',
          fill: 'url(#gicon-slash-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-slash-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-slash-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.92 3.72 L 6.52 19.72 A 1.90 1.90 0 0 0 9.88 21.48 L 18.28 5.48 A 1.90 1.90 0 0 0 14.92 3.72 Z',
              fill: 'url(#gicon-slash-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.83 2.87 L 5.43 18.87 A 2.00 2.00 0 0 0 8.97 20.73 L 17.37 4.73 A 2.00 2.00 0 0 0 13.83 2.87 Z',
      fill: 'url(#gicon-slash-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.83 2.87 L 5.43 18.87 A 2.00 2.00 0 0 0 8.97 20.73 L 17.37 4.73 A 2.00 2.00 0 0 0 13.83 2.87 Z M 14.49 3.22 A 1.25 1.25 0 0 1 16.71 4.38 L 8.31 20.38 A 1.25 1.25 0 0 1 6.09 19.22 Z',
      fill: 'url(#gicon-slash-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
