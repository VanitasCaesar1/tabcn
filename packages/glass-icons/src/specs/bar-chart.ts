import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bar-chart',
  name: 'Bar chart',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bar-chart-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bar-chart-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.60 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 18.20 A 2.40 2.40 0 0 1 12.40 20.60 L 11.60 20.60 A 2.40 2.40 0 0 1 9.20 18.20 L 9.20 5.80 A 2.40 2.40 0 0 1 11.60 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bar-chart-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.60 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 18.20 A 2.40 2.40 0 0 1 12.40 20.60 L 11.60 20.60 A 2.40 2.40 0 0 1 9.20 18.20 L 9.20 5.80 A 2.40 2.40 0 0 1 11.60 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 18.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bar-chart-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bar-chart-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.20 11.00 L 5.80 11.00 A 2.00 2.00 0 0 1 7.80 13.00 L 7.80 18.60 A 2.00 2.00 0 0 1 5.80 20.60 L 5.20 20.60 A 2.00 2.00 0 0 1 3.20 18.60 L 3.20 13.00 A 2.00 2.00 0 0 1 5.20 11.00 Z',
          fill: 'url(#gicon-bar-chart-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bar-chart-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.20 7.60 L 18.80 7.60 A 2.00 2.00 0 0 1 20.80 9.60 L 20.80 18.60 A 2.00 2.00 0 0 1 18.80 20.60 L 18.20 20.60 A 2.00 2.00 0 0 1 16.20 18.60 L 16.20 9.60 A 2.00 2.00 0 0 1 18.20 7.60 Z',
          fill: 'url(#gicon-bar-chart-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bar-chart-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 18.80 L 20.40 18.80 A 1.20 1.20 0 0 1 21.60 20.00 L 21.60 20.00 A 1.20 1.20 0 0 1 20.40 21.20 L 3.60 21.20 A 1.20 1.20 0 0 1 2.40 20.00 L 2.40 20.00 A 1.20 1.20 0 0 1 3.60 18.80 Z',
          fill: 'url(#gicon-bar-chart-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bar-chart-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bar-chart-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.20 11.00 L 5.80 11.00 A 2.00 2.00 0 0 1 7.80 13.00 L 7.80 18.60 A 2.00 2.00 0 0 1 5.80 20.60 L 5.20 20.60 A 2.00 2.00 0 0 1 3.20 18.60 L 3.20 13.00 A 2.00 2.00 0 0 1 5.20 11.00 Z',
              fill: 'url(#gicon-bar-chart-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 18.20 7.60 L 18.80 7.60 A 2.00 2.00 0 0 1 20.80 9.60 L 20.80 18.60 A 2.00 2.00 0 0 1 18.80 20.60 L 18.20 20.60 A 2.00 2.00 0 0 1 16.20 18.60 L 16.20 9.60 A 2.00 2.00 0 0 1 18.20 7.60 Z',
              fill: 'url(#gicon-bar-chart-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.60 18.80 L 20.40 18.80 A 1.20 1.20 0 0 1 21.60 20.00 L 21.60 20.00 A 1.20 1.20 0 0 1 20.40 21.20 L 3.60 21.20 A 1.20 1.20 0 0 1 2.40 20.00 L 2.40 20.00 A 1.20 1.20 0 0 1 3.60 18.80 Z',
              fill: 'url(#gicon-bar-chart-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.60 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 18.20 A 2.40 2.40 0 0 1 12.40 20.60 L 11.60 20.60 A 2.40 2.40 0 0 1 9.20 18.20 L 9.20 5.80 A 2.40 2.40 0 0 1 11.60 3.40 Z',
      fill: 'url(#gicon-bar-chart-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.60 3.40 L 12.40 3.40 A 2.40 2.40 0 0 1 14.80 5.80 L 14.80 18.20 A 2.40 2.40 0 0 1 12.40 20.60 L 11.60 20.60 A 2.40 2.40 0 0 1 9.20 18.20 L 9.20 5.80 A 2.40 2.40 0 0 1 11.60 3.40 Z M 11.60 4.15 A 1.65 1.65 0 0 0 9.95 5.80 L 9.95 18.20 A 1.65 1.65 0 0 0 11.60 19.85 L 12.40 19.85 A 1.65 1.65 0 0 0 14.05 18.20 L 14.05 5.80 A 1.65 1.65 0 0 0 12.40 4.15 Z',
      fill: 'url(#gicon-bar-chart-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
