import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'folder-open',
  name: 'Folder open',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-folder-open-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-folder-open-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.12 12.15 Q 4.60 10.00 6.80 10.00 L 19.60 10.00 Q 21.60 10.00 21.16 11.95 L 19.95 17.36 Q 19.40 19.80 16.90 19.80 L 4.60 19.80 Q 2.40 19.80 2.88 17.65 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-folder-open-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.12 12.15 Q 4.60 10.00 6.80 10.00 L 19.60 10.00 Q 21.60 10.00 21.16 11.95 L 19.95 17.36 Q 19.40 19.80 16.90 19.80 L 4.60 19.80 Q 2.40 19.80 2.88 17.65 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-open-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-open-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-open-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10,
      x2: 0,
      y2: 16.08,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-folder-open-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.50 6.80 Q 2.50 4.40 4.90 4.40 L 7.60 4.40 Q 9.00 4.40 9.90 5.48 L 10.10 5.72 Q 11.00 6.80 12.40 6.80 L 17.20 6.80 Q 19.60 6.80 19.60 9.20 L 19.60 16.20 Q 19.60 18.60 17.20 18.60 L 4.90 18.60 Q 2.50 18.60 2.50 16.20 Z',
          fill: 'url(#gicon-folder-open-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-folder-open-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-folder-open-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.50 6.80 Q 2.50 4.40 4.90 4.40 L 7.60 4.40 Q 9.00 4.40 9.90 5.48 L 10.10 5.72 Q 11.00 6.80 12.40 6.80 L 17.20 6.80 Q 19.60 6.80 19.60 9.20 L 19.60 16.20 Q 19.60 18.60 17.20 18.60 L 4.90 18.60 Q 2.50 18.60 2.50 16.20 Z',
              fill: 'url(#gicon-folder-open-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.12 12.15 Q 4.60 10.00 6.80 10.00 L 19.60 10.00 Q 21.60 10.00 21.16 11.95 L 19.95 17.36 Q 19.40 19.80 16.90 19.80 L 4.60 19.80 Q 2.40 19.80 2.88 17.65 Z',
      fill: 'url(#gicon-folder-open-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.12 12.15 Q 4.60 10.00 6.80 10.00 L 19.60 10.00 Q 21.60 10.00 21.16 11.95 L 19.95 17.36 Q 19.40 19.80 16.90 19.80 L 4.60 19.80 Q 2.40 19.80 2.88 17.65 Z M 3.70 17.42 Q 3.34 19.05 5.01 19.05 L 16.82 19.05 Q 18.80 19.05 19.23 17.12 L 20.34 12.19 Q 20.66 10.75 19.19 10.75 L 6.88 10.75 Q 5.20 10.75 4.83 12.38 Z',
      fill: 'url(#gicon-folder-open-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
