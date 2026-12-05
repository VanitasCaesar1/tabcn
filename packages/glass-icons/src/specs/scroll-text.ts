import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'scroll-text',
  name: 'Scroll text',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-scroll-text-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-scroll-text-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.60 5.60 Q 4.60 4.00 6.20 4.00 L 16.20 4.00 Q 17.80 4.00 17.80 5.60 L 17.80 16.00 Q 17.80 17.60 16.20 17.60 L 8.00 17.60 Q 6.40 17.60 6.40 18.41 L 6.40 18.59 Q 6.40 19.40 5.59 19.40 L 5.41 19.40 Q 4.60 19.40 4.60 17.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-scroll-text-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.60 5.60 Q 4.60 4.00 6.20 4.00 L 16.20 4.00 Q 17.80 4.00 17.80 5.60 L 17.80 16.00 Q 17.80 17.60 16.20 17.60 L 8.00 17.60 Q 6.40 17.60 6.40 18.41 L 6.40 18.59 Q 6.40 19.40 5.59 19.40 L 5.41 19.40 Q 4.60 19.40 4.60 17.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scroll-text-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scroll-text-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scroll-text-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.55,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scroll-text-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 16.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-scroll-text-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.00 2.60 L 16.00 2.60 A 2.00 2.00 0 0 1 18.00 4.60 L 18.00 5.20 A 2.00 2.00 0 0 1 16.00 7.20 L 6.00 7.20 A 2.00 2.00 0 0 1 4.00 5.20 L 4.00 4.60 A 2.00 2.00 0 0 1 6.00 2.60 Z M 7.80 16.80 L 19.40 16.80 A 2.00 2.00 0 0 1 21.40 18.80 L 21.40 19.40 A 2.00 2.00 0 0 1 19.40 21.40 L 7.80 21.40 A 2.00 2.00 0 0 1 5.80 19.40 L 5.80 18.80 A 2.00 2.00 0 0 1 7.80 16.80 Z M 7.60 4.00 L 16.80 4.00 A 2.40 2.40 0 0 1 19.20 6.40 L 19.20 17.60 A 2.40 2.40 0 0 1 16.80 20.00 L 7.60 20.00 A 2.40 2.40 0 0 1 5.20 17.60 L 5.20 6.40 A 2.40 2.40 0 0 1 7.60 4.00 Z',
          fill: 'url(#gicon-scroll-text-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scroll-text-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-scroll-text-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.00 2.60 L 16.00 2.60 A 2.00 2.00 0 0 1 18.00 4.60 L 18.00 5.20 A 2.00 2.00 0 0 1 16.00 7.20 L 6.00 7.20 A 2.00 2.00 0 0 1 4.00 5.20 L 4.00 4.60 A 2.00 2.00 0 0 1 6.00 2.60 Z M 7.80 16.80 L 19.40 16.80 A 2.00 2.00 0 0 1 21.40 18.80 L 21.40 19.40 A 2.00 2.00 0 0 1 19.40 21.40 L 7.80 21.40 A 2.00 2.00 0 0 1 5.80 19.40 L 5.80 18.80 A 2.00 2.00 0 0 1 7.80 16.80 Z M 7.60 4.00 L 16.80 4.00 A 2.40 2.40 0 0 1 19.20 6.40 L 19.20 17.60 A 2.40 2.40 0 0 1 16.80 20.00 L 7.60 20.00 A 2.40 2.40 0 0 1 5.20 17.60 L 5.20 6.40 A 2.40 2.40 0 0 1 7.60 4.00 Z',
              fill: 'url(#gicon-scroll-text-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.60 5.60 Q 4.60 4.00 6.20 4.00 L 16.20 4.00 Q 17.80 4.00 17.80 5.60 L 17.80 16.00 Q 17.80 17.60 16.20 17.60 L 8.00 17.60 Q 6.40 17.60 6.40 18.41 L 6.40 18.59 Q 6.40 19.40 5.59 19.40 L 5.41 19.40 Q 4.60 19.40 4.60 17.80 Z',
      fill: 'url(#gicon-scroll-text-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.60 5.60 Q 4.60 4.00 6.20 4.00 L 16.20 4.00 Q 17.80 4.00 17.80 5.60 L 17.80 16.00 Q 17.80 17.60 16.20 17.60 L 8.00 17.60 Q 6.40 17.60 6.40 18.41 L 6.40 18.59 Q 6.40 19.40 5.59 19.40 L 5.41 19.40 Q 4.60 19.40 4.60 17.80 Z M 5.35 17.57 Q 5.35 18.65 5.49 18.65 L 5.51 18.65 Q 5.65 18.65 5.65 17.84 L 5.65 17.66 Q 5.65 16.85 6.72 16.85 L 15.98 16.85 Q 17.05 16.85 17.05 15.78 L 17.05 5.83 Q 17.05 4.75 15.98 4.75 L 6.42 4.75 Q 5.35 4.75 5.35 5.83 Z',
      fill: 'url(#gicon-scroll-text-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.60 7.80 L 14.40 7.80 A 0.80 0.80 0 0 1 15.20 8.60 L 15.20 8.60 A 0.80 0.80 0 0 1 14.40 9.40 L 8.60 9.40 A 0.80 0.80 0 0 1 7.80 8.60 L 7.80 8.60 A 0.80 0.80 0 0 1 8.60 7.80 Z M 8.60 11.40 L 14.40 11.40 A 0.80 0.80 0 0 1 15.20 12.20 L 15.20 12.20 A 0.80 0.80 0 0 1 14.40 13.00 L 8.60 13.00 A 0.80 0.80 0 0 1 7.80 12.20 L 7.80 12.20 A 0.80 0.80 0 0 1 8.60 11.40 Z M 8.60 15.00 L 12.20 15.00 A 0.80 0.80 0 0 1 13.00 15.80 L 13.00 15.80 A 0.80 0.80 0 0 1 12.20 16.60 L 8.60 16.60 A 0.80 0.80 0 0 1 7.80 15.80 L 7.80 15.80 A 0.80 0.80 0 0 1 8.60 15.00 Z',
      fill: 'url(#gicon-scroll-text-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
