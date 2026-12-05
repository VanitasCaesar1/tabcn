import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'message-plus',
  name: 'Message plus',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-message-plus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-message-plus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 8.00 Q 2.40 4.80 5.60 4.80 L 15.60 4.80 Q 18.80 4.80 18.80 8.00 L 18.80 13.60 Q 18.80 16.80 15.60 16.80 L 9.20 16.80 Q 8.20 16.80 7.46 17.47 L 5.02 19.66 Q 4.20 20.40 4.20 19.30 L 4.20 17.80 Q 4.20 16.80 3.39 16.80 L 3.21 16.80 Q 2.40 16.80 2.40 14.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-message-plus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 8.00 Q 2.40 4.80 5.60 4.80 L 15.60 4.80 Q 18.80 4.80 18.80 8.00 L 18.80 13.60 Q 18.80 16.80 15.60 16.80 L 9.20 16.80 Q 8.20 16.80 7.46 17.47 L 5.02 19.66 Q 4.20 20.40 4.20 19.30 L 4.20 17.80 Q 4.20 16.80 3.39 16.80 L 3.21 16.80 Q 2.40 16.80 2.40 14.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-plus-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-plus-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-plus-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 14.47,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-plus-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.8,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-plus-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.05,
      x2: 0,
      y2: 19.55,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-message-plus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.80 2.60 L 17.20 2.60 A 3.40 3.40 0 0 1 20.60 6.00 L 20.60 10.60 A 3.40 3.40 0 0 1 17.20 14.00 L 9.80 14.00 A 3.40 3.40 0 0 1 6.40 10.60 L 6.40 6.00 A 3.40 3.40 0 0 1 9.80 2.60 Z',
          fill: 'url(#gicon-message-plus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-message-plus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-message-plus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.80 2.60 L 17.20 2.60 A 3.40 3.40 0 0 1 20.60 6.00 L 20.60 10.60 A 3.40 3.40 0 0 1 17.20 14.00 L 9.80 14.00 A 3.40 3.40 0 0 1 6.40 10.60 L 6.40 6.00 A 3.40 3.40 0 0 1 9.80 2.60 Z',
              fill: 'url(#gicon-message-plus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 8.00 Q 2.40 4.80 5.60 4.80 L 15.60 4.80 Q 18.80 4.80 18.80 8.00 L 18.80 13.60 Q 18.80 16.80 15.60 16.80 L 9.20 16.80 Q 8.20 16.80 7.46 17.47 L 5.02 19.66 Q 4.20 20.40 4.20 19.30 L 4.20 17.80 Q 4.20 16.80 3.39 16.80 L 3.21 16.80 Q 2.40 16.80 2.40 14.60 Z',
      fill: 'url(#gicon-message-plus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.40 8.00 Q 2.40 4.80 5.60 4.80 L 15.60 4.80 Q 18.80 4.80 18.80 8.00 L 18.80 13.60 Q 18.80 16.80 15.60 16.80 L 9.20 16.80 Q 8.20 16.80 7.46 17.47 L 5.02 19.66 Q 4.20 20.40 4.20 19.30 L 4.20 17.80 Q 4.20 16.80 3.39 16.80 L 3.21 16.80 Q 2.40 16.80 2.40 14.60 Z M 3.15 14.38 Q 3.15 16.05 3.96 16.05 L 4.47 16.05 Q 4.95 16.05 4.95 16.53 L 4.95 18.14 Q 4.95 18.72 5.38 18.33 L 7.56 16.37 Q 7.91 16.05 8.39 16.05 L 15.38 16.05 Q 18.05 16.05 18.05 13.38 L 18.05 8.22 Q 18.05 5.55 15.38 5.55 L 5.83 5.55 Q 3.15 5.55 3.15 8.22 Z',
      fill: 'url(#gicon-message-plus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.60 16.80 A 4.00 4.00 0 1 1 21.60 16.80 A 4.00 4.00 0 1 1 13.60 16.80 Z',
      fill: 'url(#gicon-message-plus-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.90 14.75 A 0.70 0.70 0 0 1 18.30 14.75 L 18.30 16.10 L 19.65 16.10 A 0.70 0.70 0 0 1 19.65 17.50 L 18.30 17.50 L 18.30 18.85 A 0.70 0.70 0 0 1 16.90 18.85 L 16.90 17.50 L 15.55 17.50 A 0.70 0.70 0 0 1 15.55 16.10 L 16.90 16.10 Z',
      fill: 'url(#gicon-message-plus-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
