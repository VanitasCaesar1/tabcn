import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file-archive',
  name: 'File archive',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-archive-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-archive-glass-out',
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
      id: 'gicon-file-archive-glass-in',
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
      id: 'gicon-file-archive-glass-b0',
      role: 'base',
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
      id: 'gicon-file-archive-glass-g0',
      role: 'glass',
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
      id: 'gicon-file-archive-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-archive-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-archive-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
          fill: 'url(#gicon-file-archive-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-archive-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-archive-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
              fill: 'url(#gicon-file-archive-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
      fill: 'url(#gicon-file-archive-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z M 6.60 4.15 A 2.25 2.25 0 0 0 4.35 6.40 L 4.35 18.20 A 2.25 2.25 0 0 0 6.60 20.45 L 14.80 20.45 A 2.25 2.25 0 0 0 17.05 18.20 L 17.05 6.40 A 2.25 2.25 0 0 0 14.80 4.15 Z',
      fill: 'url(#gicon-file-archive-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.70 6.40 L 10.70 6.40 A 0.50 0.50 0 0 1 11.20 6.90 L 11.20 7.40 A 0.50 0.50 0 0 1 10.70 7.90 L 9.70 7.90 A 0.50 0.50 0 0 1 9.20 7.40 L 9.20 6.90 A 0.50 0.50 0 0 1 9.70 6.40 Z M 11.10 8.60 L 12.10 8.60 A 0.50 0.50 0 0 1 12.60 9.10 L 12.60 9.60 A 0.50 0.50 0 0 1 12.10 10.10 L 11.10 10.10 A 0.50 0.50 0 0 1 10.60 9.60 L 10.60 9.10 A 0.50 0.50 0 0 1 11.10 8.60 Z M 9.70 10.80 L 10.70 10.80 A 0.50 0.50 0 0 1 11.20 11.30 L 11.20 11.80 A 0.50 0.50 0 0 1 10.70 12.30 L 9.70 12.30 A 0.50 0.50 0 0 1 9.20 11.80 L 9.20 11.30 A 0.50 0.50 0 0 1 9.70 10.80 Z M 11.10 13.00 L 12.10 13.00 A 0.50 0.50 0 0 1 12.60 13.50 L 12.60 14.00 A 0.50 0.50 0 0 1 12.10 14.50 L 11.10 14.50 A 0.50 0.50 0 0 1 10.60 14.00 L 10.60 13.50 A 0.50 0.50 0 0 1 11.10 13.00 Z M 10.30 15.40 L 11.30 15.40 A 0.90 0.90 0 0 1 12.20 16.30 L 12.20 17.10 A 0.90 0.90 0 0 1 11.30 18.00 L 10.30 18.00 A 0.90 0.90 0 0 1 9.40 17.10 L 9.40 16.30 A 0.90 0.90 0 0 1 10.30 15.40 Z',
      fill: 'url(#gicon-file-archive-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
