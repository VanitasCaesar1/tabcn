import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'rows',
  name: 'Rows',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-rows-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-rows-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.60 9.80 L 19.40 9.80 A 2.00 2.00 0 0 1 21.40 11.80 L 21.40 12.20 A 2.00 2.00 0 0 1 19.40 14.20 L 4.60 14.20 A 2.00 2.00 0 0 1 2.60 12.20 L 2.60 11.80 A 2.00 2.00 0 0 1 4.60 9.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-rows-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.60 9.80 L 19.40 9.80 A 2.00 2.00 0 0 1 21.40 11.80 L 21.40 12.20 A 2.00 2.00 0 0 1 19.40 14.20 L 4.60 14.20 A 2.00 2.00 0 0 1 2.60 12.20 L 2.60 11.80 A 2.00 2.00 0 0 1 4.60 9.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rows-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rows-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rows-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rows-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rows-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 12.53,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-rows-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.60 3.60 L 19.40 3.60 A 2.00 2.00 0 0 1 21.40 5.60 L 21.40 6.00 A 2.00 2.00 0 0 1 19.40 8.00 L 4.60 8.00 A 2.00 2.00 0 0 1 2.60 6.00 L 2.60 5.60 A 2.00 2.00 0 0 1 4.60 3.60 Z',
          fill: 'url(#gicon-rows-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rows-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.20 10.60 L 19.40 10.60 A 2.00 2.00 0 0 1 21.40 12.60 L 21.40 13.00 A 2.00 2.00 0 0 1 19.40 15.00 L 5.20 15.00 A 2.00 2.00 0 0 1 3.20 13.00 L 3.20 12.60 A 2.00 2.00 0 0 1 5.20 10.60 Z',
          fill: 'url(#gicon-rows-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rows-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.60 16.00 L 19.40 16.00 A 2.00 2.00 0 0 1 21.40 18.00 L 21.40 18.40 A 2.00 2.00 0 0 1 19.40 20.40 L 4.60 20.40 A 2.00 2.00 0 0 1 2.60 18.40 L 2.60 18.00 A 2.00 2.00 0 0 1 4.60 16.00 Z',
          fill: 'url(#gicon-rows-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rows-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-rows-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.60 3.60 L 19.40 3.60 A 2.00 2.00 0 0 1 21.40 5.60 L 21.40 6.00 A 2.00 2.00 0 0 1 19.40 8.00 L 4.60 8.00 A 2.00 2.00 0 0 1 2.60 6.00 L 2.60 5.60 A 2.00 2.00 0 0 1 4.60 3.60 Z',
              fill: 'url(#gicon-rows-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 5.20 10.60 L 19.40 10.60 A 2.00 2.00 0 0 1 21.40 12.60 L 21.40 13.00 A 2.00 2.00 0 0 1 19.40 15.00 L 5.20 15.00 A 2.00 2.00 0 0 1 3.20 13.00 L 3.20 12.60 A 2.00 2.00 0 0 1 5.20 10.60 Z',
              fill: 'url(#gicon-rows-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 4.60 16.00 L 19.40 16.00 A 2.00 2.00 0 0 1 21.40 18.00 L 21.40 18.40 A 2.00 2.00 0 0 1 19.40 20.40 L 4.60 20.40 A 2.00 2.00 0 0 1 2.60 18.40 L 2.60 18.00 A 2.00 2.00 0 0 1 4.60 16.00 Z',
              fill: 'url(#gicon-rows-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.60 9.80 L 19.40 9.80 A 2.00 2.00 0 0 1 21.40 11.80 L 21.40 12.20 A 2.00 2.00 0 0 1 19.40 14.20 L 4.60 14.20 A 2.00 2.00 0 0 1 2.60 12.20 L 2.60 11.80 A 2.00 2.00 0 0 1 4.60 9.80 Z',
      fill: 'url(#gicon-rows-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.60 9.80 L 19.40 9.80 A 2.00 2.00 0 0 1 21.40 11.80 L 21.40 12.20 A 2.00 2.00 0 0 1 19.40 14.20 L 4.60 14.20 A 2.00 2.00 0 0 1 2.60 12.20 L 2.60 11.80 A 2.00 2.00 0 0 1 4.60 9.80 Z M 4.60 10.55 A 1.25 1.25 0 0 0 3.35 11.80 L 3.35 12.20 A 1.25 1.25 0 0 0 4.60 13.45 L 19.40 13.45 A 1.25 1.25 0 0 0 20.65 12.20 L 20.65 11.80 A 1.25 1.25 0 0 0 19.40 10.55 Z',
      fill: 'url(#gicon-rows-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
