import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tags',
  name: 'Tags',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tags-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tags-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 8.00 Q 3.00 5.60 5.40 5.60 L 8.40 5.60 Q 10.20 5.60 11.47 6.87 L 16.97 12.37 Q 18.60 14.00 16.97 15.63 L 13.03 19.57 Q 11.40 21.20 9.77 19.57 L 4.27 14.07 Q 3.00 12.80 3.00 11.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tags-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 8.00 Q 3.00 5.60 5.40 5.60 L 8.40 5.60 Q 10.20 5.60 11.47 6.87 L 16.97 12.37 Q 18.60 14.00 16.97 15.63 L 13.03 19.57 Q 11.40 21.20 9.77 19.57 L 4.27 14.07 Q 3.00 12.80 3.00 11.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tags-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tags-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tags-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 15.27,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tags-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.45,
      x2: 0,
      y2: 11.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tags-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.20 5.20 Q 8.20 3.00 10.40 3.00 L 12.60 3.00 Q 14.40 3.00 15.67 4.27 L 20.04 8.64 Q 21.60 10.20 20.04 11.76 L 16.96 14.84 Q 15.40 16.40 13.84 14.84 L 9.47 10.47 Q 8.20 9.20 8.20 7.40 Z',
          fill: 'url(#gicon-tags-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tags-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tags-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.20 5.20 Q 8.20 3.00 10.40 3.00 L 12.60 3.00 Q 14.40 3.00 15.67 4.27 L 20.04 8.64 Q 21.60 10.20 20.04 11.76 L 16.96 14.84 Q 15.40 16.40 13.84 14.84 L 9.47 10.47 Q 8.20 9.20 8.20 7.40 Z',
              fill: 'url(#gicon-tags-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 8.00 Q 3.00 5.60 5.40 5.60 L 8.40 5.60 Q 10.20 5.60 11.47 6.87 L 16.97 12.37 Q 18.60 14.00 16.97 15.63 L 13.03 19.57 Q 11.40 21.20 9.77 19.57 L 4.27 14.07 Q 3.00 12.80 3.00 11.00 Z',
      fill: 'url(#gicon-tags-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 8.00 Q 3.00 5.60 5.40 5.60 L 8.40 5.60 Q 10.20 5.60 11.47 6.87 L 16.97 12.37 Q 18.60 14.00 16.97 15.63 L 13.03 19.57 Q 11.40 21.20 9.77 19.57 L 4.27 14.07 Q 3.00 12.80 3.00 11.00 Z M 3.75 11.21 Q 3.75 12.49 4.65 13.39 L 10.14 18.88 Q 11.40 20.14 12.66 18.88 L 16.28 15.26 Q 17.54 14.00 16.28 12.74 L 10.79 7.25 Q 9.89 6.35 8.61 6.35 L 5.62 6.35 Q 3.75 6.35 3.75 8.22 Z',
      fill: 'url(#gicon-tags-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.85 10.00 A 1.55 1.55 0 1 1 8.95 10.00 A 1.55 1.55 0 1 1 5.85 10.00 Z',
      fill: 'url(#gicon-tags-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
