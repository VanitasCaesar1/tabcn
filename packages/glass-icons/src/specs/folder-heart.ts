import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'folder-heart',
  name: 'Folder heart',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-folder-heart-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-folder-heart-glass-out',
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
      id: 'gicon-folder-heart-glass-in',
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
      id: 'gicon-folder-heart-glass-b0',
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
      id: 'gicon-folder-heart-glass-g0',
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
      id: 'gicon-folder-heart-glass-r0',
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
      id: 'gicon-folder-heart-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.2,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-folder-heart-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
          fill: 'url(#gicon-folder-heart-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-folder-heart-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-folder-heart-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
              fill: 'url(#gicon-folder-heart-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z',
      fill: 'url(#gicon-folder-heart-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z M 5.20 10.15 A 2.25 2.25 0 0 0 2.95 12.40 L 2.95 17.00 A 2.25 2.25 0 0 0 5.20 19.25 L 18.80 19.25 A 2.25 2.25 0 0 0 21.05 17.00 L 21.05 12.40 A 2.25 2.25 0 0 0 18.80 10.15 Z',
      fill: 'url(#gicon-folder-heart-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.62 13.07 Q 12.00 13.40 12.38 13.07 L 12.77 12.74 Q 13.40 12.20 14.16 12.65 L 14.34 12.75 Q 15.10 13.20 14.96 14.19 L 14.94 14.41 Q 14.80 15.40 13.86 16.14 L 12.63 17.11 Q 12.00 17.60 11.37 17.11 L 10.14 16.14 Q 9.20 15.40 9.06 14.41 L 9.04 14.19 Q 8.90 13.20 9.66 12.75 L 9.84 12.65 Q 10.60 12.20 11.23 12.74 Z',
      fill: 'url(#gicon-folder-heart-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
