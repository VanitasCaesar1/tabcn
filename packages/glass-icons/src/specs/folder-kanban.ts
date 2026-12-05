import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'folder-kanban',
  name: 'Folder kanban',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-folder-kanban-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-folder-kanban-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 7.60 L 18.20 7.60 A 3.20 3.20 0 0 1 21.40 10.80 L 21.40 17.80 A 3.20 3.20 0 0 1 18.20 21.00 L 5.80 21.00 A 3.20 3.20 0 0 1 2.60 17.80 L 2.60 10.80 A 3.20 3.20 0 0 1 5.80 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-folder-kanban-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 7.60 L 18.20 7.60 A 3.20 3.20 0 0 1 21.40 10.80 L 21.40 17.80 A 3.20 3.20 0 0 1 18.20 21.00 L 5.80 21.00 A 3.20 3.20 0 0 1 2.60 17.80 L 2.60 10.80 A 3.20 3.20 0 0 1 5.80 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-kanban-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-kanban-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-kanban-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-kanban-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 15.91,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-folder-kanban-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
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
      mask: 'url(#gicon-folder-kanban-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 6.40 Q 2.60 4.40 4.60 4.40 L 7.90 4.40 Q 9.40 4.40 10.39 5.39 L 10.82 5.82 Q 11.60 6.60 12.70 6.60 L 18.20 6.60 Q 20.40 6.60 20.40 8.80 L 20.40 11.80 Q 20.40 13.60 18.60 13.60 L 4.40 13.60 Q 2.60 13.60 2.60 11.80 Z',
          fill: 'url(#gicon-folder-kanban-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-folder-kanban-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.40 8.30 L 18.80 8.30 A 3.20 3.20 0 0 1 22.00 11.50 L 22.00 18.50 A 3.20 3.20 0 0 1 18.80 21.70 L 6.40 21.70 A 3.20 3.20 0 0 1 3.20 18.50 L 3.20 11.50 A 3.20 3.20 0 0 1 6.40 8.30 Z',
          fill: 'url(#gicon-folder-kanban-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-folder-kanban-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-folder-kanban-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.60 6.40 Q 2.60 4.40 4.60 4.40 L 7.90 4.40 Q 9.40 4.40 10.39 5.39 L 10.82 5.82 Q 11.60 6.60 12.70 6.60 L 18.20 6.60 Q 20.40 6.60 20.40 8.80 L 20.40 11.80 Q 20.40 13.60 18.60 13.60 L 4.40 13.60 Q 2.60 13.60 2.60 11.80 Z',
              fill: 'url(#gicon-folder-kanban-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 6.40 8.30 L 18.80 8.30 A 3.20 3.20 0 0 1 22.00 11.50 L 22.00 18.50 A 3.20 3.20 0 0 1 18.80 21.70 L 6.40 21.70 A 3.20 3.20 0 0 1 3.20 18.50 L 3.20 11.50 A 3.20 3.20 0 0 1 6.40 8.30 Z',
              fill: 'url(#gicon-folder-kanban-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 7.60 L 18.20 7.60 A 3.20 3.20 0 0 1 21.40 10.80 L 21.40 17.80 A 3.20 3.20 0 0 1 18.20 21.00 L 5.80 21.00 A 3.20 3.20 0 0 1 2.60 17.80 L 2.60 10.80 A 3.20 3.20 0 0 1 5.80 7.60 Z',
      fill: 'url(#gicon-folder-kanban-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 7.60 L 18.20 7.60 A 3.20 3.20 0 0 1 21.40 10.80 L 21.40 17.80 A 3.20 3.20 0 0 1 18.20 21.00 L 5.80 21.00 A 3.20 3.20 0 0 1 2.60 17.80 L 2.60 10.80 A 3.20 3.20 0 0 1 5.80 7.60 Z M 5.80 8.35 A 2.45 2.45 0 0 0 3.35 10.80 L 3.35 17.80 A 2.45 2.45 0 0 0 5.80 20.25 L 18.20 20.25 A 2.45 2.45 0 0 0 20.65 17.80 L 20.65 10.80 A 2.45 2.45 0 0 0 18.20 8.35 Z',
      fill: 'url(#gicon-folder-kanban-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.90 11.00 L 8.30 11.00 A 0.90 0.90 0 0 1 9.20 11.90 L 9.20 16.70 A 0.90 0.90 0 0 1 8.30 17.60 L 7.90 17.60 A 0.90 0.90 0 0 1 7.00 16.70 L 7.00 11.90 A 0.90 0.90 0 0 1 7.90 11.00 Z M 11.80 11.00 L 12.20 11.00 A 0.90 0.90 0 0 1 13.10 11.90 L 13.10 14.30 A 0.90 0.90 0 0 1 12.20 15.20 L 11.80 15.20 A 0.90 0.90 0 0 1 10.90 14.30 L 10.90 11.90 A 0.90 0.90 0 0 1 11.80 11.00 Z M 15.70 11.00 L 16.10 11.00 A 0.90 0.90 0 0 1 17.00 11.90 L 17.00 15.70 A 0.90 0.90 0 0 1 16.10 16.60 L 15.70 16.60 A 0.90 0.90 0 0 1 14.80 15.70 L 14.80 11.90 A 0.90 0.90 0 0 1 15.70 11.00 Z',
      fill: 'url(#gicon-folder-kanban-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
