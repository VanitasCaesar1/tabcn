import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'folder-key',
  name: 'Folder key',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-folder-key-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-folder-key-glass-out',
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
      id: 'gicon-folder-key-glass-in',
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
      id: 'gicon-folder-key-glass-b0',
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
      id: 'gicon-folder-key-glass-g0',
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
      id: 'gicon-folder-key-glass-r0',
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
      id: 'gicon-folder-key-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.4,
      x2: 0,
      y2: 17.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-folder-key-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
          fill: 'url(#gicon-folder-key-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-folder-key-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-folder-key-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
              fill: 'url(#gicon-folder-key-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z',
      fill: 'url(#gicon-folder-key-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z M 5.20 10.15 A 2.25 2.25 0 0 0 2.95 12.40 L 2.95 17.00 A 2.25 2.25 0 0 0 5.20 19.25 L 18.80 19.25 A 2.25 2.25 0 0 0 21.05 17.00 L 21.05 12.40 A 2.25 2.25 0 0 0 18.80 10.15 Z',
      fill: 'url(#gicon-folder-key-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 15.20 A 1.80 1.80 0 1 1 11.20 15.20 A 1.80 1.80 0 1 1 7.60 15.20 Z M 11.00 16.05 L 15.60 16.05 A 0.85 0.85 0 0 0 15.60 14.35 L 11.00 14.35 A 0.85 0.85 0 0 0 11.00 16.05 Z M 14.10 15.40 L 14.60 15.40 A 0.50 0.50 0 0 1 15.10 15.90 L 15.10 16.60 A 0.50 0.50 0 0 1 14.60 17.10 L 14.10 17.10 A 0.50 0.50 0 0 1 13.60 16.60 L 13.60 15.90 A 0.50 0.50 0 0 1 14.10 15.40 Z',
      fill: 'url(#gicon-folder-key-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
