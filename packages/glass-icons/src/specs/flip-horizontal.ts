import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'flip-horizontal',
  name: 'Flip horizontal',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-flip-horizontal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-flip-horizontal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 21.40 7.40 Q 21.40 6.00 20.35 6.93 L 15.57 11.14 Q 14.60 12.00 15.57 12.86 L 20.35 17.07 Q 21.40 18.00 21.40 16.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-flip-horizontal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 21.40 7.40 Q 21.40 6.00 20.35 6.93 L 15.57 11.14 Q 14.60 12.00 15.57 12.86 L 20.35 17.07 Q 21.40 18.00 21.40 16.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-horizontal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-horizontal-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-horizontal-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-horizontal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-horizontal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 13.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-flip-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.10 3.20 L 11.10 5.60 A 0.90 0.90 0 0 0 12.90 5.60 L 12.90 3.20 A 0.90 0.90 0 0 0 11.10 3.20 Z M 11.10 8.60 L 11.10 15.40 A 0.90 0.90 0 0 0 12.90 15.40 L 12.90 8.60 A 0.90 0.90 0 0 0 11.10 8.60 Z M 11.10 18.40 L 11.10 20.80 A 0.90 0.90 0 0 0 12.90 20.80 L 12.90 18.40 A 0.90 0.90 0 0 0 11.10 18.40 Z',
          fill: 'url(#gicon-flip-horizontal-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flip-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 7.40 Q 2.60 6.00 3.65 6.93 L 8.43 11.14 Q 9.40 12.00 8.43 12.86 L 3.65 17.07 Q 2.60 18.00 2.60 16.60 Z',
          fill: 'url(#gicon-flip-horizontal-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flip-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 22.00 8.20 Q 22.00 6.80 20.95 7.73 L 16.17 11.94 Q 15.20 12.80 16.17 13.66 L 20.95 17.87 Q 22.00 18.80 22.00 17.40 Z',
          fill: 'url(#gicon-flip-horizontal-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flip-horizontal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-flip-horizontal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.10 3.20 L 11.10 5.60 A 0.90 0.90 0 0 0 12.90 5.60 L 12.90 3.20 A 0.90 0.90 0 0 0 11.10 3.20 Z M 11.10 8.60 L 11.10 15.40 A 0.90 0.90 0 0 0 12.90 15.40 L 12.90 8.60 A 0.90 0.90 0 0 0 11.10 8.60 Z M 11.10 18.40 L 11.10 20.80 A 0.90 0.90 0 0 0 12.90 20.80 L 12.90 18.40 A 0.90 0.90 0 0 0 11.10 18.40 Z',
              fill: 'url(#gicon-flip-horizontal-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 2.60 7.40 Q 2.60 6.00 3.65 6.93 L 8.43 11.14 Q 9.40 12.00 8.43 12.86 L 3.65 17.07 Q 2.60 18.00 2.60 16.60 Z',
              fill: 'url(#gicon-flip-horizontal-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 22.00 8.20 Q 22.00 6.80 20.95 7.73 L 16.17 11.94 Q 15.20 12.80 16.17 13.66 L 20.95 17.87 Q 22.00 18.80 22.00 17.40 Z',
              fill: 'url(#gicon-flip-horizontal-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 21.40 7.40 Q 21.40 6.00 20.35 6.93 L 15.57 11.14 Q 14.60 12.00 15.57 12.86 L 20.35 17.07 Q 21.40 18.00 21.40 16.60 Z',
      fill: 'url(#gicon-flip-horizontal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 21.40 7.40 Q 21.40 6.00 20.35 6.93 L 15.57 11.14 Q 14.60 12.00 15.57 12.86 L 20.35 17.07 Q 21.40 18.00 21.40 16.60 Z M 20.65 15.46 Q 20.65 16.34 19.99 15.76 L 16.31 12.51 Q 15.73 12.00 16.31 11.49 L 19.99 8.24 Q 20.65 7.66 20.65 8.54 Z',
      fill: 'url(#gicon-flip-horizontal-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
