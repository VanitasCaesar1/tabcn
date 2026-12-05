import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file-pen',
  name: 'File pen',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-pen-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-pen-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-file-pen-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-pen-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-pen-glass-g0',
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
      id: 'gicon-file-pen-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-pen-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 12.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-pen-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-pen-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
          fill: 'url(#gicon-file-pen-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-pen-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-pen-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
              fill: 'url(#gicon-file-pen-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
      fill: 'url(#gicon-file-pen-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z M 6.60 4.15 A 2.25 2.25 0 0 0 4.35 6.40 L 4.35 18.20 A 2.25 2.25 0 0 0 6.60 20.45 L 14.80 20.45 A 2.25 2.25 0 0 0 17.05 18.20 L 17.05 6.40 A 2.25 2.25 0 0 0 14.80 4.15 Z',
      fill: 'url(#gicon-file-pen-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.15 8.20 L 11.85 8.20 A 0.75 0.75 0 0 1 12.60 8.95 L 12.60 8.95 A 0.75 0.75 0 0 1 11.85 9.70 L 7.15 9.70 A 0.75 0.75 0 0 1 6.40 8.95 L 6.40 8.95 A 0.75 0.75 0 0 1 7.15 8.20 Z M 7.15 11.40 L 10.45 11.40 A 0.75 0.75 0 0 1 11.20 12.15 L 11.20 12.15 A 0.75 0.75 0 0 1 10.45 12.90 L 7.15 12.90 A 0.75 0.75 0 0 1 6.40 12.15 L 6.40 12.15 A 0.75 0.75 0 0 1 7.15 11.40 Z',
      fill: 'url(#gicon-file-pen-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.45 19.00 Q 12.40 19.60 12.98 19.44 L 13.73 19.24 Q 14.60 19.00 15.24 18.36 L 20.29 13.31 Q 21.00 12.60 20.29 11.89 L 19.71 11.31 Q 19.00 10.60 18.29 11.31 L 13.24 16.36 Q 12.60 17.00 12.53 17.90 Z',
      fill: 'url(#gicon-file-pen-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
