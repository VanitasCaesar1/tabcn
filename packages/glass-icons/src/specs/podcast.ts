import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'podcast',
  name: 'Podcast',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-podcast-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-podcast-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.74 14.99 A 9.35 9.35 0 1 1 20.26 14.99 A 1.35 1.35 0 0 1 17.87 13.72 A 6.65 6.65 0 1 0 6.13 13.72 A 1.35 1.35 0 0 1 3.74 14.99 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-podcast-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.74 14.99 A 9.35 9.35 0 1 1 20.26 14.99 A 1.35 1.35 0 0 1 17.87 13.72 A 6.65 6.65 0 1 0 6.13 13.72 A 1.35 1.35 0 0 1 3.74 14.99 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-podcast-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.7,
      x2: 0,
      y2: 17.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-podcast-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.25,
      x2: 0,
      y2: 14.99,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-podcast-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.25,
      x2: 0,
      y2: 9.77,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-podcast-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.45,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-podcast-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.61 13.11 A 5.95 5.95 0 1 1 17.39 13.11 A 1.05 1.05 0 0 1 15.49 12.23 A 3.85 3.85 0 1 0 8.51 12.23 A 1.05 1.05 0 0 1 6.61 13.11 Z',
          fill: 'url(#gicon-podcast-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-podcast-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-podcast-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.61 13.11 A 5.95 5.95 0 1 1 17.39 13.11 A 1.05 1.05 0 0 1 15.49 12.23 A 3.85 3.85 0 1 0 8.51 12.23 A 1.05 1.05 0 0 1 6.61 13.11 Z',
              fill: 'url(#gicon-podcast-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.74 14.99 A 9.35 9.35 0 1 1 20.26 14.99 A 1.35 1.35 0 0 1 17.87 13.72 A 6.65 6.65 0 1 0 6.13 13.72 A 1.35 1.35 0 0 1 3.74 14.99 Z',
      fill: 'url(#gicon-podcast-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.74 14.99 A 9.35 9.35 0 1 1 20.26 14.99 A 1.35 1.35 0 0 1 17.87 13.72 A 6.65 6.65 0 1 0 6.13 13.72 A 1.35 1.35 0 0 1 3.74 14.99 Z M 4.41 14.64 A 0.60 0.60 0 0 0 5.47 14.07 A 7.40 7.40 0 1 1 18.53 14.07 A 0.60 0.60 0 0 0 19.59 14.64 A 8.60 8.60 0 1 0 4.41 14.64 Z',
      fill: 'url(#gicon-podcast-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.58 14.98 Q 12.00 13.80 12.42 14.98 L 13.98 19.42 Q 14.40 20.60 13.15 20.60 L 10.85 20.60 Q 9.60 20.60 10.02 19.42 Z M 9.85 10.60 A 2.15 2.15 0 1 1 14.15 10.60 A 2.15 2.15 0 1 1 9.85 10.60 Z',
      fill: 'url(#gicon-podcast-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
