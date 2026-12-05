import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'folder-plus',
  name: 'Folder plus',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-folder-plus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-folder-plus-glass-out',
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
      id: 'gicon-folder-plus-glass-in',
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
      id: 'gicon-folder-plus-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-plus-glass-g0',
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
      id: 'gicon-folder-plus-glass-r0',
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
      id: 'gicon-folder-plus-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.15,
      x2: 0,
      y2: 18.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-folder-plus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
          fill: 'url(#gicon-folder-plus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-folder-plus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-folder-plus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.20 6.80 Q 2.20 4.20 4.80 4.20 L 7.30 4.20 Q 8.80 4.20 9.70 5.28 L 9.90 5.52 Q 10.80 6.60 12.20 6.60 L 19.20 6.60 Q 21.80 6.60 21.80 9.20 L 21.80 17.00 Q 21.80 19.80 19.00 19.80 L 5.00 19.80 Q 2.20 19.80 2.20 17.00 Z',
              fill: 'url(#gicon-folder-plus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z',
      fill: 'url(#gicon-folder-plus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 9.40 L 18.80 9.40 A 3.00 3.00 0 0 1 21.80 12.40 L 21.80 17.00 A 3.00 3.00 0 0 1 18.80 20.00 L 5.20 20.00 A 3.00 3.00 0 0 1 2.20 17.00 L 2.20 12.40 A 3.00 3.00 0 0 1 5.20 9.40 Z M 5.20 10.15 A 2.25 2.25 0 0 0 2.95 12.40 L 2.95 17.00 A 2.25 2.25 0 0 0 5.20 19.25 L 18.80 19.25 A 2.25 2.25 0 0 0 21.05 17.00 L 21.05 12.40 A 2.25 2.25 0 0 0 18.80 10.15 Z',
      fill: 'url(#gicon-folder-plus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.20 11.95 A 0.80 0.80 0 0 1 12.80 11.95 L 12.80 13.90 L 14.75 13.90 A 0.80 0.80 0 0 1 14.75 15.50 L 12.80 15.50 L 12.80 17.45 A 0.80 0.80 0 0 1 11.20 17.45 L 11.20 15.50 L 9.25 15.50 A 0.80 0.80 0 0 1 9.25 13.90 L 11.20 13.90 Z',
      fill: 'url(#gicon-folder-plus-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
