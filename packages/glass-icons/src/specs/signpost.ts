import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'signpost',
  name: 'Signpost',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-signpost-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-signpost-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.31 6.91 Q 2.60 6.20 3.31 5.49 L 4.42 4.38 Q 5.20 3.60 6.30 3.60 L 17.40 3.60 Q 18.80 3.60 18.80 5.00 L 18.80 7.40 Q 18.80 8.80 17.40 8.80 L 6.30 8.80 Q 5.20 8.80 4.42 8.02 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-signpost-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.31 6.91 Q 2.60 6.20 3.31 5.49 L 4.42 4.38 Q 5.20 3.60 6.30 3.60 L 17.40 3.60 Q 18.80 3.60 18.80 5.00 L 18.80 7.40 Q 18.80 8.80 17.40 8.80 L 6.30 8.80 Q 5.20 8.80 4.42 8.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signpost-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signpost-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signpost-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 8.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signpost-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 6.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-signpost-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.20 L 12.00 2.20 A 1.40 1.40 0 0 1 13.40 3.60 L 13.40 20.40 A 1.40 1.40 0 0 1 12.00 21.80 L 12.00 21.80 A 1.40 1.40 0 0 1 10.60 20.40 L 10.60 3.60 A 1.40 1.40 0 0 1 12.00 2.20 Z',
          fill: 'url(#gicon-signpost-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-signpost-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 20.69 14.31 Q 21.40 13.60 20.69 12.89 L 19.58 11.78 Q 18.80 11.00 17.70 11.00 L 6.60 11.00 Q 5.20 11.00 5.20 12.40 L 5.20 14.80 Q 5.20 16.20 6.60 16.20 L 17.70 16.20 Q 18.80 16.20 19.58 15.42 Z',
          fill: 'url(#gicon-signpost-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-signpost-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-signpost-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.00 2.20 L 12.00 2.20 A 1.40 1.40 0 0 1 13.40 3.60 L 13.40 20.40 A 1.40 1.40 0 0 1 12.00 21.80 L 12.00 21.80 A 1.40 1.40 0 0 1 10.60 20.40 L 10.60 3.60 A 1.40 1.40 0 0 1 12.00 2.20 Z',
              fill: 'url(#gicon-signpost-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 20.69 14.31 Q 21.40 13.60 20.69 12.89 L 19.58 11.78 Q 18.80 11.00 17.70 11.00 L 6.60 11.00 Q 5.20 11.00 5.20 12.40 L 5.20 14.80 Q 5.20 16.20 6.60 16.20 L 17.70 16.20 Q 18.80 16.20 19.58 15.42 Z',
              fill: 'url(#gicon-signpost-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.31 6.91 Q 2.60 6.20 3.31 5.49 L 4.42 4.38 Q 5.20 3.60 6.30 3.60 L 17.40 3.60 Q 18.80 3.60 18.80 5.00 L 18.80 7.40 Q 18.80 8.80 17.40 8.80 L 6.30 8.80 Q 5.20 8.80 4.42 8.02 Z',
      fill: 'url(#gicon-signpost-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.31 6.91 Q 2.60 6.20 3.31 5.49 L 4.42 4.38 Q 5.20 3.60 6.30 3.60 L 17.40 3.60 Q 18.80 3.60 18.80 5.00 L 18.80 7.40 Q 18.80 8.80 17.40 8.80 L 6.30 8.80 Q 5.20 8.80 4.42 8.02 Z M 5.10 7.64 Q 5.51 8.05 6.09 8.05 L 17.18 8.05 Q 18.05 8.05 18.05 7.18 L 18.05 5.22 Q 18.05 4.35 17.18 4.35 L 6.09 4.35 Q 5.51 4.35 5.10 4.76 L 4.00 5.86 Q 3.66 6.20 4.00 6.54 Z',
      fill: 'url(#gicon-signpost-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
