import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bar-chart-horizontal',
  name: 'Bar chart horizontal',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bar-chart-horizontal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bar-chart-horizontal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.80 9.80 L 19.20 9.80 A 2.00 2.00 0 0 1 21.20 11.80 L 21.20 12.20 A 2.00 2.00 0 0 1 19.20 14.20 L 8.80 14.20 A 2.00 2.00 0 0 1 6.80 12.20 L 6.80 11.80 A 2.00 2.00 0 0 1 8.80 9.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bar-chart-horizontal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.80 9.80 L 19.20 9.80 A 2.00 2.00 0 0 1 21.20 11.80 L 21.20 12.20 A 2.00 2.00 0 0 1 19.20 14.20 L 8.80 14.20 A 2.00 2.00 0 0 1 6.80 12.20 L 6.80 11.80 A 2.00 2.00 0 0 1 8.80 9.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-horizontal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-horizontal-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 8.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-horizontal-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.8,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-horizontal-glass-g0',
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
      id: 'gicon-bar-chart-horizontal-glass-r0',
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
      mask: 'url(#gicon-bar-chart-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 3.00 L 4.20 3.00 A 1.20 1.20 0 0 1 5.40 4.20 L 5.40 19.80 A 1.20 1.20 0 0 1 4.20 21.00 L 4.20 21.00 A 1.20 1.20 0 0 1 3.00 19.80 L 3.00 4.20 A 1.20 1.20 0 0 1 4.20 3.00 Z',
          fill: 'url(#gicon-bar-chart-horizontal-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bar-chart-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.60 4.20 L 14.60 4.20 A 1.80 1.80 0 0 1 16.40 6.00 L 16.40 6.40 A 1.80 1.80 0 0 1 14.60 8.20 L 8.60 8.20 A 1.80 1.80 0 0 1 6.80 6.40 L 6.80 6.00 A 1.80 1.80 0 0 1 8.60 4.20 Z',
          fill: 'url(#gicon-bar-chart-horizontal-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bar-chart-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.60 15.80 L 12.20 15.80 A 1.80 1.80 0 0 1 14.00 17.60 L 14.00 18.00 A 1.80 1.80 0 0 1 12.20 19.80 L 8.60 19.80 A 1.80 1.80 0 0 1 6.80 18.00 L 6.80 17.60 A 1.80 1.80 0 0 1 8.60 15.80 Z',
          fill: 'url(#gicon-bar-chart-horizontal-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bar-chart-horizontal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bar-chart-horizontal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.20 3.00 L 4.20 3.00 A 1.20 1.20 0 0 1 5.40 4.20 L 5.40 19.80 A 1.20 1.20 0 0 1 4.20 21.00 L 4.20 21.00 A 1.20 1.20 0 0 1 3.00 19.80 L 3.00 4.20 A 1.20 1.20 0 0 1 4.20 3.00 Z',
              fill: 'url(#gicon-bar-chart-horizontal-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 8.60 4.20 L 14.60 4.20 A 1.80 1.80 0 0 1 16.40 6.00 L 16.40 6.40 A 1.80 1.80 0 0 1 14.60 8.20 L 8.60 8.20 A 1.80 1.80 0 0 1 6.80 6.40 L 6.80 6.00 A 1.80 1.80 0 0 1 8.60 4.20 Z',
              fill: 'url(#gicon-bar-chart-horizontal-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 8.60 15.80 L 12.20 15.80 A 1.80 1.80 0 0 1 14.00 17.60 L 14.00 18.00 A 1.80 1.80 0 0 1 12.20 19.80 L 8.60 19.80 A 1.80 1.80 0 0 1 6.80 18.00 L 6.80 17.60 A 1.80 1.80 0 0 1 8.60 15.80 Z',
              fill: 'url(#gicon-bar-chart-horizontal-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.80 9.80 L 19.20 9.80 A 2.00 2.00 0 0 1 21.20 11.80 L 21.20 12.20 A 2.00 2.00 0 0 1 19.20 14.20 L 8.80 14.20 A 2.00 2.00 0 0 1 6.80 12.20 L 6.80 11.80 A 2.00 2.00 0 0 1 8.80 9.80 Z',
      fill: 'url(#gicon-bar-chart-horizontal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.80 9.80 L 19.20 9.80 A 2.00 2.00 0 0 1 21.20 11.80 L 21.20 12.20 A 2.00 2.00 0 0 1 19.20 14.20 L 8.80 14.20 A 2.00 2.00 0 0 1 6.80 12.20 L 6.80 11.80 A 2.00 2.00 0 0 1 8.80 9.80 Z M 8.80 10.55 A 1.25 1.25 0 0 0 7.55 11.80 L 7.55 12.20 A 1.25 1.25 0 0 0 8.80 13.45 L 19.20 13.45 A 1.25 1.25 0 0 0 20.45 12.20 L 20.45 11.80 A 1.25 1.25 0 0 0 19.20 10.55 Z',
      fill: 'url(#gicon-bar-chart-horizontal-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
