import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hotel',
  name: 'Hotel',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hotel-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hotel-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.40 5.20 L 15.60 5.20 A 2.00 2.00 0 0 1 17.60 7.20 L 17.60 13.20 A 2.00 2.00 0 0 1 15.60 15.20 L 8.40 15.20 A 2.00 2.00 0 0 1 6.40 13.20 L 6.40 7.20 A 2.00 2.00 0 0 1 8.40 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hotel-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.40 5.20 L 15.60 5.20 A 2.00 2.00 0 0 1 17.60 7.20 L 17.60 13.20 A 2.00 2.00 0 0 1 15.60 15.20 L 8.40 15.20 A 2.00 2.00 0 0 1 6.40 13.20 L 6.40 7.20 A 2.00 2.00 0 0 1 8.40 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hotel-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hotel-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hotel-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 11.4,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hotel-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hotel-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hotel-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.00 2.40 L 17.00 2.40 A 3.00 3.00 0 0 1 20.00 5.40 L 20.00 18.60 A 3.00 3.00 0 0 1 17.00 21.60 L 7.00 21.60 A 3.00 3.00 0 0 1 4.00 18.60 L 4.00 5.40 A 3.00 3.00 0 0 1 7.00 2.40 Z',
          fill: 'url(#gicon-hotel-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hotel-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hotel-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.00 2.40 L 17.00 2.40 A 3.00 3.00 0 0 1 20.00 5.40 L 20.00 18.60 A 3.00 3.00 0 0 1 17.00 21.60 L 7.00 21.60 A 3.00 3.00 0 0 1 4.00 18.60 L 4.00 5.40 A 3.00 3.00 0 0 1 7.00 2.40 Z',
              fill: 'url(#gicon-hotel-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.40 5.20 L 15.60 5.20 A 2.00 2.00 0 0 1 17.60 7.20 L 17.60 13.20 A 2.00 2.00 0 0 1 15.60 15.20 L 8.40 15.20 A 2.00 2.00 0 0 1 6.40 13.20 L 6.40 7.20 A 2.00 2.00 0 0 1 8.40 5.20 Z',
      fill: 'url(#gicon-hotel-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.40 5.20 L 15.60 5.20 A 2.00 2.00 0 0 1 17.60 7.20 L 17.60 13.20 A 2.00 2.00 0 0 1 15.60 15.20 L 8.40 15.20 A 2.00 2.00 0 0 1 6.40 13.20 L 6.40 7.20 A 2.00 2.00 0 0 1 8.40 5.20 Z M 8.40 5.95 A 1.25 1.25 0 0 0 7.15 7.20 L 7.15 13.20 A 1.25 1.25 0 0 0 8.40 14.45 L 15.60 14.45 A 1.25 1.25 0 0 0 16.85 13.20 L 16.85 7.20 A 1.25 1.25 0 0 0 15.60 5.95 Z',
      fill: 'url(#gicon-hotel-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.80 7.20 L 9.80 7.20 A 0.60 0.60 0 0 1 10.40 7.80 L 10.40 8.60 A 0.60 0.60 0 0 1 9.80 9.20 L 8.80 9.20 A 0.60 0.60 0 0 1 8.20 8.60 L 8.20 7.80 A 0.60 0.60 0 0 1 8.80 7.20 Z M 14.20 7.20 L 15.20 7.20 A 0.60 0.60 0 0 1 15.80 7.80 L 15.80 8.60 A 0.60 0.60 0 0 1 15.20 9.20 L 14.20 9.20 A 0.60 0.60 0 0 1 13.60 8.60 L 13.60 7.80 A 0.60 0.60 0 0 1 14.20 7.20 Z M 8.80 11.00 L 9.80 11.00 A 0.60 0.60 0 0 1 10.40 11.60 L 10.40 12.40 A 0.60 0.60 0 0 1 9.80 13.00 L 8.80 13.00 A 0.60 0.60 0 0 1 8.20 12.40 L 8.20 11.60 A 0.60 0.60 0 0 1 8.80 11.00 Z M 14.20 11.00 L 15.20 11.00 A 0.60 0.60 0 0 1 15.80 11.60 L 15.80 12.40 A 0.60 0.60 0 0 1 15.20 13.00 L 14.20 13.00 A 0.60 0.60 0 0 1 13.60 12.40 L 13.60 11.60 A 0.60 0.60 0 0 1 14.20 11.00 Z',
      fill: 'url(#gicon-hotel-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.20 16.60 L 12.80 16.60 A 1.20 1.20 0 0 1 14.00 17.80 L 14.00 20.40 A 1.20 1.20 0 0 1 12.80 21.60 L 11.20 21.60 A 1.20 1.20 0 0 1 10.00 20.40 L 10.00 17.80 A 1.20 1.20 0 0 1 11.20 16.60 Z',
      fill: 'url(#gicon-hotel-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
