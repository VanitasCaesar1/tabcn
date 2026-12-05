import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'folder-x',
  name: 'Folder x',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-folder-x-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-folder-x-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-folder-x-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-x-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-x-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-x-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 15.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-x-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.5,
      x2: 0,
      y2: 17.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-folder-x-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
          fill: 'url(#gicon-folder-x-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-folder-x-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-folder-x-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
              fill: 'url(#gicon-folder-x-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z',
      fill: 'url(#gicon-folder-x-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z M 5.20 10.15 A 2.25 2.25 0 0 0 2.95 12.40 L 2.95 17.00 A 2.25 2.25 0 0 0 5.20 19.25 L 18.80 19.25 A 2.25 2.25 0 0 0 21.05 17.00 L 21.05 12.40 A 2.25 2.25 0 0 0 18.80 10.15 Z',
      fill: 'url(#gicon-folder-x-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.82 13.45 Q 12.00 13.63 12.18 13.45 L 12.87 12.76 Q 13.41 12.22 13.89 12.70 L 14.00 12.81 Q 14.48 13.29 13.94 13.83 L 13.25 14.52 Q 13.07 14.70 13.25 14.88 L 13.94 15.57 Q 14.48 16.11 14.00 16.59 L 13.89 16.70 Q 13.41 17.18 12.87 16.64 L 12.18 15.95 Q 12.00 15.77 11.82 15.95 L 11.13 16.64 Q 10.59 17.18 10.11 16.70 L 10.00 16.59 Q 9.52 16.11 10.06 15.57 L 10.75 14.88 Q 10.93 14.70 10.75 14.52 L 10.06 13.83 Q 9.52 13.29 10.00 12.81 L 10.11 12.70 Q 10.59 12.22 11.13 12.76 Z',
      fill: 'url(#gicon-folder-x-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
