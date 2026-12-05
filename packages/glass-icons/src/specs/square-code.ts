import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'square-code',
  name: 'Square code',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-square-code-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-square-code-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-square-code-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-code-glass-b0',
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
      id: 'gicon-square-code-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-code-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-code-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 15.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-square-code-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.80 2.40 L 17.20 2.40 A 4.40 4.40 0 0 1 21.60 6.80 L 21.60 17.20 A 4.40 4.40 0 0 1 17.20 21.60 L 6.80 21.60 A 4.40 4.40 0 0 1 2.40 17.20 L 2.40 6.80 A 4.40 4.40 0 0 1 6.80 2.40 Z',
          fill: 'url(#gicon-square-code-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-square-code-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-square-code-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.80 2.40 L 17.20 2.40 A 4.40 4.40 0 0 1 21.60 6.80 L 21.60 17.20 A 4.40 4.40 0 0 1 17.20 21.60 L 6.80 21.60 A 4.40 4.40 0 0 1 2.40 17.20 L 2.40 6.80 A 4.40 4.40 0 0 1 6.80 2.40 Z',
              fill: 'url(#gicon-square-code-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
      fill: 'url(#gicon-square-code-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z M 7.30 4.75 A 2.55 2.55 0 0 0 4.75 7.30 L 4.75 16.70 A 2.55 2.55 0 0 0 7.30 19.25 L 16.70 19.25 A 2.55 2.55 0 0 0 19.25 16.70 L 19.25 7.30 A 2.55 2.55 0 0 0 16.70 4.75 Z',
      fill: 'url(#gicon-square-code-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.54 9.99 L 8.38 12.00 L 10.54 14.01 A 0.80 0.80 0 0 1 9.46 15.19 L 6.02 12.00 L 9.46 8.81 A 0.80 0.80 0 0 1 10.54 9.99 Z M 14.54 8.81 L 17.98 12.00 L 14.54 15.19 A 0.80 0.80 0 0 1 13.46 14.01 L 15.62 12.00 L 13.46 9.99 A 0.80 0.80 0 0 1 14.54 8.81 Z',
      fill: 'url(#gicon-square-code-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
