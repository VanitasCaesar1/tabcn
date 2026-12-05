import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hospital',
  name: 'Hospital',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hospital-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hospital-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.20 4.20 L 16.80 4.20 A 2.60 2.60 0 0 1 19.40 6.80 L 19.40 19.00 A 2.60 2.60 0 0 1 16.80 21.60 L 7.20 21.60 A 2.60 2.60 0 0 1 4.60 19.00 L 4.60 6.80 A 2.60 2.60 0 0 1 7.20 4.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hospital-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.20 4.20 L 16.80 4.20 A 2.60 2.60 0 0 1 19.40 6.80 L 19.40 19.00 A 2.60 2.60 0 0 1 16.80 21.60 L 7.20 21.60 A 2.60 2.60 0 0 1 4.60 19.00 L 4.60 6.80 A 2.60 2.60 0 0 1 7.20 4.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hospital-glass-b0',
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
      id: 'gicon-hospital-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hospital-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14.99,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hospital-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hospital-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hospital-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 5.20 L 18.60 5.20 A 3.00 3.00 0 0 1 21.60 8.20 L 21.60 18.60 A 3.00 3.00 0 0 1 18.60 21.60 L 5.40 21.60 A 3.00 3.00 0 0 1 2.40 18.60 L 2.40 8.20 A 3.00 3.00 0 0 1 5.40 5.20 Z M 7.80 2.40 L 16.20 2.40 A 2.00 2.00 0 0 1 18.20 4.40 L 18.20 6.60 A 2.00 2.00 0 0 1 16.20 8.60 L 7.80 8.60 A 2.00 2.00 0 0 1 5.80 6.60 L 5.80 4.40 A 2.00 2.00 0 0 1 7.80 2.40 Z',
          fill: 'url(#gicon-hospital-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hospital-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hospital-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 5.20 L 18.60 5.20 A 3.00 3.00 0 0 1 21.60 8.20 L 21.60 18.60 A 3.00 3.00 0 0 1 18.60 21.60 L 5.40 21.60 A 3.00 3.00 0 0 1 2.40 18.60 L 2.40 8.20 A 3.00 3.00 0 0 1 5.40 5.20 Z M 7.80 2.40 L 16.20 2.40 A 2.00 2.00 0 0 1 18.20 4.40 L 18.20 6.60 A 2.00 2.00 0 0 1 16.20 8.60 L 7.80 8.60 A 2.00 2.00 0 0 1 5.80 6.60 L 5.80 4.40 A 2.00 2.00 0 0 1 7.80 2.40 Z',
              fill: 'url(#gicon-hospital-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.20 4.20 L 16.80 4.20 A 2.60 2.60 0 0 1 19.40 6.80 L 19.40 19.00 A 2.60 2.60 0 0 1 16.80 21.60 L 7.20 21.60 A 2.60 2.60 0 0 1 4.60 19.00 L 4.60 6.80 A 2.60 2.60 0 0 1 7.20 4.20 Z',
      fill: 'url(#gicon-hospital-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.20 4.20 L 16.80 4.20 A 2.60 2.60 0 0 1 19.40 6.80 L 19.40 19.00 A 2.60 2.60 0 0 1 16.80 21.60 L 7.20 21.60 A 2.60 2.60 0 0 1 4.60 19.00 L 4.60 6.80 A 2.60 2.60 0 0 1 7.20 4.20 Z M 7.20 4.95 A 1.85 1.85 0 0 0 5.35 6.80 L 5.35 19.00 A 1.85 1.85 0 0 0 7.20 20.85 L 16.80 20.85 A 1.85 1.85 0 0 0 18.65 19.00 L 18.65 6.80 A 1.85 1.85 0 0 0 16.80 4.95 Z',
      fill: 'url(#gicon-hospital-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.05 7.20 A 0.95 0.95 0 0 1 12.95 7.20 L 12.95 9.25 L 15.00 9.25 A 0.95 0.95 0 0 1 15.00 11.15 L 12.95 11.15 L 12.95 13.20 A 0.95 0.95 0 0 1 11.05 13.20 L 11.05 11.15 L 9.00 11.15 A 0.95 0.95 0 0 1 9.00 9.25 L 11.05 9.25 Z',
      fill: 'url(#gicon-hospital-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.10 15.60 L 12.90 15.60 A 1.30 1.30 0 0 1 14.20 16.90 L 14.20 20.10 A 1.30 1.30 0 0 1 12.90 21.40 L 11.10 21.40 A 1.30 1.30 0 0 1 9.80 20.10 L 9.80 16.90 A 1.30 1.30 0 0 1 11.10 15.60 Z',
      fill: 'url(#gicon-hospital-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
