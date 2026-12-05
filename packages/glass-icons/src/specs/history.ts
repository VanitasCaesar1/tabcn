import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'history',
  name: 'History',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-history-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-history-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 12.00 A 5.80 5.80 0 1 1 17.80 12.00 A 5.80 5.80 0 1 1 6.20 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-history-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 12.00 A 5.80 5.80 0 1 1 17.80 12.00 A 5.80 5.80 0 1 1 6.20 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-history-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 22.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-history-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-history-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 13.39,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-history-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.9,
      x2: 0,
      y2: 14.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-history-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 1.95 14.69 A 10.40 10.40 0 1 0 7.44 2.65 L 6.70 1.12 L 4.75 6.34 L 9.24 6.34 L 8.49 4.81 A 8.00 8.00 0 1 1 4.27 14.07 A 1.20 1.20 0 0 0 1.95 14.69 Z',
          fill: 'url(#gicon-history-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-history-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-history-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 1.95 14.69 A 10.40 10.40 0 1 0 7.44 2.65 L 6.70 1.12 L 4.75 6.34 L 9.24 6.34 L 8.49 4.81 A 8.00 8.00 0 1 1 4.27 14.07 A 1.20 1.20 0 0 0 1.95 14.69 Z',
              fill: 'url(#gicon-history-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 12.00 A 5.80 5.80 0 1 1 17.80 12.00 A 5.80 5.80 0 1 1 6.20 12.00 Z',
      fill: 'url(#gicon-history-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 12.00 A 5.80 5.80 0 1 1 17.80 12.00 A 5.80 5.80 0 1 1 6.20 12.00 Z M 6.95 12.00 A 5.05 5.05 0 1 0 17.05 12.00 A 5.05 5.05 0 1 0 6.95 12.00 Z',
      fill: 'url(#gicon-history-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.80 8.70 L 12.80 11.76 L 14.82 13.02 A 0.80 0.80 0 0 1 13.98 14.38 L 11.20 12.64 L 11.20 8.70 A 0.80 0.80 0 0 1 12.80 8.70 Z',
      fill: 'url(#gicon-history-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
