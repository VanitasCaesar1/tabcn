import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'edit',
  name: 'Edit',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-edit-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-edit-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 5.20 L 14.80 5.20 A 3.60 3.60 0 0 1 18.40 8.80 L 18.40 17.40 A 3.60 3.60 0 0 1 14.80 21.00 L 6.20 21.00 A 3.60 3.60 0 0 1 2.60 17.40 L 2.60 8.80 A 3.60 3.60 0 0 1 6.20 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-edit-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 5.20 L 14.80 5.20 A 3.60 3.60 0 0 1 18.40 8.80 L 18.40 17.40 A 3.60 3.60 0 0 1 14.80 21.00 L 6.20 21.00 A 3.60 3.60 0 0 1 2.60 17.40 L 2.60 8.80 A 3.60 3.60 0 0 1 6.20 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-edit-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.85,
      x2: 0,
      y2: 21.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-edit-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-edit-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 15,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-edit-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 15.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-edit-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.87 5.13 L 18.87 7.13 A 1.45 1.45 0 0 0 20.93 5.07 L 18.93 3.07 A 1.45 1.45 0 0 0 16.87 5.13 Z M 6.85 5.95 L 15.45 5.95 A 3.60 3.60 0 0 1 19.05 9.55 L 19.05 18.15 A 3.60 3.60 0 0 1 15.45 21.75 L 6.85 21.75 A 3.60 3.60 0 0 1 3.25 18.15 L 3.25 9.55 A 3.60 3.60 0 0 1 6.85 5.95 Z',
          fill: 'url(#gicon-edit-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-edit-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-edit-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 16.87 5.13 L 18.87 7.13 A 1.45 1.45 0 0 0 20.93 5.07 L 18.93 3.07 A 1.45 1.45 0 0 0 16.87 5.13 Z M 6.85 5.95 L 15.45 5.95 A 3.60 3.60 0 0 1 19.05 9.55 L 19.05 18.15 A 3.60 3.60 0 0 1 15.45 21.75 L 6.85 21.75 A 3.60 3.60 0 0 1 3.25 18.15 L 3.25 9.55 A 3.60 3.60 0 0 1 6.85 5.95 Z',
              fill: 'url(#gicon-edit-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 5.20 L 14.80 5.20 A 3.60 3.60 0 0 1 18.40 8.80 L 18.40 17.40 A 3.60 3.60 0 0 1 14.80 21.00 L 6.20 21.00 A 3.60 3.60 0 0 1 2.60 17.40 L 2.60 8.80 A 3.60 3.60 0 0 1 6.20 5.20 Z',
      fill: 'url(#gicon-edit-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 5.20 L 14.80 5.20 A 3.60 3.60 0 0 1 18.40 8.80 L 18.40 17.40 A 3.60 3.60 0 0 1 14.80 21.00 L 6.20 21.00 A 3.60 3.60 0 0 1 2.60 17.40 L 2.60 8.80 A 3.60 3.60 0 0 1 6.20 5.20 Z M 6.20 5.95 A 2.85 2.85 0 0 0 3.35 8.80 L 3.35 17.40 A 2.85 2.85 0 0 0 6.20 20.25 L 14.80 20.25 A 2.85 2.85 0 0 0 17.65 17.40 L 17.65 8.80 A 2.85 2.85 0 0 0 14.80 5.95 Z',
      fill: 'url(#gicon-edit-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.83 15.55 Q 8.30 15.70 8.45 15.17 L 9.21 12.37 Q 9.40 11.70 9.89 11.21 L 15.93 5.17 Q 17.20 3.90 18.47 5.17 L 18.83 5.53 Q 20.10 6.80 18.83 8.07 L 12.79 14.11 Q 12.30 14.60 11.63 14.79 Z',
      fill: 'url(#gicon-edit-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
