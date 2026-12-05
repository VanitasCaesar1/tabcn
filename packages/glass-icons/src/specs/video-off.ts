import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'video-off',
  name: 'Video off',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-video-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-video-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 5.40 L 13.00 5.40 A 3.40 3.40 0 0 1 16.40 8.80 L 16.40 15.20 A 3.40 3.40 0 0 1 13.00 18.60 L 5.60 18.60 A 3.40 3.40 0 0 1 2.20 15.20 L 2.20 8.80 A 3.40 3.40 0 0 1 5.60 5.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-video-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 5.40 L 13.00 5.40 A 3.40 3.40 0 0 1 16.40 8.80 L 16.40 15.20 A 3.40 3.40 0 0 1 13.00 18.60 L 5.60 18.60 A 3.40 3.40 0 0 1 2.20 15.20 L 2.20 8.80 A 3.40 3.40 0 0 1 5.60 5.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-video-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.76 4.44 L 19.56 22.24 A 1.90 1.90 0 0 0 22.24 19.56 L 4.44 1.76 A 1.90 1.90 0 0 0 1.76 4.44 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-video-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.15,
      x2: 0,
      y2: 19.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-video-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-video-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-video-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.05,
      x2: 0,
      y2: 10.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-video-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.75,
      x2: 0,
      y2: 21.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-video-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-video-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 14.00 10.60 Q 14.00 9.60 14.91 9.19 L 19.96 6.94 Q 21.60 6.20 21.60 8.00 L 21.60 16.00 Q 21.60 17.80 19.96 17.06 L 14.91 14.81 Q 14.00 14.40 14.00 13.40 Z M 6.25 6.15 L 13.65 6.15 A 3.40 3.40 0 0 1 17.05 9.55 L 17.05 15.95 A 3.40 3.40 0 0 1 13.65 19.35 L 6.25 19.35 A 3.40 3.40 0 0 1 2.85 15.95 L 2.85 9.55 A 3.40 3.40 0 0 1 6.25 6.15 Z',
              fill: 'url(#gicon-video-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-video-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-video-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 14.00 10.60 Q 14.00 9.60 14.91 9.19 L 19.96 6.94 Q 21.60 6.20 21.60 8.00 L 21.60 16.00 Q 21.60 17.80 19.96 17.06 L 14.91 14.81 Q 14.00 14.40 14.00 13.40 Z M 6.25 6.15 L 13.65 6.15 A 3.40 3.40 0 0 1 17.05 9.55 L 17.05 15.95 A 3.40 3.40 0 0 1 13.65 19.35 L 6.25 19.35 A 3.40 3.40 0 0 1 2.85 15.95 L 2.85 9.55 A 3.40 3.40 0 0 1 6.25 6.15 Z',
                  fill: 'url(#gicon-video-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 5.60 5.40 L 13.00 5.40 A 3.40 3.40 0 0 1 16.40 8.80 L 16.40 15.20 A 3.40 3.40 0 0 1 13.00 18.60 L 5.60 18.60 A 3.40 3.40 0 0 1 2.20 15.20 L 2.20 8.80 A 3.40 3.40 0 0 1 5.60 5.40 Z',
          fill: 'url(#gicon-video-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 5.60 5.40 L 13.00 5.40 A 3.40 3.40 0 0 1 16.40 8.80 L 16.40 15.20 A 3.40 3.40 0 0 1 13.00 18.60 L 5.60 18.60 A 3.40 3.40 0 0 1 2.20 15.20 L 2.20 8.80 A 3.40 3.40 0 0 1 5.60 5.40 Z M 5.60 6.15 A 2.65 2.65 0 0 0 2.95 8.80 L 2.95 15.20 A 2.65 2.65 0 0 0 5.60 17.85 L 13.00 17.85 A 2.65 2.65 0 0 0 15.65 15.20 L 15.65 8.80 A 2.65 2.65 0 0 0 13.00 6.15 Z',
          fill: 'url(#gicon-video-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 5.05 9.40 A 1.35 1.35 0 1 1 7.75 9.40 A 1.35 1.35 0 1 1 5.05 9.40 Z',
          fill: 'url(#gicon-video-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.06 4.54 L 19.46 20.94 A 1.05 1.05 0 0 0 20.94 19.46 L 4.54 3.06 A 1.05 1.05 0 0 0 3.06 4.54 Z',
      fill: 'url(#gicon-video-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
