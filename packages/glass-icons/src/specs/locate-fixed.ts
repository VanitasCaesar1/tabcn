import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'locate-fixed',
  name: 'Locate fixed',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-locate-fixed-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-locate-fixed-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-locate-fixed-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-fixed-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-fixed-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-fixed-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-fixed-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.9,
      x2: 0,
      y2: 16.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-locate-fixed-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.85,
      x2: 0,
      y2: 14.15,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-locate-fixed-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.90 2.20 L 10.90 5.40 A 1.10 1.10 0 0 0 13.10 5.40 L 13.10 2.20 A 1.10 1.10 0 0 0 10.90 2.20 Z M 10.90 18.60 L 10.90 21.80 A 1.10 1.10 0 0 0 13.10 21.80 L 13.10 18.60 A 1.10 1.10 0 0 0 10.90 18.60 Z M 2.20 13.10 L 5.40 13.10 A 1.10 1.10 0 0 0 5.40 10.90 L 2.20 10.90 A 1.10 1.10 0 0 0 2.20 13.10 Z M 18.60 13.10 L 21.80 13.10 A 1.10 1.10 0 0 0 21.80 10.90 L 18.60 10.90 A 1.10 1.10 0 0 0 18.60 13.10 Z',
          fill: 'url(#gicon-locate-fixed-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-locate-fixed-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-locate-fixed-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.90 2.20 L 10.90 5.40 A 1.10 1.10 0 0 0 13.10 5.40 L 13.10 2.20 A 1.10 1.10 0 0 0 10.90 2.20 Z M 10.90 18.60 L 10.90 21.80 A 1.10 1.10 0 0 0 13.10 21.80 L 13.10 18.60 A 1.10 1.10 0 0 0 10.90 18.60 Z M 2.20 13.10 L 5.40 13.10 A 1.10 1.10 0 0 0 5.40 10.90 L 2.20 10.90 A 1.10 1.10 0 0 0 2.20 13.10 Z M 18.60 13.10 L 21.80 13.10 A 1.10 1.10 0 0 0 21.80 10.90 L 18.60 10.90 A 1.10 1.10 0 0 0 18.60 13.10 Z',
              fill: 'url(#gicon-locate-fixed-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z',
      fill: 'url(#gicon-locate-fixed-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 12.00 A 6.80 6.80 0 1 1 18.80 12.00 A 6.80 6.80 0 1 1 5.20 12.00 Z M 5.95 12.00 A 6.05 6.05 0 1 0 18.05 12.00 A 6.05 6.05 0 1 0 5.95 12.00 Z',
      fill: 'url(#gicon-locate-fixed-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.90 12.00 A 4.10 4.10 0 1 1 16.10 12.00 A 4.10 4.10 0 1 1 7.90 12.00 Z',
      fill: 'url(#gicon-locate-fixed-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.85 12.00 A 2.15 2.15 0 1 1 14.15 12.00 A 2.15 2.15 0 1 1 9.85 12.00 Z',
      fill: 'url(#gicon-locate-fixed-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
