import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'flip-vertical',
  name: 'Flip vertical',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-flip-vertical-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-flip-vertical-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.93 20.35 Q 6.00 21.40 7.40 21.40 L 16.60 21.40 Q 18.00 21.40 17.07 20.35 L 12.86 15.57 Q 12.00 14.60 11.14 15.57 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-flip-vertical-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.93 20.35 Q 6.00 21.40 7.40 21.40 L 16.60 21.40 Q 18.00 21.40 17.07 20.35 L 12.86 15.57 Q 12.00 14.60 11.14 15.57 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-vertical-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.1,
      x2: 0,
      y2: 12.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-vertical-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 9.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-vertical-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-vertical-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flip-vertical-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.6,
      x2: 0,
      y2: 18.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-flip-vertical-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.20 12.90 L 5.60 12.90 A 0.90 0.90 0 0 0 5.60 11.10 L 3.20 11.10 A 0.90 0.90 0 0 0 3.20 12.90 Z M 8.60 12.90 L 15.40 12.90 A 0.90 0.90 0 0 0 15.40 11.10 L 8.60 11.10 A 0.90 0.90 0 0 0 8.60 12.90 Z M 18.40 12.90 L 20.80 12.90 A 0.90 0.90 0 0 0 20.80 11.10 L 18.40 11.10 A 0.90 0.90 0 0 0 18.40 12.90 Z',
          fill: 'url(#gicon-flip-vertical-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flip-vertical-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.93 3.65 Q 6.00 2.60 7.40 2.60 L 16.60 2.60 Q 18.00 2.60 17.07 3.65 L 12.86 8.43 Q 12.00 9.40 11.14 8.43 Z',
          fill: 'url(#gicon-flip-vertical-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flip-vertical-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.53 20.95 Q 6.60 22.00 8.00 22.00 L 17.20 22.00 Q 18.60 22.00 17.67 20.95 L 13.46 16.17 Q 12.60 15.20 11.74 16.17 Z',
          fill: 'url(#gicon-flip-vertical-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flip-vertical-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-flip-vertical-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.20 12.90 L 5.60 12.90 A 0.90 0.90 0 0 0 5.60 11.10 L 3.20 11.10 A 0.90 0.90 0 0 0 3.20 12.90 Z M 8.60 12.90 L 15.40 12.90 A 0.90 0.90 0 0 0 15.40 11.10 L 8.60 11.10 A 0.90 0.90 0 0 0 8.60 12.90 Z M 18.40 12.90 L 20.80 12.90 A 0.90 0.90 0 0 0 20.80 11.10 L 18.40 11.10 A 0.90 0.90 0 0 0 18.40 12.90 Z',
              fill: 'url(#gicon-flip-vertical-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 6.93 3.65 Q 6.00 2.60 7.40 2.60 L 16.60 2.60 Q 18.00 2.60 17.07 3.65 L 12.86 8.43 Q 12.00 9.40 11.14 8.43 Z',
              fill: 'url(#gicon-flip-vertical-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.53 20.95 Q 6.60 22.00 8.00 22.00 L 17.20 22.00 Q 18.60 22.00 17.67 20.95 L 13.46 16.17 Q 12.60 15.20 11.74 16.17 Z',
              fill: 'url(#gicon-flip-vertical-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.93 20.35 Q 6.00 21.40 7.40 21.40 L 16.60 21.40 Q 18.00 21.40 17.07 20.35 L 12.86 15.57 Q 12.00 14.60 11.14 15.57 Z',
      fill: 'url(#gicon-flip-vertical-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.93 20.35 Q 6.00 21.40 7.40 21.40 L 16.60 21.40 Q 18.00 21.40 17.07 20.35 L 12.86 15.57 Q 12.00 14.60 11.14 15.57 Z M 11.49 16.31 Q 12.00 15.73 12.51 16.31 L 15.76 19.99 Q 16.34 20.65 15.46 20.65 L 8.54 20.65 Q 7.66 20.65 8.24 19.99 Z',
      fill: 'url(#gicon-flip-vertical-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
