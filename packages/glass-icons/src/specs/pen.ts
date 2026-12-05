import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pen',
  name: 'Pen',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pen-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pen-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.60 18.00 L 19.80 7.80 A 2.55 2.55 0 0 0 16.20 4.20 L 6.00 14.40 A 2.55 2.55 0 0 0 9.60 18.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pen-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.60 18.00 L 19.80 7.80 A 2.55 2.55 0 0 0 16.20 4.20 L 6.00 14.40 A 2.55 2.55 0 0 0 9.60 18.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.45,
      x2: 0,
      y2: 18.75,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.45,
      x2: 0,
      y2: 12.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pen-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pen-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.56 20.96 Q 2.80 21.20 3.04 20.44 L 4.56 15.56 Q 4.80 14.80 5.37 15.37 L 8.63 18.63 Q 9.20 19.20 8.44 19.44 Z M 10.25 18.75 L 20.45 8.55 A 2.55 2.55 0 0 0 16.85 4.95 L 6.65 15.15 A 2.55 2.55 0 0 0 10.25 18.75 Z',
          fill: 'url(#gicon-pen-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pen-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pen-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.56 20.96 Q 2.80 21.20 3.04 20.44 L 4.56 15.56 Q 4.80 14.80 5.37 15.37 L 8.63 18.63 Q 9.20 19.20 8.44 19.44 Z M 10.25 18.75 L 20.45 8.55 A 2.55 2.55 0 0 0 16.85 4.95 L 6.65 15.15 A 2.55 2.55 0 0 0 10.25 18.75 Z',
              fill: 'url(#gicon-pen-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.60 18.00 L 19.80 7.80 A 2.55 2.55 0 0 0 16.20 4.20 L 6.00 14.40 A 2.55 2.55 0 0 0 9.60 18.00 Z',
      fill: 'url(#gicon-pen-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 18.00 L 19.80 7.80 A 2.55 2.55 0 0 0 16.20 4.20 L 6.00 14.40 A 2.55 2.55 0 0 0 9.60 18.00 Z M 9.07 17.47 A 1.80 1.80 0 0 1 6.53 14.93 L 16.73 4.73 A 1.80 1.80 0 0 1 19.27 7.27 Z',
      fill: 'url(#gicon-pen-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.35 7.85 L 17.75 4.45 A 0.78 0.78 0 0 0 16.65 3.35 L 13.25 6.75 A 0.78 0.78 0 0 0 14.35 7.85 Z M 10.25 10.15 L 13.85 13.75 A 0.78 0.78 0 0 0 14.95 12.65 L 11.35 9.05 A 0.78 0.78 0 0 0 10.25 10.15 Z',
      fill: 'url(#gicon-pen-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
