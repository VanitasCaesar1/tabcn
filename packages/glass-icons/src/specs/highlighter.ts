import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'highlighter',
  name: 'Highlighter',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-highlighter-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-highlighter-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.29 17.89 L 19.89 8.29 A 2.95 2.95 0 0 0 15.71 4.11 L 6.11 13.71 A 2.95 2.95 0 0 0 10.29 17.89 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-highlighter-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.29 17.89 L 19.89 8.29 A 2.95 2.95 0 0 0 15.71 4.11 L 6.11 13.71 A 2.95 2.95 0 0 0 10.29 17.89 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-highlighter-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-highlighter-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.25,
      x2: 0,
      y2: 18.75,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-highlighter-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.25,
      x2: 0,
      y2: 12.86,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-highlighter-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.15,
      x2: 0,
      y2: 11.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-highlighter-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.39 21.13 Q 2.60 21.00 2.88 20.25 L 4.36 16.26 Q 4.60 15.60 5.09 16.09 L 7.91 18.91 Q 8.40 19.40 7.80 19.75 L 5.78 20.94 Q 5.00 21.40 4.11 21.25 Z M 10.99 18.59 L 20.59 8.99 A 2.95 2.95 0 0 0 16.41 4.81 L 6.81 14.41 A 2.95 2.95 0 0 0 10.99 18.59 Z',
          fill: 'url(#gicon-highlighter-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-highlighter-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-highlighter-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.39 21.13 Q 2.60 21.00 2.88 20.25 L 4.36 16.26 Q 4.60 15.60 5.09 16.09 L 7.91 18.91 Q 8.40 19.40 7.80 19.75 L 5.78 20.94 Q 5.00 21.40 4.11 21.25 Z M 10.99 18.59 L 20.59 8.99 A 2.95 2.95 0 0 0 16.41 4.81 L 6.81 14.41 A 2.95 2.95 0 0 0 10.99 18.59 Z',
              fill: 'url(#gicon-highlighter-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.29 17.89 L 19.89 8.29 A 2.95 2.95 0 0 0 15.71 4.11 L 6.11 13.71 A 2.95 2.95 0 0 0 10.29 17.89 Z',
      fill: 'url(#gicon-highlighter-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.29 17.89 L 19.89 8.29 A 2.95 2.95 0 0 0 15.71 4.11 L 6.11 13.71 A 2.95 2.95 0 0 0 10.29 17.89 Z M 9.76 17.36 A 2.20 2.20 0 0 1 6.64 14.24 L 16.24 4.64 A 2.20 2.20 0 0 1 19.36 7.76 Z',
      fill: 'url(#gicon-highlighter-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.00 7.60 L 16.40 11.00 A 0.85 0.85 0 0 0 17.60 9.80 L 14.20 6.40 A 0.85 0.85 0 0 0 13.00 7.60 Z',
      fill: 'url(#gicon-highlighter-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
