import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'timer-reset',
  name: 'Timer reset',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-timer-reset-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-timer-reset-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 16.96 5.91 A 8.65 8.65 0 1 1 3.54 11.20 L 2.12 10.90 L 6.33 8.24 L 7.40 12.02 L 5.98 11.72 A 6.15 6.15 0 1 0 15.53 7.96 A 1.25 1.25 0 0 1 16.96 5.91 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-timer-reset-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 16.96 5.91 A 8.65 8.65 0 1 1 3.54 11.20 L 2.12 10.90 L 6.33 8.24 L 7.40 12.02 L 5.98 11.72 A 6.15 6.15 0 1 0 15.53 7.96 A 1.25 1.25 0 0 1 16.96 5.91 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-reset-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 6.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-reset-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.9,
      x2: 0,
      y2: 22.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-reset-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.73,
      x2: 0,
      y2: 23.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-reset-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.73,
      x2: 0,
      y2: 16.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-timer-reset-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 16.96 5.91 A 8.65 8.65 0 1 1 3.54 11.20 L 2.12 10.90 L 6.33 8.24 L 7.40 12.02 L 5.98 11.72 A 6.15 6.15 0 1 0 15.53 7.96 A 1.25 1.25 0 0 1 16.96 5.91 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-reset-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.15,
      x2: 0,
      y2: 13.85,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-timer-reset-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.70 2.00 L 13.30 2.00 A 1.10 1.10 0 0 1 14.40 3.10 L 14.40 3.10 A 1.10 1.10 0 0 1 13.30 4.20 L 10.70 4.20 A 1.10 1.10 0 0 1 9.60 3.10 L 9.60 3.10 A 1.10 1.10 0 0 1 10.70 2.00 Z M 18.91 6.51 L 20.51 4.91 A 1.00 1.00 0 0 0 19.09 3.49 L 17.49 5.09 A 1.00 1.00 0 0 0 18.91 6.51 Z',
          fill: 'url(#gicon-timer-reset-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-timer-reset-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 17.58 6.71 A 8.60 8.60 0 1 1 4.24 11.96 L 2.87 11.67 L 6.98 8.99 L 7.95 12.75 L 6.59 12.46 A 6.20 6.20 0 1 0 16.21 8.67 A 1.20 1.20 0 0 1 17.58 6.71 Z',
          fill: 'url(#gicon-timer-reset-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-timer-reset-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-timer-reset-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.70 2.00 L 13.30 2.00 A 1.10 1.10 0 0 1 14.40 3.10 L 14.40 3.10 A 1.10 1.10 0 0 1 13.30 4.20 L 10.70 4.20 A 1.10 1.10 0 0 1 9.60 3.10 L 9.60 3.10 A 1.10 1.10 0 0 1 10.70 2.00 Z M 18.91 6.51 L 20.51 4.91 A 1.00 1.00 0 0 0 19.09 3.49 L 17.49 5.09 A 1.00 1.00 0 0 0 18.91 6.51 Z',
              fill: 'url(#gicon-timer-reset-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 17.58 6.71 A 8.60 8.60 0 1 1 4.24 11.96 L 2.87 11.67 L 6.98 8.99 L 7.95 12.75 L 6.59 12.46 A 6.20 6.20 0 1 0 16.21 8.67 A 1.20 1.20 0 0 1 17.58 6.71 Z',
              fill: 'url(#gicon-timer-reset-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 16.96 5.91 A 8.65 8.65 0 1 1 3.54 11.20 L 2.12 10.90 L 6.33 8.24 L 7.40 12.02 L 5.98 11.72 A 6.15 6.15 0 1 0 15.53 7.96 A 1.25 1.25 0 0 1 16.96 5.91 Z',
      fill: 'url(#gicon-timer-reset-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-timer-reset-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 16.96 5.91 A 8.65 8.65 0 1 1 3.54 11.20 L 2.12 10.90 L 6.33 8.24 L 7.40 12.02 L 5.98 11.72 A 6.15 6.15 0 1 0 15.53 7.96 A 1.25 1.25 0 0 1 16.96 5.91 Z',
          fill: 'none',
          stroke: 'url(#gicon-timer-reset-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.60 13.60 L 15.60 10.60 A 0.85 0.85 0 0 0 14.40 9.40 L 11.40 12.40 A 0.85 0.85 0 0 0 12.60 13.60 Z',
      fill: 'url(#gicon-timer-reset-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
