import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tag',
  name: 'Tag',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tag-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tag-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.00 6.60 Q 4.00 4.00 6.60 4.00 L 9.60 4.00 Q 11.60 4.00 13.01 5.41 L 19.10 11.50 Q 20.80 13.20 19.10 14.90 L 14.90 19.10 Q 13.20 20.80 11.50 19.10 L 5.41 13.01 Q 4.00 11.60 4.00 9.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tag-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.00 6.60 Q 4.00 4.00 6.60 4.00 L 9.60 4.00 Q 11.60 4.00 13.01 5.41 L 19.10 11.50 Q 20.80 13.20 19.10 14.90 L 14.90 19.10 Q 13.20 20.80 11.50 19.10 L 5.41 13.01 Q 4.00 11.60 4.00 9.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tag-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.35,
      x2: 0,
      y2: 9.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tag-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tag-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 14.42,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tag-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.95,
      x2: 0,
      y2: 16.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tag-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.72 4.48 L 6.92 8.68 A 1.25 1.25 0 0 0 8.68 6.92 L 4.48 2.72 A 1.25 1.25 0 0 0 2.72 4.48 Z',
          fill: 'url(#gicon-tag-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tag-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tag-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.72 4.48 L 6.92 8.68 A 1.25 1.25 0 0 0 8.68 6.92 L 4.48 2.72 A 1.25 1.25 0 0 0 2.72 4.48 Z',
              fill: 'url(#gicon-tag-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.00 6.60 Q 4.00 4.00 6.60 4.00 L 9.60 4.00 Q 11.60 4.00 13.01 5.41 L 19.10 11.50 Q 20.80 13.20 19.10 14.90 L 14.90 19.10 Q 13.20 20.80 11.50 19.10 L 5.41 13.01 Q 4.00 11.60 4.00 9.60 Z',
      fill: 'url(#gicon-tag-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.00 6.60 Q 4.00 4.00 6.60 4.00 L 9.60 4.00 Q 11.60 4.00 13.01 5.41 L 19.10 11.50 Q 20.80 13.20 19.10 14.90 L 14.90 19.10 Q 13.20 20.80 11.50 19.10 L 5.41 13.01 Q 4.00 11.60 4.00 9.60 Z M 4.75 9.81 Q 4.75 11.29 5.79 12.33 L 11.87 18.41 Q 13.20 19.74 14.53 18.41 L 18.41 14.53 Q 19.74 13.20 18.41 11.87 L 12.33 5.79 Q 11.29 4.75 9.81 4.75 L 6.83 4.75 Q 4.75 4.75 4.75 6.83 Z',
      fill: 'url(#gicon-tag-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.95 8.60 A 1.65 1.65 0 1 1 10.25 8.60 A 1.65 1.65 0 1 1 6.95 8.60 Z M 10.82 12.78 L 14.42 16.38 A 0.82 0.82 0 0 0 15.58 15.22 L 11.98 11.62 A 0.82 0.82 0 0 0 10.82 12.78 Z',
      fill: 'url(#gicon-tag-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
