import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'files',
  name: 'Files',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-files-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-files-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 4.40 L 14.40 4.40 A 3.00 3.00 0 0 1 17.40 7.40 L 17.40 18.80 A 3.00 3.00 0 0 1 14.40 21.80 L 6.60 21.80 A 3.00 3.00 0 0 1 3.60 18.80 L 3.60 7.40 A 3.00 3.00 0 0 1 6.60 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-files-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 4.40 L 14.40 4.40 A 3.00 3.00 0 0 1 17.40 7.40 L 17.40 18.80 A 3.00 3.00 0 0 1 14.40 21.80 L 6.60 21.80 A 3.00 3.00 0 0 1 3.60 18.80 L 3.60 7.40 A 3.00 3.00 0 0 1 6.60 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-files-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-files-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 22.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-files-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-files-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 15.19,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-files-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-files-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.60 2.20 L 17.40 2.20 A 3.00 3.00 0 0 1 20.40 5.20 L 20.40 16.60 A 3.00 3.00 0 0 1 17.40 19.60 L 9.60 19.60 A 3.00 3.00 0 0 1 6.60 16.60 L 6.60 5.20 A 3.00 3.00 0 0 1 9.60 2.20 Z',
          fill: 'url(#gicon-files-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-files-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.40 5.20 L 15.20 5.20 A 3.00 3.00 0 0 1 18.20 8.20 L 18.20 19.60 A 3.00 3.00 0 0 1 15.20 22.60 L 7.40 22.60 A 3.00 3.00 0 0 1 4.40 19.60 L 4.40 8.20 A 3.00 3.00 0 0 1 7.40 5.20 Z',
          fill: 'url(#gicon-files-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-files-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-files-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.60 2.20 L 17.40 2.20 A 3.00 3.00 0 0 1 20.40 5.20 L 20.40 16.60 A 3.00 3.00 0 0 1 17.40 19.60 L 9.60 19.60 A 3.00 3.00 0 0 1 6.60 16.60 L 6.60 5.20 A 3.00 3.00 0 0 1 9.60 2.20 Z',
              fill: 'url(#gicon-files-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.40 5.20 L 15.20 5.20 A 3.00 3.00 0 0 1 18.20 8.20 L 18.20 19.60 A 3.00 3.00 0 0 1 15.20 22.60 L 7.40 22.60 A 3.00 3.00 0 0 1 4.40 19.60 L 4.40 8.20 A 3.00 3.00 0 0 1 7.40 5.20 Z',
              fill: 'url(#gicon-files-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 4.40 L 14.40 4.40 A 3.00 3.00 0 0 1 17.40 7.40 L 17.40 18.80 A 3.00 3.00 0 0 1 14.40 21.80 L 6.60 21.80 A 3.00 3.00 0 0 1 3.60 18.80 L 3.60 7.40 A 3.00 3.00 0 0 1 6.60 4.40 Z',
      fill: 'url(#gicon-files-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 4.40 L 14.40 4.40 A 3.00 3.00 0 0 1 17.40 7.40 L 17.40 18.80 A 3.00 3.00 0 0 1 14.40 21.80 L 6.60 21.80 A 3.00 3.00 0 0 1 3.60 18.80 L 3.60 7.40 A 3.00 3.00 0 0 1 6.60 4.40 Z M 6.60 5.15 A 2.25 2.25 0 0 0 4.35 7.40 L 4.35 18.80 A 2.25 2.25 0 0 0 6.60 21.05 L 14.40 21.05 A 2.25 2.25 0 0 0 16.65 18.80 L 16.65 7.40 A 2.25 2.25 0 0 0 14.40 5.15 Z',
      fill: 'url(#gicon-files-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 9.60 L 13.40 9.60 A 0.80 0.80 0 0 1 14.20 10.40 L 14.20 10.40 A 0.80 0.80 0 0 1 13.40 11.20 L 7.60 11.20 A 0.80 0.80 0 0 1 6.80 10.40 L 6.80 10.40 A 0.80 0.80 0 0 1 7.60 9.60 Z M 7.60 13.20 L 11.40 13.20 A 0.80 0.80 0 0 1 12.20 14.00 L 12.20 14.00 A 0.80 0.80 0 0 1 11.40 14.80 L 7.60 14.80 A 0.80 0.80 0 0 1 6.80 14.00 L 6.80 14.00 A 0.80 0.80 0 0 1 7.60 13.20 Z M 7.60 16.80 L 12.40 16.80 A 0.80 0.80 0 0 1 13.20 17.60 L 13.20 17.60 A 0.80 0.80 0 0 1 12.40 18.40 L 7.60 18.40 A 0.80 0.80 0 0 1 6.80 17.60 L 6.80 17.60 A 0.80 0.80 0 0 1 7.60 16.80 Z',
      fill: 'url(#gicon-files-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
