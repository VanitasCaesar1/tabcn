import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'message-check',
  name: 'Message check',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-message-check-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-message-check-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.40 6.60 Q 3.40 3.40 6.60 3.40 L 17.40 3.40 Q 20.60 3.40 20.60 6.60 L 20.60 14.40 Q 20.60 17.60 17.40 17.60 L 9.80 17.60 Q 8.60 17.60 7.61 18.28 L 4.39 20.52 Q 3.40 21.20 3.40 20.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-message-check-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.40 6.60 Q 3.40 3.40 6.60 3.40 L 17.40 3.40 Q 20.60 3.40 20.60 6.60 L 20.60 14.40 Q 20.60 17.60 17.40 17.60 L 9.80 17.60 Q 8.60 17.60 7.61 18.28 L 4.39 20.52 Q 3.40 21.20 3.40 20.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-check-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-check-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-check-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-check-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-message-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.30 7.50 Q 4.30 4.30 7.50 4.30 L 18.30 4.30 Q 21.50 4.30 21.50 7.50 L 21.50 15.30 Q 21.50 18.50 18.30 18.50 L 10.70 18.50 Q 9.50 18.50 8.51 19.18 L 5.29 21.42 Q 4.30 22.10 4.30 20.90 Z',
          fill: 'url(#gicon-message-check-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-message-check-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-message-check-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.30 7.50 Q 4.30 4.30 7.50 4.30 L 18.30 4.30 Q 21.50 4.30 21.50 7.50 L 21.50 15.30 Q 21.50 18.50 18.30 18.50 L 10.70 18.50 Q 9.50 18.50 8.51 19.18 L 5.29 21.42 Q 4.30 22.10 4.30 20.90 Z',
              fill: 'url(#gicon-message-check-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.40 6.60 Q 3.40 3.40 6.60 3.40 L 17.40 3.40 Q 20.60 3.40 20.60 6.60 L 20.60 14.40 Q 20.60 17.60 17.40 17.60 L 9.80 17.60 Q 8.60 17.60 7.61 18.28 L 4.39 20.52 Q 3.40 21.20 3.40 20.00 Z',
      fill: 'url(#gicon-message-check-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.40 6.60 Q 3.40 3.40 6.60 3.40 L 17.40 3.40 Q 20.60 3.40 20.60 6.60 L 20.60 14.40 Q 20.60 17.60 17.40 17.60 L 9.80 17.60 Q 8.60 17.60 7.61 18.28 L 4.39 20.52 Q 3.40 21.20 3.40 20.00 Z M 4.15 19.09 Q 4.15 19.77 4.70 19.38 L 7.81 17.23 Q 8.37 16.85 9.04 16.85 L 17.18 16.85 Q 19.85 16.85 19.85 14.18 L 19.85 6.83 Q 19.85 4.15 17.18 4.15 L 6.83 4.15 Q 4.15 4.15 4.15 6.83 Z',
      fill: 'url(#gicon-message-check-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.65 10.14 L 11.23 11.72 L 14.46 8.18 A 0.78 0.78 0 0 1 15.61 9.23 L 11.75 13.45 Q 11.28 13.97 10.78 13.48 L 8.54 11.24 A 0.78 0.78 0 0 1 9.65 10.14 Z',
      fill: 'url(#gicon-message-check-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
