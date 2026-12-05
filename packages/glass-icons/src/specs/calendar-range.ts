import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'calendar-range',
  name: 'Calendar range',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-calendar-range-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-range-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.50 10.25 Q 2.50 7.75 5.00 7.75 L 19.00 7.75 Q 21.50 7.75 21.50 10.25 L 21.50 18.26 Q 21.50 22.00 17.76 22.00 L 6.24 22.00 Q 2.50 22.00 2.50 18.26 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-range-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.50 10.25 Q 2.50 7.75 5.00 7.75 L 19.00 7.75 Q 21.50 7.75 21.50 10.25 L 21.50 18.26 Q 21.50 22.00 17.76 22.00 L 6.24 22.00 Q 2.50 22.00 2.50 18.26 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-range-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-range-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 6.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-range-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.75,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-range-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.75,
      x2: 0,
      y2: 16.59,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-range-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.6,
      x2: 0,
      y2: 18.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-range-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.90 4.00 L 18.10 4.00 A 3.40 3.40 0 0 1 21.50 7.40 L 21.50 10.10 A 3.40 3.40 0 0 1 18.10 13.50 L 5.90 13.50 A 3.40 3.40 0 0 1 2.50 10.10 L 2.50 7.40 A 3.40 3.40 0 0 1 5.90 4.00 Z',
          fill: 'url(#gicon-calendar-range-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-range-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.25 2.75 L 7.25 6.00 A 0.75 0.75 0 0 0 8.75 6.00 L 8.75 2.75 A 0.75 0.75 0 0 0 7.25 2.75 Z M 15.25 2.75 L 15.25 6.00 A 0.75 0.75 0 0 0 16.75 6.00 L 16.75 2.75 A 0.75 0.75 0 0 0 15.25 2.75 Z',
          fill: 'url(#gicon-calendar-range-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-range-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-calendar-range-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.90 4.00 L 18.10 4.00 A 3.40 3.40 0 0 1 21.50 7.40 L 21.50 10.10 A 3.40 3.40 0 0 1 18.10 13.50 L 5.90 13.50 A 3.40 3.40 0 0 1 2.50 10.10 L 2.50 7.40 A 3.40 3.40 0 0 1 5.90 4.00 Z',
              fill: 'url(#gicon-calendar-range-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.25 2.75 L 7.25 6.00 A 0.75 0.75 0 0 0 8.75 6.00 L 8.75 2.75 A 0.75 0.75 0 0 0 7.25 2.75 Z M 15.25 2.75 L 15.25 6.00 A 0.75 0.75 0 0 0 16.75 6.00 L 16.75 2.75 A 0.75 0.75 0 0 0 15.25 2.75 Z',
              fill: 'url(#gicon-calendar-range-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.50 10.25 Q 2.50 7.75 5.00 7.75 L 19.00 7.75 Q 21.50 7.75 21.50 10.25 L 21.50 18.26 Q 21.50 22.00 17.76 22.00 L 6.24 22.00 Q 2.50 22.00 2.50 18.26 Z',
      fill: 'url(#gicon-calendar-range-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.50 10.25 Q 2.50 7.75 5.00 7.75 L 19.00 7.75 Q 21.50 7.75 21.50 10.25 L 21.50 18.26 Q 21.50 22.00 17.76 22.00 L 6.24 22.00 Q 2.50 22.00 2.50 18.26 Z M 3.25 18.04 Q 3.25 21.25 6.46 21.25 L 17.54 21.25 Q 20.75 21.25 20.75 18.04 L 20.75 10.47 Q 20.75 8.50 18.77 8.50 L 5.22 8.50 Q 3.25 8.50 3.25 10.47 Z',
      fill: 'url(#gicon-calendar-range-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.70 13.60 L 16.30 13.60 A 1.30 1.30 0 0 1 17.60 14.90 L 17.60 14.90 A 1.30 1.30 0 0 1 16.30 16.20 L 7.70 16.20 A 1.30 1.30 0 0 1 6.40 14.90 L 6.40 14.90 A 1.30 1.30 0 0 1 7.70 13.60 Z M 6.60 17.80 A 1.10 1.10 0 1 1 8.80 17.80 A 1.10 1.10 0 1 1 6.60 17.80 Z M 15.20 17.80 A 1.10 1.10 0 1 1 17.40 17.80 A 1.10 1.10 0 1 1 15.20 17.80 Z',
      fill: 'url(#gicon-calendar-range-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
