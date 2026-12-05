import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'database-backup',
  name: 'Database backup',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-database-backup-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-database-backup-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.90 8.20 L 16.10 8.20 A 2.10 2.10 0 0 1 18.20 10.30 L 18.20 10.30 A 2.10 2.10 0 0 1 16.10 12.40 L 5.90 12.40 A 2.10 2.10 0 0 1 3.80 10.30 L 3.80 10.30 A 2.10 2.10 0 0 1 5.90 8.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-database-backup-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.90 8.20 L 16.10 8.20 A 2.10 2.10 0 0 1 18.20 10.30 L 18.20 10.30 A 2.10 2.10 0 0 1 16.10 12.40 L 5.90 12.40 A 2.10 2.10 0 0 1 3.80 10.30 L 3.80 10.30 A 2.10 2.10 0 0 1 5.90 8.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-backup-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-backup-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 12.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-backup-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 10.8,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-backup-glass-fa0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.6,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-database-backup-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.90 3.00 L 16.10 3.00 A 2.10 2.10 0 0 1 18.20 5.10 L 18.20 5.10 A 2.10 2.10 0 0 1 16.10 7.20 L 5.90 7.20 A 2.10 2.10 0 0 1 3.80 5.10 L 3.80 5.10 A 2.10 2.10 0 0 1 5.90 3.00 Z M 6.50 8.70 L 16.70 8.70 A 2.10 2.10 0 0 1 18.80 10.80 L 18.80 10.80 A 2.10 2.10 0 0 1 16.70 12.90 L 6.50 12.90 A 2.10 2.10 0 0 1 4.40 10.80 L 4.40 10.80 A 2.10 2.10 0 0 1 6.50 8.70 Z M 5.80 13.40 L 11.00 13.40 A 2.00 2.00 0 0 1 13.00 15.40 L 13.00 15.60 A 2.00 2.00 0 0 1 11.00 17.60 L 5.80 17.60 A 2.00 2.00 0 0 1 3.80 15.60 L 3.80 15.40 A 2.00 2.00 0 0 1 5.80 13.40 Z',
          fill: 'url(#gicon-database-backup-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-database-backup-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-database-backup-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.90 3.00 L 16.10 3.00 A 2.10 2.10 0 0 1 18.20 5.10 L 18.20 5.10 A 2.10 2.10 0 0 1 16.10 7.20 L 5.90 7.20 A 2.10 2.10 0 0 1 3.80 5.10 L 3.80 5.10 A 2.10 2.10 0 0 1 5.90 3.00 Z M 6.50 8.70 L 16.70 8.70 A 2.10 2.10 0 0 1 18.80 10.80 L 18.80 10.80 A 2.10 2.10 0 0 1 16.70 12.90 L 6.50 12.90 A 2.10 2.10 0 0 1 4.40 10.80 L 4.40 10.80 A 2.10 2.10 0 0 1 6.50 8.70 Z M 5.80 13.40 L 11.00 13.40 A 2.00 2.00 0 0 1 13.00 15.40 L 13.00 15.60 A 2.00 2.00 0 0 1 11.00 17.60 L 5.80 17.60 A 2.00 2.00 0 0 1 3.80 15.60 L 3.80 15.40 A 2.00 2.00 0 0 1 5.80 13.40 Z',
              fill: 'url(#gicon-database-backup-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.90 8.20 L 16.10 8.20 A 2.10 2.10 0 0 1 18.20 10.30 L 18.20 10.30 A 2.10 2.10 0 0 1 16.10 12.40 L 5.90 12.40 A 2.10 2.10 0 0 1 3.80 10.30 L 3.80 10.30 A 2.10 2.10 0 0 1 5.90 8.20 Z',
      fill: 'url(#gicon-database-backup-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.90 8.20 L 16.10 8.20 A 2.10 2.10 0 0 1 18.20 10.30 L 18.20 10.30 A 2.10 2.10 0 0 1 16.10 12.40 L 5.90 12.40 A 2.10 2.10 0 0 1 3.80 10.30 L 3.80 10.30 A 2.10 2.10 0 0 1 5.90 8.20 Z M 5.90 8.95 A 1.35 1.35 0 0 0 4.55 10.30 L 4.55 10.30 A 1.35 1.35 0 0 0 5.90 11.65 L 16.10 11.65 A 1.35 1.35 0 0 0 17.45 10.30 L 17.45 10.30 A 1.35 1.35 0 0 0 16.10 8.95 Z',
      fill: 'url(#gicon-database-backup-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.77 18.18 A 4.50 4.50 0 1 1 20.09 20.85 L 20.99 21.92 L 17.51 20.99 L 18.04 18.40 L 18.94 19.47 A 2.70 2.70 0 1 0 14.54 17.87 A 0.90 0.90 0 0 1 12.77 18.18 Z',
      fill: 'url(#gicon-database-backup-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
