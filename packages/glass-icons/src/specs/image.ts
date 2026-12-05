import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'image',
  name: 'Image',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-image-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-image-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 4.40 L 16.40 4.40 A 3.40 3.40 0 0 1 19.80 7.80 L 19.80 17.40 A 3.40 3.40 0 0 1 16.40 20.80 L 5.60 20.80 A 3.40 3.40 0 0 1 2.20 17.40 L 2.20 7.80 A 3.40 3.40 0 0 1 5.60 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-image-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 4.40 L 16.40 4.40 A 3.40 3.40 0 0 1 19.80 7.80 L 19.80 17.40 A 3.40 3.40 0 0 1 16.40 20.80 L 5.60 20.80 A 3.40 3.40 0 0 1 2.20 17.40 L 2.20 7.80 A 3.40 3.40 0 0 1 5.60 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-image-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-image-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-image-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 14.57,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-image-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-image-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 10.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-image-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.80 2.40 L 18.40 2.40 A 3.40 3.40 0 0 1 21.80 5.80 L 21.80 14.60 A 3.40 3.40 0 0 1 18.40 18.00 L 7.80 18.00 A 3.40 3.40 0 0 1 4.40 14.60 L 4.40 5.80 A 3.40 3.40 0 0 1 7.80 2.40 Z',
          fill: 'url(#gicon-image-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-image-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-image-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.80 2.40 L 18.40 2.40 A 3.40 3.40 0 0 1 21.80 5.80 L 21.80 14.60 A 3.40 3.40 0 0 1 18.40 18.00 L 7.80 18.00 A 3.40 3.40 0 0 1 4.40 14.60 L 4.40 5.80 A 3.40 3.40 0 0 1 7.80 2.40 Z',
              fill: 'url(#gicon-image-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 4.40 L 16.40 4.40 A 3.40 3.40 0 0 1 19.80 7.80 L 19.80 17.40 A 3.40 3.40 0 0 1 16.40 20.80 L 5.60 20.80 A 3.40 3.40 0 0 1 2.20 17.40 L 2.20 7.80 A 3.40 3.40 0 0 1 5.60 4.40 Z',
      fill: 'url(#gicon-image-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 4.40 L 16.40 4.40 A 3.40 3.40 0 0 1 19.80 7.80 L 19.80 17.40 A 3.40 3.40 0 0 1 16.40 20.80 L 5.60 20.80 A 3.40 3.40 0 0 1 2.20 17.40 L 2.20 7.80 A 3.40 3.40 0 0 1 5.60 4.40 Z M 5.60 5.15 A 2.65 2.65 0 0 0 2.95 7.80 L 2.95 17.40 A 2.65 2.65 0 0 0 5.60 20.05 L 16.40 20.05 A 2.65 2.65 0 0 0 19.05 17.40 L 19.05 7.80 A 2.65 2.65 0 0 0 16.40 5.15 Z',
      fill: 'url(#gicon-image-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.90 18.20 Q 4.80 18.20 5.51 17.36 L 8.62 13.71 Q 9.40 12.80 10.27 13.62 L 12.29 15.52 Q 12.80 16.00 13.29 15.51 L 14.22 14.58 Q 15.00 13.80 15.56 14.75 L 17.04 17.25 Q 17.60 18.20 16.50 18.20 Z',
      fill: 'url(#gicon-image-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 9.20 A 1.60 1.60 0 1 1 8.80 9.20 A 1.60 1.60 0 1 1 5.60 9.20 Z',
      fill: 'url(#gicon-image-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
