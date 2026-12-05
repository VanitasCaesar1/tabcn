import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bus',
  name: 'Bus',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.40 4.60 L 16.60 4.60 A 2.00 2.00 0 0 1 18.60 6.60 L 18.60 10.20 A 2.00 2.00 0 0 1 16.60 12.20 L 7.40 12.20 A 2.00 2.00 0 0 1 5.40 10.20 L 5.40 6.60 A 2.00 2.00 0 0 1 7.40 4.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.40 4.60 L 16.60 4.60 A 2.00 2.00 0 0 1 18.60 6.60 L 18.60 10.20 A 2.00 2.00 0 0 1 16.60 12.20 L 7.40 12.20 A 2.00 2.00 0 0 1 5.40 10.20 L 5.40 6.60 A 2.00 2.00 0 0 1 7.40 4.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bus-glass-b0',
      role: 'base',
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
      id: 'gicon-bus-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 12.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bus-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 9.31,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bus-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.40 2.40 L 16.60 2.40 A 3.80 3.80 0 0 1 20.40 6.20 L 20.40 15.00 A 3.80 3.80 0 0 1 16.60 18.80 L 7.40 18.80 A 3.80 3.80 0 0 1 3.60 15.00 L 3.60 6.20 A 3.80 3.80 0 0 1 7.40 2.40 Z M 6.60 16.60 L 7.00 16.60 A 1.40 1.40 0 0 1 8.40 18.00 L 8.40 20.20 A 1.40 1.40 0 0 1 7.00 21.60 L 6.60 21.60 A 1.40 1.40 0 0 1 5.20 20.20 L 5.20 18.00 A 1.40 1.40 0 0 1 6.60 16.60 Z M 17.00 16.60 L 17.40 16.60 A 1.40 1.40 0 0 1 18.80 18.00 L 18.80 20.20 A 1.40 1.40 0 0 1 17.40 21.60 L 17.00 21.60 A 1.40 1.40 0 0 1 15.60 20.20 L 15.60 18.00 A 1.40 1.40 0 0 1 17.00 16.60 Z',
          fill: 'url(#gicon-bus-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.40 2.40 L 16.60 2.40 A 3.80 3.80 0 0 1 20.40 6.20 L 20.40 15.00 A 3.80 3.80 0 0 1 16.60 18.80 L 7.40 18.80 A 3.80 3.80 0 0 1 3.60 15.00 L 3.60 6.20 A 3.80 3.80 0 0 1 7.40 2.40 Z M 6.60 16.60 L 7.00 16.60 A 1.40 1.40 0 0 1 8.40 18.00 L 8.40 20.20 A 1.40 1.40 0 0 1 7.00 21.60 L 6.60 21.60 A 1.40 1.40 0 0 1 5.20 20.20 L 5.20 18.00 A 1.40 1.40 0 0 1 6.60 16.60 Z M 17.00 16.60 L 17.40 16.60 A 1.40 1.40 0 0 1 18.80 18.00 L 18.80 20.20 A 1.40 1.40 0 0 1 17.40 21.60 L 17.00 21.60 A 1.40 1.40 0 0 1 15.60 20.20 L 15.60 18.00 A 1.40 1.40 0 0 1 17.00 16.60 Z',
              fill: 'url(#gicon-bus-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.40 4.60 L 16.60 4.60 A 2.00 2.00 0 0 1 18.60 6.60 L 18.60 10.20 A 2.00 2.00 0 0 1 16.60 12.20 L 7.40 12.20 A 2.00 2.00 0 0 1 5.40 10.20 L 5.40 6.60 A 2.00 2.00 0 0 1 7.40 4.60 Z',
      fill: 'url(#gicon-bus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 4.60 L 16.60 4.60 A 2.00 2.00 0 0 1 18.60 6.60 L 18.60 10.20 A 2.00 2.00 0 0 1 16.60 12.20 L 7.40 12.20 A 2.00 2.00 0 0 1 5.40 10.20 L 5.40 6.60 A 2.00 2.00 0 0 1 7.40 4.60 Z M 7.40 5.35 A 1.25 1.25 0 0 0 6.15 6.60 L 6.15 10.20 A 1.25 1.25 0 0 0 7.40 11.45 L 16.60 11.45 A 1.25 1.25 0 0 0 17.85 10.20 L 17.85 6.60 A 1.25 1.25 0 0 0 16.60 5.35 Z',
      fill: 'url(#gicon-bus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 15.20 A 1.20 1.20 0 1 1 8.00 15.20 A 1.20 1.20 0 1 1 5.60 15.20 Z M 16.00 15.20 A 1.20 1.20 0 1 1 18.40 15.20 A 1.20 1.20 0 1 1 16.00 15.20 Z M 10.40 14.40 L 13.60 14.40 A 0.80 0.80 0 0 1 14.40 15.20 L 14.40 15.20 A 0.80 0.80 0 0 1 13.60 16.00 L 10.40 16.00 A 0.80 0.80 0 0 1 9.60 15.20 L 9.60 15.20 A 0.80 0.80 0 0 1 10.40 14.40 Z',
      fill: 'url(#gicon-bus-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
