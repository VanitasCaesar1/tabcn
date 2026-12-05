import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'archive',
  name: 'Archive',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-archive-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-archive-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.50 8.20 L 17.50 8.20 A 3.00 3.00 0 0 1 20.50 11.20 L 20.50 17.60 A 3.00 3.00 0 0 1 17.50 20.60 L 6.50 20.60 A 3.00 3.00 0 0 1 3.50 17.60 L 3.50 11.20 A 3.00 3.00 0 0 1 6.50 8.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-archive-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.50 8.20 L 17.50 8.20 A 3.00 3.00 0 0 1 20.50 11.20 L 20.50 17.60 A 3.00 3.00 0 0 1 17.50 20.60 L 6.50 20.60 A 3.00 3.00 0 0 1 3.50 17.60 L 3.50 11.20 A 3.00 3.00 0 0 1 6.50 8.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 7.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 9.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 15.89,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 14.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-archive-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.00 3.60 L 20.00 3.60 A 1.80 1.80 0 0 1 21.80 5.40 L 21.80 6.00 A 1.80 1.80 0 0 1 20.00 7.80 L 4.00 7.80 A 1.80 1.80 0 0 1 2.20 6.00 L 2.20 5.40 A 1.80 1.80 0 0 1 4.00 3.60 Z',
          fill: 'url(#gicon-archive-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-archive-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 6.60 L 18.60 6.60 A 1.00 1.00 0 0 1 19.60 7.60 L 19.60 8.80 A 1.00 1.00 0 0 1 18.60 9.80 L 5.40 9.80 A 1.00 1.00 0 0 1 4.40 8.80 L 4.40 7.60 A 1.00 1.00 0 0 1 5.40 6.60 Z',
          fill: 'url(#gicon-archive-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-archive-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-archive-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.00 3.60 L 20.00 3.60 A 1.80 1.80 0 0 1 21.80 5.40 L 21.80 6.00 A 1.80 1.80 0 0 1 20.00 7.80 L 4.00 7.80 A 1.80 1.80 0 0 1 2.20 6.00 L 2.20 5.40 A 1.80 1.80 0 0 1 4.00 3.60 Z',
              fill: 'url(#gicon-archive-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 5.40 6.60 L 18.60 6.60 A 1.00 1.00 0 0 1 19.60 7.60 L 19.60 8.80 A 1.00 1.00 0 0 1 18.60 9.80 L 5.40 9.80 A 1.00 1.00 0 0 1 4.40 8.80 L 4.40 7.60 A 1.00 1.00 0 0 1 5.40 6.60 Z',
              fill: 'url(#gicon-archive-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.50 8.20 L 17.50 8.20 A 3.00 3.00 0 0 1 20.50 11.20 L 20.50 17.60 A 3.00 3.00 0 0 1 17.50 20.60 L 6.50 20.60 A 3.00 3.00 0 0 1 3.50 17.60 L 3.50 11.20 A 3.00 3.00 0 0 1 6.50 8.20 Z',
      fill: 'url(#gicon-archive-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.50 8.20 L 17.50 8.20 A 3.00 3.00 0 0 1 20.50 11.20 L 20.50 17.60 A 3.00 3.00 0 0 1 17.50 20.60 L 6.50 20.60 A 3.00 3.00 0 0 1 3.50 17.60 L 3.50 11.20 A 3.00 3.00 0 0 1 6.50 8.20 Z M 6.50 8.95 A 2.25 2.25 0 0 0 4.25 11.20 L 4.25 17.60 A 2.25 2.25 0 0 0 6.50 19.85 L 17.50 19.85 A 2.25 2.25 0 0 0 19.75 17.60 L 19.75 11.20 A 2.25 2.25 0 0 0 17.50 8.95 Z',
      fill: 'url(#gicon-archive-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.65 12.40 L 14.35 12.40 A 0.85 0.85 0 0 1 15.20 13.25 L 15.20 13.25 A 0.85 0.85 0 0 1 14.35 14.10 L 9.65 14.10 A 0.85 0.85 0 0 1 8.80 13.25 L 8.80 13.25 A 0.85 0.85 0 0 1 9.65 12.40 Z',
      fill: 'url(#gicon-archive-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
