import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gallery-thumbnails',
  name: 'Gallery thumbnails',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gallery-thumbnails-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gallery-thumbnails-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 3.00 L 19.00 3.00 A 2.40 2.40 0 0 1 21.40 5.40 L 21.40 11.80 A 2.40 2.40 0 0 1 19.00 14.20 L 5.00 14.20 A 2.40 2.40 0 0 1 2.60 11.80 L 2.60 5.40 A 2.40 2.40 0 0 1 5.00 3.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gallery-thumbnails-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 3.00 L 19.00 3.00 A 2.40 2.40 0 0 1 21.40 5.40 L 21.40 11.80 A 2.40 2.40 0 0 1 19.00 14.20 L 5.00 14.20 A 2.40 2.40 0 0 1 2.60 11.80 L 2.60 5.40 A 2.40 2.40 0 0 1 5.00 3.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-thumbnails-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-thumbnails-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-thumbnails-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 9.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gallery-thumbnails-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 3.60 L 19.60 3.60 A 2.40 2.40 0 0 1 22.00 6.00 L 22.00 12.40 A 2.40 2.40 0 0 1 19.60 14.80 L 5.60 14.80 A 2.40 2.40 0 0 1 3.20 12.40 L 3.20 6.00 A 2.40 2.40 0 0 1 5.60 3.60 Z M 3.60 16.60 L 5.40 16.60 A 1.00 1.00 0 0 1 6.40 17.60 L 6.40 19.40 A 1.00 1.00 0 0 1 5.40 20.40 L 3.60 20.40 A 1.00 1.00 0 0 1 2.60 19.40 L 2.60 17.60 A 1.00 1.00 0 0 1 3.60 16.60 Z M 8.60 16.60 L 10.40 16.60 A 1.00 1.00 0 0 1 11.40 17.60 L 11.40 19.40 A 1.00 1.00 0 0 1 10.40 20.40 L 8.60 20.40 A 1.00 1.00 0 0 1 7.60 19.40 L 7.60 17.60 A 1.00 1.00 0 0 1 8.60 16.60 Z M 13.60 16.60 L 15.40 16.60 A 1.00 1.00 0 0 1 16.40 17.60 L 16.40 19.40 A 1.00 1.00 0 0 1 15.40 20.40 L 13.60 20.40 A 1.00 1.00 0 0 1 12.60 19.40 L 12.60 17.60 A 1.00 1.00 0 0 1 13.60 16.60 Z M 18.60 16.60 L 20.40 16.60 A 1.00 1.00 0 0 1 21.40 17.60 L 21.40 19.40 A 1.00 1.00 0 0 1 20.40 20.40 L 18.60 20.40 A 1.00 1.00 0 0 1 17.60 19.40 L 17.60 17.60 A 1.00 1.00 0 0 1 18.60 16.60 Z',
          fill: 'url(#gicon-gallery-thumbnails-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gallery-thumbnails-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gallery-thumbnails-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 3.60 L 19.60 3.60 A 2.40 2.40 0 0 1 22.00 6.00 L 22.00 12.40 A 2.40 2.40 0 0 1 19.60 14.80 L 5.60 14.80 A 2.40 2.40 0 0 1 3.20 12.40 L 3.20 6.00 A 2.40 2.40 0 0 1 5.60 3.60 Z M 3.60 16.60 L 5.40 16.60 A 1.00 1.00 0 0 1 6.40 17.60 L 6.40 19.40 A 1.00 1.00 0 0 1 5.40 20.40 L 3.60 20.40 A 1.00 1.00 0 0 1 2.60 19.40 L 2.60 17.60 A 1.00 1.00 0 0 1 3.60 16.60 Z M 8.60 16.60 L 10.40 16.60 A 1.00 1.00 0 0 1 11.40 17.60 L 11.40 19.40 A 1.00 1.00 0 0 1 10.40 20.40 L 8.60 20.40 A 1.00 1.00 0 0 1 7.60 19.40 L 7.60 17.60 A 1.00 1.00 0 0 1 8.60 16.60 Z M 13.60 16.60 L 15.40 16.60 A 1.00 1.00 0 0 1 16.40 17.60 L 16.40 19.40 A 1.00 1.00 0 0 1 15.40 20.40 L 13.60 20.40 A 1.00 1.00 0 0 1 12.60 19.40 L 12.60 17.60 A 1.00 1.00 0 0 1 13.60 16.60 Z M 18.60 16.60 L 20.40 16.60 A 1.00 1.00 0 0 1 21.40 17.60 L 21.40 19.40 A 1.00 1.00 0 0 1 20.40 20.40 L 18.60 20.40 A 1.00 1.00 0 0 1 17.60 19.40 L 17.60 17.60 A 1.00 1.00 0 0 1 18.60 16.60 Z',
              fill: 'url(#gicon-gallery-thumbnails-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 3.00 L 19.00 3.00 A 2.40 2.40 0 0 1 21.40 5.40 L 21.40 11.80 A 2.40 2.40 0 0 1 19.00 14.20 L 5.00 14.20 A 2.40 2.40 0 0 1 2.60 11.80 L 2.60 5.40 A 2.40 2.40 0 0 1 5.00 3.00 Z',
      fill: 'url(#gicon-gallery-thumbnails-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 3.00 L 19.00 3.00 A 2.40 2.40 0 0 1 21.40 5.40 L 21.40 11.80 A 2.40 2.40 0 0 1 19.00 14.20 L 5.00 14.20 A 2.40 2.40 0 0 1 2.60 11.80 L 2.60 5.40 A 2.40 2.40 0 0 1 5.00 3.00 Z M 5.00 3.75 A 1.65 1.65 0 0 0 3.35 5.40 L 3.35 11.80 A 1.65 1.65 0 0 0 5.00 13.45 L 19.00 13.45 A 1.65 1.65 0 0 0 20.65 11.80 L 20.65 5.40 A 1.65 1.65 0 0 0 19.00 3.75 Z',
      fill: 'url(#gicon-gallery-thumbnails-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
