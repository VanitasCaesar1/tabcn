import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'keyboard-off',
  name: 'Keyboard off',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-keyboard-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-keyboard-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 6.60 L 18.20 6.60 A 2.20 2.20 0 0 1 20.40 8.80 L 20.40 15.20 A 2.20 2.20 0 0 1 18.20 17.40 L 5.80 17.40 A 2.20 2.20 0 0 1 3.60 15.20 L 3.60 8.80 A 2.20 2.20 0 0 1 5.80 6.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-keyboard-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 6.60 L 18.20 6.60 A 2.20 2.20 0 0 1 20.40 8.80 L 20.40 15.20 A 2.20 2.20 0 0 1 18.20 17.40 L 5.80 17.40 A 2.20 2.20 0 0 1 3.60 15.20 L 3.60 8.80 A 2.20 2.20 0 0 1 5.80 6.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-keyboard-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.68 1.12 L 22.28 18.72 A 2.10 2.10 0 0 1 19.32 21.68 L 1.72 4.08 A 2.10 2.10 0 0 1 4.68 1.12 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 13.3,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-keyboard-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-keyboard-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 5.20 L 18.60 5.20 A 3.20 3.20 0 0 1 21.80 8.40 L 21.80 15.60 A 3.20 3.20 0 0 1 18.60 18.80 L 5.40 18.80 A 3.20 3.20 0 0 1 2.20 15.60 L 2.20 8.40 A 3.20 3.20 0 0 1 5.40 5.20 Z',
              fill: 'url(#gicon-keyboard-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-keyboard-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-keyboard-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 5.40 5.20 L 18.60 5.20 A 3.20 3.20 0 0 1 21.80 8.40 L 21.80 15.60 A 3.20 3.20 0 0 1 18.60 18.80 L 5.40 18.80 A 3.20 3.20 0 0 1 2.20 15.60 L 2.20 8.40 A 3.20 3.20 0 0 1 5.40 5.20 Z',
                  fill: 'url(#gicon-keyboard-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 5.80 6.60 L 18.20 6.60 A 2.20 2.20 0 0 1 20.40 8.80 L 20.40 15.20 A 2.20 2.20 0 0 1 18.20 17.40 L 5.80 17.40 A 2.20 2.20 0 0 1 3.60 15.20 L 3.60 8.80 A 2.20 2.20 0 0 1 5.80 6.60 Z',
          fill: 'url(#gicon-keyboard-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 5.80 6.60 L 18.20 6.60 A 2.20 2.20 0 0 1 20.40 8.80 L 20.40 15.20 A 2.20 2.20 0 0 1 18.20 17.40 L 5.80 17.40 A 2.20 2.20 0 0 1 3.60 15.20 L 3.60 8.80 A 2.20 2.20 0 0 1 5.80 6.60 Z M 5.80 7.35 A 1.45 1.45 0 0 0 4.35 8.80 L 4.35 15.20 A 1.45 1.45 0 0 0 5.80 16.65 L 18.20 16.65 A 1.45 1.45 0 0 0 19.65 15.20 L 19.65 8.80 A 1.45 1.45 0 0 0 18.20 7.35 Z',
          fill: 'url(#gicon-keyboard-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 6.20 8.40 L 7.00 8.40 A 0.60 0.60 0 0 1 7.60 9.00 L 7.60 9.80 A 0.60 0.60 0 0 1 7.00 10.40 L 6.20 10.40 A 0.60 0.60 0 0 1 5.60 9.80 L 5.60 9.00 A 0.60 0.60 0 0 1 6.20 8.40 Z M 9.60 8.40 L 10.40 8.40 A 0.60 0.60 0 0 1 11.00 9.00 L 11.00 9.80 A 0.60 0.60 0 0 1 10.40 10.40 L 9.60 10.40 A 0.60 0.60 0 0 1 9.00 9.80 L 9.00 9.00 A 0.60 0.60 0 0 1 9.60 8.40 Z M 13.00 8.40 L 13.80 8.40 A 0.60 0.60 0 0 1 14.40 9.00 L 14.40 9.80 A 0.60 0.60 0 0 1 13.80 10.40 L 13.00 10.40 A 0.60 0.60 0 0 1 12.40 9.80 L 12.40 9.00 A 0.60 0.60 0 0 1 13.00 8.40 Z M 16.40 8.40 L 17.80 8.40 A 0.60 0.60 0 0 1 18.40 9.00 L 18.40 9.80 A 0.60 0.60 0 0 1 17.80 10.40 L 16.40 10.40 A 0.60 0.60 0 0 1 15.80 9.80 L 15.80 9.00 A 0.60 0.60 0 0 1 16.40 8.40 Z M 6.20 13.00 L 7.40 13.00 A 0.60 0.60 0 0 1 8.00 13.60 L 8.00 14.40 A 0.60 0.60 0 0 1 7.40 15.00 L 6.20 15.00 A 0.60 0.60 0 0 1 5.60 14.40 L 5.60 13.60 A 0.60 0.60 0 0 1 6.20 13.00 Z M 10.10 13.00 L 13.90 13.00 A 0.70 0.70 0 0 1 14.60 13.70 L 14.60 14.30 A 0.70 0.70 0 0 1 13.90 15.00 L 10.10 15.00 A 0.70 0.70 0 0 1 9.40 14.30 L 9.40 13.70 A 0.70 0.70 0 0 1 10.10 13.00 Z M 16.60 13.00 L 17.80 13.00 A 0.60 0.60 0 0 1 18.40 13.60 L 18.40 14.40 A 0.60 0.60 0 0 1 17.80 15.00 L 16.60 15.00 A 0.60 0.60 0 0 1 16.00 14.40 L 16.00 13.60 A 0.60 0.60 0 0 1 16.60 13.00 Z',
          fill: 'url(#gicon-keyboard-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.51 2.49 L 20.91 18.89 A 1.00 1.00 0 0 1 19.49 20.31 L 3.09 3.91 A 1.00 1.00 0 0 1 4.51 2.49 Z',
      fill: 'url(#gicon-keyboard-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
