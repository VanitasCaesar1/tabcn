import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'timer',
  name: 'Timer',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-timer-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-timer-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.80 13.40 A 7.20 7.20 0 1 1 19.20 13.40 A 7.20 7.20 0 1 1 4.80 13.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-timer-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.80 13.40 A 7.20 7.20 0 1 1 19.20 13.40 A 7.20 7.20 0 1 1 4.80 13.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 8.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-glass-b2',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 15.13,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.9,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-timer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.50 2.00 L 13.50 2.00 A 1.20 1.20 0 0 1 14.70 3.20 L 14.70 3.30 A 1.20 1.20 0 0 1 13.50 4.50 L 10.50 4.50 A 1.20 1.20 0 0 1 9.30 3.30 L 9.30 3.20 A 1.20 1.20 0 0 1 10.50 2.00 Z M 11.70 3.60 L 12.30 3.60 A 0.90 0.90 0 0 1 13.20 4.50 L 13.20 5.50 A 0.90 0.90 0 0 1 12.30 6.40 L 11.70 6.40 A 0.90 0.90 0 0 1 10.80 5.50 L 10.80 4.50 A 0.90 0.90 0 0 1 11.70 3.60 Z',
          fill: 'url(#gicon-timer-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-timer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.01 8.41 L 20.11 6.31 A 1.15 1.15 0 0 0 18.49 4.69 L 16.39 6.79 A 1.15 1.15 0 0 0 18.01 8.41 Z',
          fill: 'url(#gicon-timer-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-timer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 13.40 A 8.60 8.60 0 1 1 20.60 13.40 A 8.60 8.60 0 1 1 3.40 13.40 Z',
          fill: 'url(#gicon-timer-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-timer-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-timer-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.50 2.00 L 13.50 2.00 A 1.20 1.20 0 0 1 14.70 3.20 L 14.70 3.30 A 1.20 1.20 0 0 1 13.50 4.50 L 10.50 4.50 A 1.20 1.20 0 0 1 9.30 3.30 L 9.30 3.20 A 1.20 1.20 0 0 1 10.50 2.00 Z M 11.70 3.60 L 12.30 3.60 A 0.90 0.90 0 0 1 13.20 4.50 L 13.20 5.50 A 0.90 0.90 0 0 1 12.30 6.40 L 11.70 6.40 A 0.90 0.90 0 0 1 10.80 5.50 L 10.80 4.50 A 0.90 0.90 0 0 1 11.70 3.60 Z',
              fill: 'url(#gicon-timer-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 18.01 8.41 L 20.11 6.31 A 1.15 1.15 0 0 0 18.49 4.69 L 16.39 6.79 A 1.15 1.15 0 0 0 18.01 8.41 Z',
              fill: 'url(#gicon-timer-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.40 13.40 A 8.60 8.60 0 1 1 20.60 13.40 A 8.60 8.60 0 1 1 3.40 13.40 Z',
              fill: 'url(#gicon-timer-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.80 13.40 A 7.20 7.20 0 1 1 19.20 13.40 A 7.20 7.20 0 1 1 4.80 13.40 Z',
      fill: 'url(#gicon-timer-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.80 13.40 A 7.20 7.20 0 1 1 19.20 13.40 A 7.20 7.20 0 1 1 4.80 13.40 Z M 5.55 13.40 A 6.45 6.45 0 1 0 18.45 13.40 A 6.45 6.45 0 1 0 5.55 13.40 Z',
      fill: 'url(#gicon-timer-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.67 14.00 L 15.87 10.40 A 0.90 0.90 0 0 0 14.53 9.20 L 11.33 12.80 A 0.90 0.90 0 0 0 12.67 14.00 Z M 10.45 13.40 A 1.55 1.55 0 1 1 13.55 13.40 A 1.55 1.55 0 1 1 10.45 13.40 Z',
      fill: 'url(#gicon-timer-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
