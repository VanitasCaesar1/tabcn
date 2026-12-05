import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'camera-off',
  name: 'Camera off',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-camera-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-camera-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 5.60 L 18.00 5.60 A 3.60 3.60 0 0 1 21.60 9.20 L 21.60 16.40 A 3.60 3.60 0 0 1 18.00 20.00 L 6.00 20.00 A 3.60 3.60 0 0 1 2.40 16.40 L 2.40 9.20 A 3.60 3.60 0 0 1 6.00 5.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-camera-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 5.60 L 18.00 5.60 A 3.60 3.60 0 0 1 21.60 9.20 L 21.60 16.40 A 3.60 3.60 0 0 1 18.00 20.00 L 6.00 20.00 A 3.60 3.60 0 0 1 2.40 16.40 L 2.40 9.20 A 3.60 3.60 0 0 1 6.00 5.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-camera-off-glass-cut',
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
      id: 'gicon-camera-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 14.53,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-camera-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-camera-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 9.40 5.60 Q 8.40 5.60 8.94 4.76 L 9.26 4.24 Q 9.80 3.40 10.80 3.40 L 13.20 3.40 Q 14.20 3.40 14.74 4.24 L 15.06 4.76 Q 15.60 5.60 14.60 5.60 Z M 6.70 6.30 L 18.50 6.30 A 3.60 3.60 0 0 1 22.10 9.90 L 22.10 17.00 A 3.60 3.60 0 0 1 18.50 20.60 L 6.70 20.60 A 3.60 3.60 0 0 1 3.10 17.00 L 3.10 9.90 A 3.60 3.60 0 0 1 6.70 6.30 Z',
              fill: 'url(#gicon-camera-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-camera-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-camera-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 9.40 5.60 Q 8.40 5.60 8.94 4.76 L 9.26 4.24 Q 9.80 3.40 10.80 3.40 L 13.20 3.40 Q 14.20 3.40 14.74 4.24 L 15.06 4.76 Q 15.60 5.60 14.60 5.60 Z M 6.70 6.30 L 18.50 6.30 A 3.60 3.60 0 0 1 22.10 9.90 L 22.10 17.00 A 3.60 3.60 0 0 1 18.50 20.60 L 6.70 20.60 A 3.60 3.60 0 0 1 3.10 17.00 L 3.10 9.90 A 3.60 3.60 0 0 1 6.70 6.30 Z',
                  fill: 'url(#gicon-camera-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 6.00 5.60 L 18.00 5.60 A 3.60 3.60 0 0 1 21.60 9.20 L 21.60 16.40 A 3.60 3.60 0 0 1 18.00 20.00 L 6.00 20.00 A 3.60 3.60 0 0 1 2.40 16.40 L 2.40 9.20 A 3.60 3.60 0 0 1 6.00 5.60 Z',
          fill: 'url(#gicon-camera-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 6.00 5.60 L 18.00 5.60 A 3.60 3.60 0 0 1 21.60 9.20 L 21.60 16.40 A 3.60 3.60 0 0 1 18.00 20.00 L 6.00 20.00 A 3.60 3.60 0 0 1 2.40 16.40 L 2.40 9.20 A 3.60 3.60 0 0 1 6.00 5.60 Z M 6.00 6.35 A 2.85 2.85 0 0 0 3.15 9.20 L 3.15 16.40 A 2.85 2.85 0 0 0 6.00 19.25 L 18.00 19.25 A 2.85 2.85 0 0 0 20.85 16.40 L 20.85 9.20 A 2.85 2.85 0 0 0 18.00 6.35 Z',
          fill: 'url(#gicon-camera-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 8.60 12.80 A 3.40 3.40 0 1 1 15.40 12.80 A 3.40 3.40 0 1 1 8.60 12.80 Z',
          fill: 'url(#gicon-camera-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.09 4.51 L 19.49 20.91 A 1.00 1.00 0 0 0 20.91 19.49 L 4.51 3.09 A 1.00 1.00 0 0 0 3.09 4.51 Z',
      fill: 'url(#gicon-camera-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
