import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'passport',
  name: 'Passport',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-passport-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-passport-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.00 3.60 L 15.40 3.60 A 3.00 3.00 0 0 1 18.40 6.60 L 18.40 18.80 A 3.00 3.00 0 0 1 15.40 21.80 L 7.00 21.80 A 3.00 3.00 0 0 1 4.00 18.80 L 4.00 6.60 A 3.00 3.00 0 0 1 7.00 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-passport-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.00 3.60 L 15.40 3.60 A 3.00 3.00 0 0 1 18.40 6.60 L 18.40 18.80 A 3.00 3.00 0 0 1 15.40 21.80 L 7.00 21.80 A 3.00 3.00 0 0 1 4.00 18.80 L 4.00 6.60 A 3.00 3.00 0 0 1 7.00 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-passport-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-passport-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-passport-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.88,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-passport-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-passport-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.20 L 17.20 2.20 A 3.00 3.00 0 0 1 20.20 5.20 L 20.20 17.40 A 3.00 3.00 0 0 1 17.20 20.40 L 8.80 20.40 A 3.00 3.00 0 0 1 5.80 17.40 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
          fill: 'url(#gicon-passport-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-passport-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-passport-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 2.20 L 17.20 2.20 A 3.00 3.00 0 0 1 20.20 5.20 L 20.20 17.40 A 3.00 3.00 0 0 1 17.20 20.40 L 8.80 20.40 A 3.00 3.00 0 0 1 5.80 17.40 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
              fill: 'url(#gicon-passport-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.00 3.60 L 15.40 3.60 A 3.00 3.00 0 0 1 18.40 6.60 L 18.40 18.80 A 3.00 3.00 0 0 1 15.40 21.80 L 7.00 21.80 A 3.00 3.00 0 0 1 4.00 18.80 L 4.00 6.60 A 3.00 3.00 0 0 1 7.00 3.60 Z',
      fill: 'url(#gicon-passport-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 3.60 L 15.40 3.60 A 3.00 3.00 0 0 1 18.40 6.60 L 18.40 18.80 A 3.00 3.00 0 0 1 15.40 21.80 L 7.00 21.80 A 3.00 3.00 0 0 1 4.00 18.80 L 4.00 6.60 A 3.00 3.00 0 0 1 7.00 3.60 Z M 7.00 4.35 A 2.25 2.25 0 0 0 4.75 6.60 L 4.75 18.80 A 2.25 2.25 0 0 0 7.00 21.05 L 15.40 21.05 A 2.25 2.25 0 0 0 17.65 18.80 L 17.65 6.60 A 2.25 2.25 0 0 0 15.40 4.35 Z',
      fill: 'url(#gicon-passport-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.00 10.40 A 3.20 3.20 0 1 1 14.40 10.40 A 3.20 3.20 0 1 1 8.00 10.40 Z M 9.30 10.40 A 1.90 1.90 0 1 0 13.10 10.40 A 1.90 1.90 0 1 0 9.30 10.40 Z M 9.20 15.40 L 13.20 15.40 A 0.80 0.80 0 0 1 14.00 16.20 L 14.00 16.20 A 0.80 0.80 0 0 1 13.20 17.00 L 9.20 17.00 A 0.80 0.80 0 0 1 8.40 16.20 L 8.40 16.20 A 0.80 0.80 0 0 1 9.20 15.40 Z',
      fill: 'url(#gicon-passport-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
