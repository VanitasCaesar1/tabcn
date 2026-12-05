import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'zoom-in',
  name: 'Zoom in',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-zoom-in-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-zoom-in-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-zoom-in-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zoom-in-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.35,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zoom-in-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.1,
      x2: 0,
      y2: 17.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zoom-in-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.35,
      x2: 0,
      y2: 16.65,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zoom-in-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.35,
      x2: 0,
      y2: 11.6,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zoom-in-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.05,
      x2: 0,
      y2: 12.95,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-zoom-in-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.80 15.00 L 19.25 21.45 A 1.55 1.55 0 0 0 21.45 19.25 L 15.00 12.80 A 1.55 1.55 0 0 0 12.80 15.00 Z',
          fill: 'url(#gicon-zoom-in-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-zoom-in-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.10 10.00 A 7.90 7.90 0 1 1 17.90 10.00 A 7.90 7.90 0 1 1 2.10 10.00 Z M 4.65 10.00 A 5.35 5.35 0 1 0 15.35 10.00 A 5.35 5.35 0 1 0 4.65 10.00 Z',
          fill: 'url(#gicon-zoom-in-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-zoom-in-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-zoom-in-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.80 15.00 L 19.25 21.45 A 1.55 1.55 0 0 0 21.45 19.25 L 15.00 12.80 A 1.55 1.55 0 0 0 12.80 15.00 Z',
              fill: 'url(#gicon-zoom-in-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 2.10 10.00 A 7.90 7.90 0 1 1 17.90 10.00 A 7.90 7.90 0 1 1 2.10 10.00 Z M 4.65 10.00 A 5.35 5.35 0 1 0 15.35 10.00 A 5.35 5.35 0 1 0 4.65 10.00 Z',
              fill: 'url(#gicon-zoom-in-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z',
      fill: 'url(#gicon-zoom-in-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z M 4.10 10.00 A 5.90 5.90 0 1 0 15.90 10.00 A 5.90 5.90 0 1 0 4.10 10.00 Z',
      fill: 'url(#gicon-zoom-in-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.20 7.05 A 0.80 0.80 0 0 1 10.80 7.05 L 10.80 9.20 L 12.95 9.20 A 0.80 0.80 0 0 1 12.95 10.80 L 10.80 10.80 L 10.80 12.95 A 0.80 0.80 0 0 1 9.20 12.95 L 9.20 10.80 L 7.05 10.80 A 0.80 0.80 0 0 1 7.05 9.20 L 9.20 9.20 Z',
      fill: 'url(#gicon-zoom-in-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
