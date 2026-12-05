import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'messages-square',
  name: 'Messages square',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-messages-square-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-messages-square-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 9.40 Q 2.40 6.80 5.00 6.80 L 13.80 6.80 Q 16.40 6.80 16.40 9.40 L 16.40 15.40 Q 16.40 18.00 13.80 18.00 L 7.70 18.00 Q 6.60 18.00 5.73 18.67 L 3.27 20.53 Q 2.40 21.20 2.40 20.10 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-messages-square-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 9.40 Q 2.40 6.80 5.00 6.80 L 13.80 6.80 Q 16.40 6.80 16.40 9.40 L 16.40 15.40 Q 16.40 18.00 13.80 18.00 L 7.70 18.00 Q 6.60 18.00 5.73 18.67 L 3.27 20.53 Q 2.40 21.20 2.40 20.10 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-messages-square-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-messages-square-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.5,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-messages-square-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-messages-square-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 15.73,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-messages-square-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.80 5.40 Q 7.80 2.60 10.60 2.60 L 18.80 2.60 Q 21.60 2.60 21.60 5.40 L 21.60 16.20 Q 21.60 17.20 20.79 16.61 L 18.01 14.59 Q 17.20 14.00 16.20 14.00 L 10.40 14.00 Q 7.80 14.00 7.80 11.40 Z',
          fill: 'url(#gicon-messages-square-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-messages-square-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.10 10.10 Q 3.10 7.50 5.70 7.50 L 14.50 7.50 Q 17.10 7.50 17.10 10.10 L 17.10 16.10 Q 17.10 18.70 14.50 18.70 L 8.40 18.70 Q 7.30 18.70 6.43 19.37 L 3.97 21.23 Q 3.10 21.90 3.10 20.80 Z',
          fill: 'url(#gicon-messages-square-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-messages-square-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-messages-square-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.80 5.40 Q 7.80 2.60 10.60 2.60 L 18.80 2.60 Q 21.60 2.60 21.60 5.40 L 21.60 16.20 Q 21.60 17.20 20.79 16.61 L 18.01 14.59 Q 17.20 14.00 16.20 14.00 L 10.40 14.00 Q 7.80 14.00 7.80 11.40 Z',
              fill: 'url(#gicon-messages-square-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.10 10.10 Q 3.10 7.50 5.70 7.50 L 14.50 7.50 Q 17.10 7.50 17.10 10.10 L 17.10 16.10 Q 17.10 18.70 14.50 18.70 L 8.40 18.70 Q 7.30 18.70 6.43 19.37 L 3.97 21.23 Q 3.10 21.90 3.10 20.80 Z',
              fill: 'url(#gicon-messages-square-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 9.40 Q 2.40 6.80 5.00 6.80 L 13.80 6.80 Q 16.40 6.80 16.40 9.40 L 16.40 15.40 Q 16.40 18.00 13.80 18.00 L 7.70 18.00 Q 6.60 18.00 5.73 18.67 L 3.27 20.53 Q 2.40 21.20 2.40 20.10 Z',
      fill: 'url(#gicon-messages-square-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.40 9.40 Q 2.40 6.80 5.00 6.80 L 13.80 6.80 Q 16.40 6.80 16.40 9.40 L 16.40 15.40 Q 16.40 18.00 13.80 18.00 L 7.70 18.00 Q 6.60 18.00 5.73 18.67 L 3.27 20.53 Q 2.40 21.20 2.40 20.10 Z M 3.15 19.11 Q 3.15 19.69 3.61 19.34 L 5.89 17.60 Q 6.35 17.25 6.92 17.25 L 13.57 17.25 Q 15.65 17.25 15.65 15.18 L 15.65 9.62 Q 15.65 7.55 13.57 7.55 L 5.22 7.55 Q 3.15 7.55 3.15 9.62 Z',
      fill: 'url(#gicon-messages-square-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
