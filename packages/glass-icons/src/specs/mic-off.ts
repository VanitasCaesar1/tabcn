import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mic-off',
  name: 'Mic off',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mic-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mic-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.00 2.20 L 12.00 2.20 A 3.80 3.80 0 0 1 15.80 6.00 L 15.80 10.60 A 3.80 3.80 0 0 1 12.00 14.40 L 12.00 14.40 A 3.80 3.80 0 0 1 8.20 10.60 L 8.20 6.00 A 3.80 3.80 0 0 1 12.00 2.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mic-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.20 L 12.00 2.20 A 3.80 3.80 0 0 1 15.80 6.00 L 15.80 10.60 A 3.80 3.80 0 0 1 12.00 14.40 L 12.00 14.40 A 3.80 3.80 0 0 1 8.20 10.60 L 8.20 6.00 A 3.80 3.80 0 0 1 12.00 2.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mic-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.96 4.64 L 19.36 22.04 A 1.90 1.90 0 0 0 22.04 19.36 L 4.64 1.96 A 1.90 1.90 0 0 0 1.96 4.64 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.85,
      x2: 0,
      y2: 23,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 14.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 9.76,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 9.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.95,
      x2: 0,
      y2: 21.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mic-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-mic-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 5.45 10.25 A 0.88 0.88 0 0 1 7.20 10.25 L 7.20 11.35 A 4.80 4.80 0 0 0 16.80 11.35 L 16.80 10.25 A 0.88 0.88 0 0 1 18.55 10.25 L 18.55 11.35 A 6.55 6.55 0 0 1 12.88 17.84 L 12.88 20.15 L 15.10 20.15 A 0.88 0.88 0 0 1 15.10 21.90 L 8.90 21.90 A 0.88 0.88 0 0 1 8.90 20.15 L 11.12 20.15 L 11.12 17.84 A 6.55 6.55 0 0 1 5.45 11.35 Z M 12.60 2.85 L 12.60 2.85 A 3.80 3.80 0 0 1 16.40 6.65 L 16.40 11.25 A 3.80 3.80 0 0 1 12.60 15.05 L 12.60 15.05 A 3.80 3.80 0 0 1 8.80 11.25 L 8.80 6.65 A 3.80 3.80 0 0 1 12.60 2.85 Z',
              fill: 'url(#gicon-mic-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-mic-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-mic-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 5.45 10.25 A 0.88 0.88 0 0 1 7.20 10.25 L 7.20 11.35 A 4.80 4.80 0 0 0 16.80 11.35 L 16.80 10.25 A 0.88 0.88 0 0 1 18.55 10.25 L 18.55 11.35 A 6.55 6.55 0 0 1 12.88 17.84 L 12.88 20.15 L 15.10 20.15 A 0.88 0.88 0 0 1 15.10 21.90 L 8.90 21.90 A 0.88 0.88 0 0 1 8.90 20.15 L 11.12 20.15 L 11.12 17.84 A 6.55 6.55 0 0 1 5.45 11.35 Z M 12.60 2.85 L 12.60 2.85 A 3.80 3.80 0 0 1 16.40 6.65 L 16.40 11.25 A 3.80 3.80 0 0 1 12.60 15.05 L 12.60 15.05 A 3.80 3.80 0 0 1 8.80 11.25 L 8.80 6.65 A 3.80 3.80 0 0 1 12.60 2.85 Z',
                  fill: 'url(#gicon-mic-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 12.00 2.20 L 12.00 2.20 A 3.80 3.80 0 0 1 15.80 6.00 L 15.80 10.60 A 3.80 3.80 0 0 1 12.00 14.40 L 12.00 14.40 A 3.80 3.80 0 0 1 8.20 10.60 L 8.20 6.00 A 3.80 3.80 0 0 1 12.00 2.20 Z',
          fill: 'url(#gicon-mic-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 12.00 2.20 L 12.00 2.20 A 3.80 3.80 0 0 1 15.80 6.00 L 15.80 10.60 A 3.80 3.80 0 0 1 12.00 14.40 L 12.00 14.40 A 3.80 3.80 0 0 1 8.20 10.60 L 8.20 6.00 A 3.80 3.80 0 0 1 12.00 2.20 Z M 12.00 2.95 A 3.05 3.05 0 0 0 8.95 6.00 L 8.95 10.60 A 3.05 3.05 0 0 0 12.00 13.65 L 12.00 13.65 A 3.05 3.05 0 0 0 15.05 10.60 L 15.05 6.00 A 3.05 3.05 0 0 0 12.00 2.95 Z',
          fill: 'url(#gicon-mic-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 11.17 5.40 L 12.83 5.40 A 0.67 0.67 0 0 1 13.50 6.07 L 13.50 6.08 A 0.67 0.67 0 0 1 12.83 6.75 L 11.17 6.75 A 0.67 0.67 0 0 1 10.50 6.08 L 10.50 6.07 A 0.67 0.67 0 0 1 11.17 5.40 Z M 11.17 8.00 L 12.83 8.00 A 0.67 0.67 0 0 1 13.50 8.67 L 13.50 8.68 A 0.67 0.67 0 0 1 12.83 9.35 L 11.17 9.35 A 0.67 0.67 0 0 1 10.50 8.68 L 10.50 8.67 A 0.67 0.67 0 0 1 11.17 8.00 Z',
          fill: 'url(#gicon-mic-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.26 4.74 L 19.26 20.74 A 1.05 1.05 0 0 0 20.74 19.26 L 4.74 3.26 A 1.05 1.05 0 0 0 3.26 4.74 Z',
      fill: 'url(#gicon-mic-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
