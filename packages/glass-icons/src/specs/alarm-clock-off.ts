import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'alarm-clock-off',
  name: 'Alarm clock off',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-alarm-clock-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-alarm-clock-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 12.80 A 7.60 7.60 0 1 1 19.60 12.80 A 7.60 7.60 0 1 1 4.40 12.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-alarm-clock-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 12.80 A 7.60 7.60 0 1 1 19.60 12.80 A 7.60 7.60 0 1 1 4.40 12.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-alarm-clock-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.51 1.69 L 22.11 19.29 A 1.85 1.85 0 0 1 19.49 21.91 L 1.89 4.31 A 1.85 1.85 0 0 1 4.51 1.69 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 14.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 15.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alarm-clock-off-glass-fa0',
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
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-alarm-clock-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-alarm-clock-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 4.16 7.13 Q 3.40 6.20 4.25 5.35 L 5.35 4.25 Q 6.20 3.40 7.13 4.16 L 7.47 4.44 Q 8.40 5.20 7.55 6.05 L 6.05 7.55 Q 5.20 8.40 4.44 7.47 Z M 16.45 6.05 Q 15.60 5.20 16.53 4.44 L 16.87 4.16 Q 17.80 3.40 18.65 4.25 L 19.75 5.35 Q 20.60 6.20 19.84 7.13 L 19.56 7.47 Q 18.80 8.40 17.95 7.55 Z M 8.01 19.27 L 6.01 21.67 A 1.05 1.05 0 0 1 4.39 20.33 L 6.39 17.93 A 1.05 1.05 0 0 1 8.01 19.27 Z M 17.61 17.93 L 19.61 20.33 A 1.05 1.05 0 0 1 17.99 21.67 L 15.99 19.27 A 1.05 1.05 0 0 1 17.61 17.93 Z M 5.00 13.50 A 7.60 7.60 0 1 1 20.20 13.50 A 7.60 7.60 0 1 1 5.00 13.50 Z',
              fill: 'url(#gicon-alarm-clock-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-alarm-clock-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-alarm-clock-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 4.16 7.13 Q 3.40 6.20 4.25 5.35 L 5.35 4.25 Q 6.20 3.40 7.13 4.16 L 7.47 4.44 Q 8.40 5.20 7.55 6.05 L 6.05 7.55 Q 5.20 8.40 4.44 7.47 Z M 16.45 6.05 Q 15.60 5.20 16.53 4.44 L 16.87 4.16 Q 17.80 3.40 18.65 4.25 L 19.75 5.35 Q 20.60 6.20 19.84 7.13 L 19.56 7.47 Q 18.80 8.40 17.95 7.55 Z M 8.01 19.27 L 6.01 21.67 A 1.05 1.05 0 0 1 4.39 20.33 L 6.39 17.93 A 1.05 1.05 0 0 1 8.01 19.27 Z M 17.61 17.93 L 19.61 20.33 A 1.05 1.05 0 0 1 17.99 21.67 L 15.99 19.27 A 1.05 1.05 0 0 1 17.61 17.93 Z M 5.00 13.50 A 7.60 7.60 0 1 1 20.20 13.50 A 7.60 7.60 0 1 1 5.00 13.50 Z',
                  fill: 'url(#gicon-alarm-clock-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 4.40 12.80 A 7.60 7.60 0 1 1 19.60 12.80 A 7.60 7.60 0 1 1 4.40 12.80 Z',
          fill: 'url(#gicon-alarm-clock-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 4.40 12.80 A 7.60 7.60 0 1 1 19.60 12.80 A 7.60 7.60 0 1 1 4.40 12.80 Z M 5.15 12.80 A 6.85 6.85 0 1 0 18.85 12.80 A 6.85 6.85 0 1 0 5.15 12.80 Z',
          fill: 'url(#gicon-alarm-clock-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 12.85 8.60 L 12.85 11.95 L 15.40 11.95 A 0.85 0.85 0 0 1 15.40 13.65 L 11.15 13.65 L 11.15 8.60 A 0.85 0.85 0 0 1 12.85 8.60 Z',
          fill: 'url(#gicon-alarm-clock-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.47 2.93 L 20.87 19.33 A 0.95 0.95 0 0 1 19.53 20.67 L 3.13 4.27 A 0.95 0.95 0 0 1 4.47 2.93 Z',
      fill: 'url(#gicon-alarm-clock-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
