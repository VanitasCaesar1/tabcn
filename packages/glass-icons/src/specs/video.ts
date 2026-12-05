import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'video',
  name: 'Video',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-video-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-video-glass-out',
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
      id: 'gicon-video-glass-in',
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
      tag: 'linearGradient',
      id: 'gicon-video-glass-b0',
      role: 'base',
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
      id: 'gicon-video-glass-g0',
      role: 'glass',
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
      id: 'gicon-video-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-video-glass-f0',
      role: 'mark',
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
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-video-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.00 10.60 Q 14.00 9.60 14.91 9.19 L 19.96 6.94 Q 21.60 6.20 21.60 8.00 L 21.60 16.00 Q 21.60 17.80 19.96 17.06 L 14.91 14.81 Q 14.00 14.40 14.00 13.40 Z M 6.25 6.15 L 13.65 6.15 A 3.40 3.40 0 0 1 17.05 9.55 L 17.05 15.95 A 3.40 3.40 0 0 1 13.65 19.35 L 6.25 19.35 A 3.40 3.40 0 0 1 2.85 15.95 L 2.85 9.55 A 3.40 3.40 0 0 1 6.25 6.15 Z',
          fill: 'url(#gicon-video-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-video-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-video-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.00 10.60 Q 14.00 9.60 14.91 9.19 L 19.96 6.94 Q 21.60 6.20 21.60 8.00 L 21.60 16.00 Q 21.60 17.80 19.96 17.06 L 14.91 14.81 Q 14.00 14.40 14.00 13.40 Z M 6.25 6.15 L 13.65 6.15 A 3.40 3.40 0 0 1 17.05 9.55 L 17.05 15.95 A 3.40 3.40 0 0 1 13.65 19.35 L 6.25 19.35 A 3.40 3.40 0 0 1 2.85 15.95 L 2.85 9.55 A 3.40 3.40 0 0 1 6.25 6.15 Z',
              fill: 'url(#gicon-video-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 5.40 L 13.00 5.40 A 3.40 3.40 0 0 1 16.40 8.80 L 16.40 15.20 A 3.40 3.40 0 0 1 13.00 18.60 L 5.60 18.60 A 3.40 3.40 0 0 1 2.20 15.20 L 2.20 8.80 A 3.40 3.40 0 0 1 5.60 5.40 Z',
      fill: 'url(#gicon-video-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 5.40 L 13.00 5.40 A 3.40 3.40 0 0 1 16.40 8.80 L 16.40 15.20 A 3.40 3.40 0 0 1 13.00 18.60 L 5.60 18.60 A 3.40 3.40 0 0 1 2.20 15.20 L 2.20 8.80 A 3.40 3.40 0 0 1 5.60 5.40 Z M 5.60 6.15 A 2.65 2.65 0 0 0 2.95 8.80 L 2.95 15.20 A 2.65 2.65 0 0 0 5.60 17.85 L 13.00 17.85 A 2.65 2.65 0 0 0 15.65 15.20 L 15.65 8.80 A 2.65 2.65 0 0 0 13.00 6.15 Z',
      fill: 'url(#gicon-video-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.05 9.40 A 1.35 1.35 0 1 1 7.75 9.40 A 1.35 1.35 0 1 1 5.05 9.40 Z',
      fill: 'url(#gicon-video-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
