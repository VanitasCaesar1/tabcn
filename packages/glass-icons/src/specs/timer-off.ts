import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'timer-off',
  name: 'Timer off',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-timer-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-timer-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.20 13.00 A 7.80 7.80 0 1 1 19.80 13.00 A 7.80 7.80 0 1 1 4.20 13.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-timer-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.20 13.00 A 7.80 7.80 0 1 1 19.80 13.00 A 7.80 7.80 0 1 1 4.20 13.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-timer-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.89 4.51 L 19.49 22.11 A 1.85 1.85 0 0 0 22.11 19.49 L 4.51 1.89 A 1.85 1.85 0 0 0 1.89 4.51 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 6.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-off-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 22.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 14.87,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-timer-off-glass-f0',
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
    {
      tag: 'linearGradient',
      id: 'gicon-timer-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-timer-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-timer-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 10.70 2.00 L 13.30 2.00 A 1.10 1.10 0 0 1 14.40 3.10 L 14.40 3.10 A 1.10 1.10 0 0 1 13.30 4.20 L 10.70 4.20 A 1.10 1.10 0 0 1 9.60 3.10 L 9.60 3.10 A 1.10 1.10 0 0 1 10.70 2.00 Z M 18.91 6.51 L 20.51 4.91 A 1.00 1.00 0 0 0 19.09 3.49 L 17.49 5.09 A 1.00 1.00 0 0 0 18.91 6.51 Z',
              fill: 'url(#gicon-timer-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-timer-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 2.80 13.00 A 9.20 9.20 0 1 1 21.20 13.00 A 9.20 9.20 0 1 1 2.80 13.00 Z',
              fill: 'url(#gicon-timer-off-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-timer-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-timer-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 10.70 2.00 L 13.30 2.00 A 1.10 1.10 0 0 1 14.40 3.10 L 14.40 3.10 A 1.10 1.10 0 0 1 13.30 4.20 L 10.70 4.20 A 1.10 1.10 0 0 1 9.60 3.10 L 9.60 3.10 A 1.10 1.10 0 0 1 10.70 2.00 Z M 18.91 6.51 L 20.51 4.91 A 1.00 1.00 0 0 0 19.09 3.49 L 17.49 5.09 A 1.00 1.00 0 0 0 18.91 6.51 Z',
                  fill: 'url(#gicon-timer-off-glass-b0)',
                  fillRule: 'nonzero',
                },
                {
                  tag: 'path',
                  d: 'M 2.80 13.00 A 9.20 9.20 0 1 1 21.20 13.00 A 9.20 9.20 0 1 1 2.80 13.00 Z',
                  fill: 'url(#gicon-timer-off-glass-b1)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 4.20 13.00 A 7.80 7.80 0 1 1 19.80 13.00 A 7.80 7.80 0 1 1 4.20 13.00 Z',
          fill: 'url(#gicon-timer-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 4.20 13.00 A 7.80 7.80 0 1 1 19.80 13.00 A 7.80 7.80 0 1 1 4.20 13.00 Z M 4.95 13.00 A 7.05 7.05 0 1 0 19.05 13.00 A 7.05 7.05 0 1 0 4.95 13.00 Z',
          fill: 'url(#gicon-timer-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 12.60 13.60 L 15.60 10.60 A 0.85 0.85 0 0 0 14.40 9.40 L 11.40 12.40 A 0.85 0.85 0 0 0 12.60 13.60 Z',
          fill: 'url(#gicon-timer-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.09 4.51 L 19.49 20.91 A 1.00 1.00 0 0 0 20.91 19.49 L 4.51 3.09 A 1.00 1.00 0 0 0 3.09 4.51 Z',
      fill: 'url(#gicon-timer-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
