import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'message-square',
  name: 'Message square',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-message-square-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-message-square-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 9.40 Q 2.40 6.20 5.60 6.20 L 15.20 6.20 Q 18.40 6.20 18.40 9.40 L 18.40 14.40 Q 18.40 17.60 15.20 17.60 L 9.20 17.60 Q 8.20 17.60 7.44 18.25 L 5.04 20.29 Q 4.20 21.00 4.20 19.90 L 4.20 18.60 Q 4.20 17.60 3.39 17.60 L 3.21 17.60 Q 2.40 17.60 2.40 15.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-message-square-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 9.40 Q 2.40 6.20 5.60 6.20 L 15.20 6.20 Q 18.40 6.20 18.40 9.40 L 18.40 14.40 Q 18.40 17.60 15.20 17.60 L 9.20 17.60 Q 8.20 17.60 7.44 18.25 L 5.04 20.29 Q 4.20 21.00 4.20 19.90 L 4.20 18.60 Q 4.20 17.60 3.39 17.60 L 3.21 17.60 Q 2.40 17.60 2.40 15.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-square-glass-b0',
      role: 'base',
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
      id: 'gicon-message-square-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-square-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 15.38,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-message-square-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.85,
      x2: 0,
      y2: 12.95,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-message-square-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.60 2.60 L 18.20 2.60 A 3.40 3.40 0 0 1 21.60 6.00 L 21.60 10.60 A 3.40 3.40 0 0 1 18.20 14.00 L 10.60 14.00 A 3.40 3.40 0 0 1 7.20 10.60 L 7.20 6.00 A 3.40 3.40 0 0 1 10.60 2.60 Z',
          fill: 'url(#gicon-message-square-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-message-square-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-message-square-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.60 2.60 L 18.20 2.60 A 3.40 3.40 0 0 1 21.60 6.00 L 21.60 10.60 A 3.40 3.40 0 0 1 18.20 14.00 L 10.60 14.00 A 3.40 3.40 0 0 1 7.20 10.60 L 7.20 6.00 A 3.40 3.40 0 0 1 10.60 2.60 Z',
              fill: 'url(#gicon-message-square-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 9.40 Q 2.40 6.20 5.60 6.20 L 15.20 6.20 Q 18.40 6.20 18.40 9.40 L 18.40 14.40 Q 18.40 17.60 15.20 17.60 L 9.20 17.60 Q 8.20 17.60 7.44 18.25 L 5.04 20.29 Q 4.20 21.00 4.20 19.90 L 4.20 18.60 Q 4.20 17.60 3.39 17.60 L 3.21 17.60 Q 2.40 17.60 2.40 15.40 Z',
      fill: 'url(#gicon-message-square-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.40 9.40 Q 2.40 6.20 5.60 6.20 L 15.20 6.20 Q 18.40 6.20 18.40 9.40 L 18.40 14.40 Q 18.40 17.60 15.20 17.60 L 9.20 17.60 Q 8.20 17.60 7.44 18.25 L 5.04 20.29 Q 4.20 21.00 4.20 19.90 L 4.20 18.60 Q 4.20 17.60 3.39 17.60 L 3.21 17.60 Q 2.40 17.60 2.40 15.40 Z M 3.15 15.18 Q 3.15 16.85 3.96 16.85 L 4.47 16.85 Q 4.95 16.85 4.95 17.33 L 4.95 18.80 Q 4.95 19.38 5.39 19.01 L 7.56 17.16 Q 7.92 16.85 8.40 16.85 L 14.97 16.85 Q 17.65 16.85 17.65 14.18 L 17.65 9.62 Q 17.65 6.95 14.97 6.95 L 5.83 6.95 Q 3.15 6.95 3.15 9.62 Z',
      fill: 'url(#gicon-message-square-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.15 11.90 A 1.05 1.05 0 1 1 8.25 11.90 A 1.05 1.05 0 1 1 6.15 11.90 Z M 9.35 11.90 A 1.05 1.05 0 1 1 11.45 11.90 A 1.05 1.05 0 1 1 9.35 11.90 Z M 12.55 11.90 A 1.05 1.05 0 1 1 14.65 11.90 A 1.05 1.05 0 1 1 12.55 11.90 Z',
      fill: 'url(#gicon-message-square-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
