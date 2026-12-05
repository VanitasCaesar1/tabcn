import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'plug',
  name: 'Plug',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-plug-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-plug-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.72 9.17 Q 4.40 7.20 6.40 7.20 L 17.60 7.20 Q 19.60 7.20 19.28 9.17 L 18.95 11.23 Q 18.60 13.40 17.16 14.93 L 16.84 15.27 Q 15.40 16.80 13.00 16.80 L 11.00 16.80 Q 8.60 16.80 7.16 15.27 L 6.84 14.93 Q 5.40 13.40 5.05 11.23 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-plug-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.72 9.17 Q 4.40 7.20 6.40 7.20 L 17.60 7.20 Q 19.60 7.20 19.28 9.17 L 18.95 11.23 Q 18.60 13.40 17.16 14.93 L 16.84 15.27 Q 15.40 16.80 13.00 16.80 L 11.00 16.80 Q 8.60 16.80 7.16 15.27 L 6.84 14.93 Q 5.40 13.40 5.05 11.23 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 17.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13.15,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-plug-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.60 2.20 L 8.60 2.20 A 1.30 1.30 0 0 1 9.90 3.50 L 9.90 6.50 A 1.30 1.30 0 0 1 8.60 7.80 L 8.60 7.80 A 1.30 1.30 0 0 1 7.30 6.50 L 7.30 3.50 A 1.30 1.30 0 0 1 8.60 2.20 Z M 15.40 2.20 L 15.40 2.20 A 1.30 1.30 0 0 1 16.70 3.50 L 16.70 6.50 A 1.30 1.30 0 0 1 15.40 7.80 L 15.40 7.80 A 1.30 1.30 0 0 1 14.10 6.50 L 14.10 3.50 A 1.30 1.30 0 0 1 15.40 2.20 Z M 5.37 9.92 Q 5.05 7.95 7.05 7.95 L 18.25 7.95 Q 20.25 7.95 19.93 9.92 L 19.60 11.98 Q 19.25 14.15 17.81 15.68 L 17.49 16.02 Q 16.05 17.55 13.65 17.55 L 11.65 17.55 Q 9.25 17.55 7.81 16.02 L 7.49 15.68 Q 6.05 14.15 5.70 11.98 Z',
          fill: 'url(#gicon-plug-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plug-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-plug-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.60 2.20 L 8.60 2.20 A 1.30 1.30 0 0 1 9.90 3.50 L 9.90 6.50 A 1.30 1.30 0 0 1 8.60 7.80 L 8.60 7.80 A 1.30 1.30 0 0 1 7.30 6.50 L 7.30 3.50 A 1.30 1.30 0 0 1 8.60 2.20 Z M 15.40 2.20 L 15.40 2.20 A 1.30 1.30 0 0 1 16.70 3.50 L 16.70 6.50 A 1.30 1.30 0 0 1 15.40 7.80 L 15.40 7.80 A 1.30 1.30 0 0 1 14.10 6.50 L 14.10 3.50 A 1.30 1.30 0 0 1 15.40 2.20 Z M 5.37 9.92 Q 5.05 7.95 7.05 7.95 L 18.25 7.95 Q 20.25 7.95 19.93 9.92 L 19.60 11.98 Q 19.25 14.15 17.81 15.68 L 17.49 16.02 Q 16.05 17.55 13.65 17.55 L 11.65 17.55 Q 9.25 17.55 7.81 16.02 L 7.49 15.68 Q 6.05 14.15 5.70 11.98 Z',
              fill: 'url(#gicon-plug-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.72 9.17 Q 4.40 7.20 6.40 7.20 L 17.60 7.20 Q 19.60 7.20 19.28 9.17 L 18.95 11.23 Q 18.60 13.40 17.16 14.93 L 16.84 15.27 Q 15.40 16.80 13.00 16.80 L 11.00 16.80 Q 8.60 16.80 7.16 15.27 L 6.84 14.93 Q 5.40 13.40 5.05 11.23 Z',
      fill: 'url(#gicon-plug-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.72 9.17 Q 4.40 7.20 6.40 7.20 L 17.60 7.20 Q 19.60 7.20 19.28 9.17 L 18.95 11.23 Q 18.60 13.40 17.16 14.93 L 16.84 15.27 Q 15.40 16.80 13.00 16.80 L 11.00 16.80 Q 8.60 16.80 7.16 15.27 L 6.84 14.93 Q 5.40 13.40 5.05 11.23 Z M 5.84 11.40 Q 6.10 13.05 7.25 14.27 L 7.65 14.70 Q 8.92 16.05 10.80 16.05 L 13.20 16.05 Q 15.08 16.05 16.35 14.70 L 16.75 14.27 Q 17.90 13.05 18.16 11.40 L 18.48 9.41 Q 18.72 7.95 17.24 7.95 L 6.76 7.95 Q 5.28 7.95 5.52 9.41 Z',
      fill: 'url(#gicon-plug-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.40 15.20 L 10.40 21.40 A 1.60 1.60 0 0 0 13.60 21.40 L 13.60 15.20 A 1.60 1.60 0 0 0 10.40 15.20 Z',
      fill: 'url(#gicon-plug-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
