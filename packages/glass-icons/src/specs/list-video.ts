import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'list-video',
  name: 'List video',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-list-video-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-list-video-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 14.00 13.65 Q 14.00 12.60 14.91 13.13 L 20.29 16.27 Q 21.20 16.80 20.29 17.33 L 14.91 20.47 Q 14.00 21.00 14.00 19.95 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-list-video-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 14.00 13.65 Q 14.00 12.60 14.91 13.13 L 20.29 16.27 Q 21.20 16.80 20.29 17.33 L 14.91 20.47 Q 14.00 21.00 14.00 19.95 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-video-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-video-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.4,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-video-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-list-video-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.6,
      x2: 0,
      y2: 17.81,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-list-video-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.80 4.80 L 17.00 4.80 A 1.20 1.20 0 0 1 18.20 6.00 L 18.20 6.00 A 1.20 1.20 0 0 1 17.00 7.20 L 3.80 7.20 A 1.20 1.20 0 0 1 2.60 6.00 L 2.60 6.00 A 1.20 1.20 0 0 1 3.80 4.80 Z M 3.80 10.60 L 10.80 10.60 A 1.20 1.20 0 0 1 12.00 11.80 L 12.00 11.80 A 1.20 1.20 0 0 1 10.80 13.00 L 3.80 13.00 A 1.20 1.20 0 0 1 2.60 11.80 L 2.60 11.80 A 1.20 1.20 0 0 1 3.80 10.60 Z M 3.80 16.40 L 9.60 16.40 A 1.20 1.20 0 0 1 10.80 17.60 L 10.80 17.60 A 1.20 1.20 0 0 1 9.60 18.80 L 3.80 18.80 A 1.20 1.20 0 0 1 2.60 17.60 L 2.60 17.60 A 1.20 1.20 0 0 1 3.80 16.40 Z',
          fill: 'url(#gicon-list-video-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-list-video-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.80 14.40 Q 14.80 13.40 15.67 13.90 L 20.93 16.90 Q 21.80 17.40 20.93 17.90 L 15.67 20.90 Q 14.80 21.40 14.80 20.40 Z',
          fill: 'url(#gicon-list-video-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-list-video-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-list-video-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.80 4.80 L 17.00 4.80 A 1.20 1.20 0 0 1 18.20 6.00 L 18.20 6.00 A 1.20 1.20 0 0 1 17.00 7.20 L 3.80 7.20 A 1.20 1.20 0 0 1 2.60 6.00 L 2.60 6.00 A 1.20 1.20 0 0 1 3.80 4.80 Z M 3.80 10.60 L 10.80 10.60 A 1.20 1.20 0 0 1 12.00 11.80 L 12.00 11.80 A 1.20 1.20 0 0 1 10.80 13.00 L 3.80 13.00 A 1.20 1.20 0 0 1 2.60 11.80 L 2.60 11.80 A 1.20 1.20 0 0 1 3.80 10.60 Z M 3.80 16.40 L 9.60 16.40 A 1.20 1.20 0 0 1 10.80 17.60 L 10.80 17.60 A 1.20 1.20 0 0 1 9.60 18.80 L 3.80 18.80 A 1.20 1.20 0 0 1 2.60 17.60 L 2.60 17.60 A 1.20 1.20 0 0 1 3.80 16.40 Z',
              fill: 'url(#gicon-list-video-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 14.80 14.40 Q 14.80 13.40 15.67 13.90 L 20.93 16.90 Q 21.80 17.40 20.93 17.90 L 15.67 20.90 Q 14.80 21.40 14.80 20.40 Z',
              fill: 'url(#gicon-list-video-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 14.00 13.65 Q 14.00 12.60 14.91 13.13 L 20.29 16.27 Q 21.20 16.80 20.29 17.33 L 14.91 20.47 Q 14.00 21.00 14.00 19.95 Z',
      fill: 'url(#gicon-list-video-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.00 13.65 Q 14.00 12.60 14.91 13.13 L 20.29 16.27 Q 21.20 16.80 20.29 17.33 L 14.91 20.47 Q 14.00 21.00 14.00 19.95 Z M 14.75 19.17 Q 14.75 19.69 15.20 19.43 L 19.26 17.06 Q 19.71 16.80 19.26 16.54 L 15.20 14.17 Q 14.75 13.91 14.75 14.43 Z',
      fill: 'url(#gicon-list-video-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
