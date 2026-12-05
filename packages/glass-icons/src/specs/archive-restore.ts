import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'archive-restore',
  name: 'Archive restore',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-archive-restore-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-archive-restore-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-archive-restore-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-restore-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-restore-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-restore-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 15.48,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-archive-restore-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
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
      mask: 'url(#gicon-archive-restore-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 3.00 L 19.80 3.00 A 1.80 1.80 0 0 1 21.60 4.80 L 21.60 6.20 A 1.80 1.80 0 0 1 19.80 8.00 L 4.20 8.00 A 1.80 1.80 0 0 1 2.40 6.20 L 2.40 4.80 A 1.80 1.80 0 0 1 4.20 3.00 Z M 7.00 7.40 L 18.00 7.40 A 2.60 2.60 0 0 1 20.60 10.00 L 20.60 18.80 A 2.60 2.60 0 0 1 18.00 21.40 L 7.00 21.40 A 2.60 2.60 0 0 1 4.40 18.80 L 4.40 10.00 A 2.60 2.60 0 0 1 7.00 7.40 Z',
          fill: 'url(#gicon-archive-restore-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-archive-restore-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-archive-restore-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.20 3.00 L 19.80 3.00 A 1.80 1.80 0 0 1 21.60 4.80 L 21.60 6.20 A 1.80 1.80 0 0 1 19.80 8.00 L 4.20 8.00 A 1.80 1.80 0 0 1 2.40 6.20 L 2.40 4.80 A 1.80 1.80 0 0 1 4.20 3.00 Z M 7.00 7.40 L 18.00 7.40 A 2.60 2.60 0 0 1 20.60 10.00 L 20.60 18.80 A 2.60 2.60 0 0 1 18.00 21.40 L 7.00 21.40 A 2.60 2.60 0 0 1 4.40 18.80 L 4.40 10.00 A 2.60 2.60 0 0 1 7.00 7.40 Z',
              fill: 'url(#gicon-archive-restore-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z',
      fill: 'url(#gicon-archive-restore-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 6.80 L 17.60 6.80 A 2.60 2.60 0 0 1 20.20 9.40 L 20.20 18.20 A 2.60 2.60 0 0 1 17.60 20.80 L 6.40 20.80 A 2.60 2.60 0 0 1 3.80 18.20 L 3.80 9.40 A 2.60 2.60 0 0 1 6.40 6.80 Z M 6.40 7.55 A 1.85 1.85 0 0 0 4.55 9.40 L 4.55 18.20 A 1.85 1.85 0 0 0 6.40 20.05 L 17.60 20.05 A 1.85 1.85 0 0 0 19.45 18.20 L 19.45 9.40 A 1.85 1.85 0 0 0 17.60 7.55 Z',
      fill: 'url(#gicon-archive-restore-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.10 17.60 Q 13.00 17.60 13.00 16.70 L 13.00 13.25 Q 13.00 12.80 13.45 12.80 L 14.05 12.80 Q 14.80 12.80 14.29 12.25 L 12.51 10.35 Q 12.00 9.80 11.49 10.35 L 9.71 12.25 Q 9.20 12.80 9.95 12.80 L 10.55 12.80 Q 11.00 12.80 11.00 13.25 L 11.00 16.70 Q 11.00 17.60 11.90 17.60 Z',
      fill: 'url(#gicon-archive-restore-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
