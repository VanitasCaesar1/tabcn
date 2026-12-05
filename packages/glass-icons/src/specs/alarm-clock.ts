import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'alarm-clock',
  name: 'Alarm clock',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-alarm-clock-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-alarm-clock-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 12.60 A 6.80 6.80 0 1 1 18.80 12.60 A 6.80 6.80 0 1 1 5.20 12.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-alarm-clock-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 12.60 A 6.80 6.80 0 1 1 18.80 12.60 A 6.80 6.80 0 1 1 5.20 12.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 14.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.9,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-alarm-clock-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 5.60 A 3.00 3.00 0 1 1 8.60 5.60 A 3.00 3.00 0 1 1 2.60 5.60 Z M 15.40 5.60 A 3.00 3.00 0 1 1 21.40 5.60 A 3.00 3.00 0 1 1 15.40 5.60 Z M 5.28 17.99 L 3.68 20.39 A 1.10 1.10 0 0 0 5.52 21.61 L 7.12 19.21 A 1.10 1.10 0 0 0 5.28 17.99 Z M 16.88 19.21 L 18.48 21.61 A 1.10 1.10 0 0 0 20.32 20.39 L 18.72 17.99 A 1.10 1.10 0 0 0 16.88 19.21 Z',
          fill: 'url(#gicon-alarm-clock-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-alarm-clock-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 12.60 A 8.40 8.40 0 1 1 20.40 12.60 A 8.40 8.40 0 1 1 3.60 12.60 Z',
          fill: 'url(#gicon-alarm-clock-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-alarm-clock-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-alarm-clock-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.60 5.60 A 3.00 3.00 0 1 1 8.60 5.60 A 3.00 3.00 0 1 1 2.60 5.60 Z M 15.40 5.60 A 3.00 3.00 0 1 1 21.40 5.60 A 3.00 3.00 0 1 1 15.40 5.60 Z M 5.28 17.99 L 3.68 20.39 A 1.10 1.10 0 0 0 5.52 21.61 L 7.12 19.21 A 1.10 1.10 0 0 0 5.28 17.99 Z M 16.88 19.21 L 18.48 21.61 A 1.10 1.10 0 0 0 20.32 20.39 L 18.72 17.99 A 1.10 1.10 0 0 0 16.88 19.21 Z',
              fill: 'url(#gicon-alarm-clock-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 3.60 12.60 A 8.40 8.40 0 1 1 20.40 12.60 A 8.40 8.40 0 1 1 3.60 12.60 Z',
              fill: 'url(#gicon-alarm-clock-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 12.60 A 6.80 6.80 0 1 1 18.80 12.60 A 6.80 6.80 0 1 1 5.20 12.60 Z',
      fill: 'url(#gicon-alarm-clock-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 12.60 A 6.80 6.80 0 1 1 18.80 12.60 A 6.80 6.80 0 1 1 5.20 12.60 Z M 5.95 12.60 A 6.05 6.05 0 1 0 18.05 12.60 A 6.05 6.05 0 1 0 5.95 12.60 Z',
      fill: 'url(#gicon-alarm-clock-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.85 8.80 L 12.85 12.31 L 15.02 13.56 A 0.85 0.85 0 0 1 14.18 15.04 L 11.15 13.29 L 11.15 8.80 A 0.85 0.85 0 0 1 12.85 8.80 Z',
      fill: 'url(#gicon-alarm-clock-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
