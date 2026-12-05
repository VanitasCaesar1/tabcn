import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'calendar-off',
  name: 'Calendar off',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-calendar-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 7.20 L 17.60 7.20 A 3.00 3.00 0 0 1 20.60 10.20 L 20.60 17.60 A 3.00 3.00 0 0 1 17.60 20.60 L 6.00 20.60 A 3.00 3.00 0 0 1 3.00 17.60 L 3.00 10.20 A 3.00 3.00 0 0 1 6.00 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 7.20 L 17.60 7.20 A 3.00 3.00 0 0 1 20.60 10.20 L 20.60 17.60 A 3.00 3.00 0 0 1 17.60 20.60 L 6.00 20.60 A 3.00 3.00 0 0 1 3.00 17.60 L 3.00 10.20 A 3.00 3.00 0 0 1 6.00 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.45 1.35 L 22.45 19.35 A 2.05 2.05 0 0 1 19.55 22.25 L 1.55 4.25 A 2.05 2.05 0 0 1 4.45 1.35 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 15.51,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.4,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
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
      mask: 'url(#gicon-calendar-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-calendar-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 7.90 2.00 L 7.90 2.00 A 1.10 1.10 0 0 1 9.00 3.10 L 9.00 4.90 A 1.10 1.10 0 0 1 7.90 6.00 L 7.90 6.00 A 1.10 1.10 0 0 1 6.80 4.90 L 6.80 3.10 A 1.10 1.10 0 0 1 7.90 2.00 Z M 15.90 2.00 L 15.90 2.00 A 1.10 1.10 0 0 1 17.00 3.10 L 17.00 4.90 A 1.10 1.10 0 0 1 15.90 6.00 L 15.90 6.00 A 1.10 1.10 0 0 1 14.80 4.90 L 14.80 3.10 A 1.10 1.10 0 0 1 15.90 2.00 Z M 5.60 3.80 L 18.40 3.80 A 2.40 2.40 0 0 1 20.80 6.20 L 20.80 6.80 A 2.40 2.40 0 0 1 18.40 9.20 L 5.60 9.20 A 2.40 2.40 0 0 1 3.20 6.80 L 3.20 6.20 A 2.40 2.40 0 0 1 5.60 3.80 Z M 6.80 8.00 L 18.40 8.00 A 3.00 3.00 0 0 1 21.40 11.00 L 21.40 18.40 A 3.00 3.00 0 0 1 18.40 21.40 L 6.80 21.40 A 3.00 3.00 0 0 1 3.80 18.40 L 3.80 11.00 A 3.00 3.00 0 0 1 6.80 8.00 Z',
              fill: 'url(#gicon-calendar-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-calendar-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-calendar-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 7.90 2.00 L 7.90 2.00 A 1.10 1.10 0 0 1 9.00 3.10 L 9.00 4.90 A 1.10 1.10 0 0 1 7.90 6.00 L 7.90 6.00 A 1.10 1.10 0 0 1 6.80 4.90 L 6.80 3.10 A 1.10 1.10 0 0 1 7.90 2.00 Z M 15.90 2.00 L 15.90 2.00 A 1.10 1.10 0 0 1 17.00 3.10 L 17.00 4.90 A 1.10 1.10 0 0 1 15.90 6.00 L 15.90 6.00 A 1.10 1.10 0 0 1 14.80 4.90 L 14.80 3.10 A 1.10 1.10 0 0 1 15.90 2.00 Z M 5.60 3.80 L 18.40 3.80 A 2.40 2.40 0 0 1 20.80 6.20 L 20.80 6.80 A 2.40 2.40 0 0 1 18.40 9.20 L 5.60 9.20 A 2.40 2.40 0 0 1 3.20 6.80 L 3.20 6.20 A 2.40 2.40 0 0 1 5.60 3.80 Z M 6.80 8.00 L 18.40 8.00 A 3.00 3.00 0 0 1 21.40 11.00 L 21.40 18.40 A 3.00 3.00 0 0 1 18.40 21.40 L 6.80 21.40 A 3.00 3.00 0 0 1 3.80 18.40 L 3.80 11.00 A 3.00 3.00 0 0 1 6.80 8.00 Z',
                  fill: 'url(#gicon-calendar-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 6.00 7.20 L 17.60 7.20 A 3.00 3.00 0 0 1 20.60 10.20 L 20.60 17.60 A 3.00 3.00 0 0 1 17.60 20.60 L 6.00 20.60 A 3.00 3.00 0 0 1 3.00 17.60 L 3.00 10.20 A 3.00 3.00 0 0 1 6.00 7.20 Z',
          fill: 'url(#gicon-calendar-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 6.00 7.20 L 17.60 7.20 A 3.00 3.00 0 0 1 20.60 10.20 L 20.60 17.60 A 3.00 3.00 0 0 1 17.60 20.60 L 6.00 20.60 A 3.00 3.00 0 0 1 3.00 17.60 L 3.00 10.20 A 3.00 3.00 0 0 1 6.00 7.20 Z M 6.00 7.95 A 2.25 2.25 0 0 0 3.75 10.20 L 3.75 17.60 A 2.25 2.25 0 0 0 6.00 19.85 L 17.60 19.85 A 2.25 2.25 0 0 0 19.85 17.60 L 19.85 10.20 A 2.25 2.25 0 0 0 17.60 7.95 Z',
          fill: 'url(#gicon-calendar-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 6.75 10.40 L 11.45 10.40 A 0.75 0.75 0 0 1 12.20 11.15 L 12.20 11.20 A 0.75 0.75 0 0 1 11.45 11.95 L 6.75 11.95 A 0.75 0.75 0 0 1 6.00 11.20 L 6.00 11.15 A 0.75 0.75 0 0 1 6.75 10.40 Z M 6.75 13.40 L 9.85 13.40 A 0.75 0.75 0 0 1 10.60 14.15 L 10.60 14.20 A 0.75 0.75 0 0 1 9.85 14.95 L 6.75 14.95 A 0.75 0.75 0 0 1 6.00 14.20 L 6.00 14.15 A 0.75 0.75 0 0 1 6.75 13.40 Z M 6.75 16.40 L 9.05 16.40 A 0.75 0.75 0 0 1 9.80 17.15 L 9.80 17.20 A 0.75 0.75 0 0 1 9.05 17.95 L 6.75 17.95 A 0.75 0.75 0 0 1 6.00 17.20 L 6.00 17.15 A 0.75 0.75 0 0 1 6.75 16.40 Z',
          fill: 'url(#gicon-calendar-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.31 2.69 L 21.11 19.49 A 1.00 1.00 0 0 1 19.69 20.91 L 2.89 4.11 A 1.00 1.00 0 0 1 4.31 2.69 Z',
      fill: 'url(#gicon-calendar-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
