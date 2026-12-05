import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'plug-2',
  name: 'Plug 2',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-plug-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-plug-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.76 9.35 Q 6.40 8.00 7.80 8.00 L 16.20 8.00 Q 17.60 8.00 17.24 9.35 L 16.21 13.28 Q 15.60 15.60 13.20 15.60 L 10.80 15.60 Q 8.40 15.60 7.79 13.28 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-plug-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.76 9.35 Q 6.40 8.00 7.80 8.00 L 16.20 8.00 Q 17.60 8.00 17.24 9.35 L 16.21 13.28 Q 15.60 15.60 13.20 15.60 L 10.80 15.60 Q 8.40 15.60 7.79 13.28 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 15.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 12.71,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-plug-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.60 L 9.00 2.60 A 1.00 1.00 0 0 1 10.00 3.60 L 10.00 7.00 A 1.00 1.00 0 0 1 9.00 8.00 L 8.80 8.00 A 1.00 1.00 0 0 1 7.80 7.00 L 7.80 3.60 A 1.00 1.00 0 0 1 8.80 2.60 Z M 15.00 2.60 L 15.20 2.60 A 1.00 1.00 0 0 1 16.20 3.60 L 16.20 7.00 A 1.00 1.00 0 0 1 15.20 8.00 L 15.00 8.00 A 1.00 1.00 0 0 1 14.00 7.00 L 14.00 3.60 A 1.00 1.00 0 0 1 15.00 2.60 Z M 11.90 15.20 L 12.10 15.20 A 1.30 1.30 0 0 1 13.40 16.50 L 13.40 20.30 A 1.30 1.30 0 0 1 12.10 21.60 L 11.90 21.60 A 1.30 1.30 0 0 1 10.60 20.30 L 10.60 16.50 A 1.30 1.30 0 0 1 11.90 15.20 Z M 7.31 10.00 Q 6.95 8.65 8.35 8.65 L 16.75 8.65 Q 18.15 8.65 17.79 10.00 L 16.76 13.93 Q 16.15 16.25 13.75 16.25 L 11.35 16.25 Q 8.95 16.25 8.34 13.93 Z',
          fill: 'url(#gicon-plug-2-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plug-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-plug-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 2.60 L 9.00 2.60 A 1.00 1.00 0 0 1 10.00 3.60 L 10.00 7.00 A 1.00 1.00 0 0 1 9.00 8.00 L 8.80 8.00 A 1.00 1.00 0 0 1 7.80 7.00 L 7.80 3.60 A 1.00 1.00 0 0 1 8.80 2.60 Z M 15.00 2.60 L 15.20 2.60 A 1.00 1.00 0 0 1 16.20 3.60 L 16.20 7.00 A 1.00 1.00 0 0 1 15.20 8.00 L 15.00 8.00 A 1.00 1.00 0 0 1 14.00 7.00 L 14.00 3.60 A 1.00 1.00 0 0 1 15.00 2.60 Z M 11.90 15.20 L 12.10 15.20 A 1.30 1.30 0 0 1 13.40 16.50 L 13.40 20.30 A 1.30 1.30 0 0 1 12.10 21.60 L 11.90 21.60 A 1.30 1.30 0 0 1 10.60 20.30 L 10.60 16.50 A 1.30 1.30 0 0 1 11.90 15.20 Z M 7.31 10.00 Q 6.95 8.65 8.35 8.65 L 16.75 8.65 Q 18.15 8.65 17.79 10.00 L 16.76 13.93 Q 16.15 16.25 13.75 16.25 L 11.35 16.25 Q 8.95 16.25 8.34 13.93 Z',
              fill: 'url(#gicon-plug-2-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.76 9.35 Q 6.40 8.00 7.80 8.00 L 16.20 8.00 Q 17.60 8.00 17.24 9.35 L 16.21 13.28 Q 15.60 15.60 13.20 15.60 L 10.80 15.60 Q 8.40 15.60 7.79 13.28 Z',
      fill: 'url(#gicon-plug-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.76 9.35 Q 6.40 8.00 7.80 8.00 L 16.20 8.00 Q 17.60 8.00 17.24 9.35 L 16.21 13.28 Q 15.60 15.60 13.20 15.60 L 10.80 15.60 Q 8.40 15.60 7.79 13.28 Z M 8.50 13.04 Q 8.98 14.85 10.85 14.85 L 13.15 14.85 Q 15.02 14.85 15.50 13.04 L 16.40 9.60 Q 16.63 8.75 15.75 8.75 L 8.25 8.75 Q 7.37 8.75 7.60 9.60 Z',
      fill: 'url(#gicon-plug-2-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
