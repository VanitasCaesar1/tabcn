import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'monitor',
  name: 'Monitor',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-monitor-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-monitor-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-monitor-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.8,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 11.74,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-monitor-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 3.00 L 18.40 3.00 A 3.40 3.40 0 0 1 21.80 6.40 L 21.80 14.40 A 3.40 3.40 0 0 1 18.40 17.80 L 5.60 17.80 A 3.40 3.40 0 0 1 2.20 14.40 L 2.20 6.40 A 3.40 3.40 0 0 1 5.60 3.00 Z',
          fill: 'url(#gicon-monitor-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-monitor-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.90 16.80 L 13.10 16.80 A 1.10 1.10 0 0 1 14.20 17.90 L 14.20 19.90 A 1.10 1.10 0 0 1 13.10 21.00 L 10.90 21.00 A 1.10 1.10 0 0 1 9.80 19.90 L 9.80 17.90 A 1.10 1.10 0 0 1 10.90 16.80 Z M 7.90 19.60 L 16.10 19.60 A 1.10 1.10 0 0 1 17.20 20.70 L 17.20 20.70 A 1.10 1.10 0 0 1 16.10 21.80 L 7.90 21.80 A 1.10 1.10 0 0 1 6.80 20.70 L 6.80 20.70 A 1.10 1.10 0 0 1 7.90 19.60 Z',
          fill: 'url(#gicon-monitor-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-monitor-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-monitor-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 3.00 L 18.40 3.00 A 3.40 3.40 0 0 1 21.80 6.40 L 21.80 14.40 A 3.40 3.40 0 0 1 18.40 17.80 L 5.60 17.80 A 3.40 3.40 0 0 1 2.20 14.40 L 2.20 6.40 A 3.40 3.40 0 0 1 5.60 3.00 Z',
              fill: 'url(#gicon-monitor-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 10.90 16.80 L 13.10 16.80 A 1.10 1.10 0 0 1 14.20 17.90 L 14.20 19.90 A 1.10 1.10 0 0 1 13.10 21.00 L 10.90 21.00 A 1.10 1.10 0 0 1 9.80 19.90 L 9.80 17.90 A 1.10 1.10 0 0 1 10.90 16.80 Z M 7.90 19.60 L 16.10 19.60 A 1.10 1.10 0 0 1 17.20 20.70 L 17.20 20.70 A 1.10 1.10 0 0 1 16.10 21.80 L 7.90 21.80 A 1.10 1.10 0 0 1 6.80 20.70 L 6.80 20.70 A 1.10 1.10 0 0 1 7.90 19.60 Z',
              fill: 'url(#gicon-monitor-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z',
      fill: 'url(#gicon-monitor-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z M 6.20 5.55 A 1.45 1.45 0 0 0 4.75 7.00 L 4.75 13.80 A 1.45 1.45 0 0 0 6.20 15.25 L 17.80 15.25 A 1.45 1.45 0 0 0 19.25 13.80 L 19.25 7.00 A 1.45 1.45 0 0 0 17.80 5.55 Z',
      fill: 'url(#gicon-monitor-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
