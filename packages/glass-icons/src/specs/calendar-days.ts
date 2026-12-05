import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'calendar-days',
  name: 'Calendar days',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-calendar-days-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-calendar-days-glass-out',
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
      id: 'gicon-calendar-days-glass-in',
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
      id: 'gicon-calendar-days-glass-b0',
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
      id: 'gicon-calendar-days-glass-b1',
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
      id: 'gicon-calendar-days-glass-g0',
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
      id: 'gicon-calendar-days-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.75,
      x2: 0,
      y2: 16.59,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-calendar-days-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 17.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-days-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.90 4.00 L 18.10 4.00 A 3.40 3.40 0 0 1 21.50 7.40 L 21.50 10.10 A 3.40 3.40 0 0 1 18.10 13.50 L 5.90 13.50 A 3.40 3.40 0 0 1 2.50 10.10 L 2.50 7.40 A 3.40 3.40 0 0 1 5.90 4.00 Z',
          fill: 'url(#gicon-calendar-days-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-days-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.25 2.75 L 7.25 6.00 A 0.75 0.75 0 0 0 8.75 6.00 L 8.75 2.75 A 0.75 0.75 0 0 0 7.25 2.75 Z M 15.25 2.75 L 15.25 6.00 A 0.75 0.75 0 0 0 16.75 6.00 L 16.75 2.75 A 0.75 0.75 0 0 0 15.25 2.75 Z',
          fill: 'url(#gicon-calendar-days-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-calendar-days-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-calendar-days-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.90 4.00 L 18.10 4.00 A 3.40 3.40 0 0 1 21.50 7.40 L 21.50 10.10 A 3.40 3.40 0 0 1 18.10 13.50 L 5.90 13.50 A 3.40 3.40 0 0 1 2.50 10.10 L 2.50 7.40 A 3.40 3.40 0 0 1 5.90 4.00 Z',
              fill: 'url(#gicon-calendar-days-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.25 2.75 L 7.25 6.00 A 0.75 0.75 0 0 0 8.75 6.00 L 8.75 2.75 A 0.75 0.75 0 0 0 7.25 2.75 Z M 15.25 2.75 L 15.25 6.00 A 0.75 0.75 0 0 0 16.75 6.00 L 16.75 2.75 A 0.75 0.75 0 0 0 15.25 2.75 Z',
              fill: 'url(#gicon-calendar-days-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.50 10.25 Q 2.50 7.75 5.00 7.75 L 19.00 7.75 Q 21.50 7.75 21.50 10.25 L 21.50 18.26 Q 21.50 22.00 17.76 22.00 L 6.24 22.00 Q 2.50 22.00 2.50 18.26 Z',
      fill: 'url(#gicon-calendar-days-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.50 10.25 Q 2.50 7.75 5.00 7.75 L 19.00 7.75 Q 21.50 7.75 21.50 10.25 L 21.50 18.26 Q 21.50 22.00 17.76 22.00 L 6.24 22.00 Q 2.50 22.00 2.50 18.26 Z M 3.25 18.04 Q 3.25 21.25 6.46 21.25 L 17.54 21.25 Q 20.75 21.25 20.75 18.04 L 20.75 10.47 Q 20.75 8.50 18.77 8.50 L 5.22 8.50 Q 3.25 8.50 3.25 10.47 Z',
      fill: 'url(#gicon-calendar-days-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.85 11.60 L 7.65 11.60 A 0.75 0.75 0 0 1 8.40 12.35 L 8.40 13.15 A 0.75 0.75 0 0 1 7.65 13.90 L 6.85 13.90 A 0.75 0.75 0 0 1 6.10 13.15 L 6.10 12.35 A 0.75 0.75 0 0 1 6.85 11.60 Z M 11.60 11.60 L 12.40 11.60 A 0.75 0.75 0 0 1 13.15 12.35 L 13.15 13.15 A 0.75 0.75 0 0 1 12.40 13.90 L 11.60 13.90 A 0.75 0.75 0 0 1 10.85 13.15 L 10.85 12.35 A 0.75 0.75 0 0 1 11.60 11.60 Z M 16.35 11.60 L 17.15 11.60 A 0.75 0.75 0 0 1 17.90 12.35 L 17.90 13.15 A 0.75 0.75 0 0 1 17.15 13.90 L 16.35 13.90 A 0.75 0.75 0 0 1 15.60 13.15 L 15.60 12.35 A 0.75 0.75 0 0 1 16.35 11.60 Z M 6.85 15.60 L 7.65 15.60 A 0.75 0.75 0 0 1 8.40 16.35 L 8.40 17.15 A 0.75 0.75 0 0 1 7.65 17.90 L 6.85 17.90 A 0.75 0.75 0 0 1 6.10 17.15 L 6.10 16.35 A 0.75 0.75 0 0 1 6.85 15.60 Z M 11.60 15.60 L 12.40 15.60 A 0.75 0.75 0 0 1 13.15 16.35 L 13.15 17.15 A 0.75 0.75 0 0 1 12.40 17.90 L 11.60 17.90 A 0.75 0.75 0 0 1 10.85 17.15 L 10.85 16.35 A 0.75 0.75 0 0 1 11.60 15.60 Z M 16.35 15.60 L 17.15 15.60 A 0.75 0.75 0 0 1 17.90 16.35 L 17.90 17.15 A 0.75 0.75 0 0 1 17.15 17.90 L 16.35 17.90 A 0.75 0.75 0 0 1 15.60 17.15 L 15.60 16.35 A 0.75 0.75 0 0 1 16.35 15.60 Z',
      fill: 'url(#gicon-calendar-days-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
