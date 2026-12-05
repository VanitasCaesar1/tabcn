import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'signal-low',
  name: 'Signal low',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-signal-low-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-signal-low-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.30 15.00 L 4.30 15.00 A 1.50 1.50 0 0 1 5.80 16.50 L 5.80 18.90 A 1.50 1.50 0 0 1 4.30 20.40 L 4.30 20.40 A 1.50 1.50 0 0 1 2.80 18.90 L 2.80 16.50 A 1.50 1.50 0 0 1 4.30 15.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-signal-low-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.30 15.00 L 4.30 15.00 A 1.50 1.50 0 0 1 5.80 16.50 L 5.80 18.90 A 1.50 1.50 0 0 1 4.30 20.40 L 4.30 20.40 A 1.50 1.50 0 0 1 2.80 18.90 L 2.80 16.50 A 1.50 1.50 0 0 1 4.30 15.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signal-low-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signal-low-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signal-low-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signal-low-glass-b3',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.65,
      x2: 0,
      y2: 21.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signal-low-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-signal-low-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 18.35,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-signal-low-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.90 11.60 L 8.90 11.60 A 1.50 1.50 0 0 1 10.40 13.10 L 10.40 18.90 A 1.50 1.50 0 0 1 8.90 20.40 L 8.90 20.40 A 1.50 1.50 0 0 1 7.40 18.90 L 7.40 13.10 A 1.50 1.50 0 0 1 8.90 11.60 Z',
          fill: 'url(#gicon-signal-low-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-signal-low-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.50 7.80 L 13.50 7.80 A 1.50 1.50 0 0 1 15.00 9.30 L 15.00 18.90 A 1.50 1.50 0 0 1 13.50 20.40 L 13.50 20.40 A 1.50 1.50 0 0 1 12.00 18.90 L 12.00 9.30 A 1.50 1.50 0 0 1 13.50 7.80 Z',
          fill: 'url(#gicon-signal-low-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-signal-low-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.10 3.80 L 18.10 3.80 A 1.50 1.50 0 0 1 19.60 5.30 L 19.60 18.90 A 1.50 1.50 0 0 1 18.10 20.40 L 18.10 20.40 A 1.50 1.50 0 0 1 16.60 18.90 L 16.60 5.30 A 1.50 1.50 0 0 1 18.10 3.80 Z',
          fill: 'url(#gicon-signal-low-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-signal-low-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.85 15.65 L 4.85 15.65 A 1.50 1.50 0 0 1 6.35 17.15 L 6.35 19.55 A 1.50 1.50 0 0 1 4.85 21.05 L 4.85 21.05 A 1.50 1.50 0 0 1 3.35 19.55 L 3.35 17.15 A 1.50 1.50 0 0 1 4.85 15.65 Z',
          fill: 'url(#gicon-signal-low-glass-b3)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-signal-low-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-signal-low-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.90 11.60 L 8.90 11.60 A 1.50 1.50 0 0 1 10.40 13.10 L 10.40 18.90 A 1.50 1.50 0 0 1 8.90 20.40 L 8.90 20.40 A 1.50 1.50 0 0 1 7.40 18.90 L 7.40 13.10 A 1.50 1.50 0 0 1 8.90 11.60 Z',
              fill: 'url(#gicon-signal-low-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 13.50 7.80 L 13.50 7.80 A 1.50 1.50 0 0 1 15.00 9.30 L 15.00 18.90 A 1.50 1.50 0 0 1 13.50 20.40 L 13.50 20.40 A 1.50 1.50 0 0 1 12.00 18.90 L 12.00 9.30 A 1.50 1.50 0 0 1 13.50 7.80 Z',
              fill: 'url(#gicon-signal-low-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 18.10 3.80 L 18.10 3.80 A 1.50 1.50 0 0 1 19.60 5.30 L 19.60 18.90 A 1.50 1.50 0 0 1 18.10 20.40 L 18.10 20.40 A 1.50 1.50 0 0 1 16.60 18.90 L 16.60 5.30 A 1.50 1.50 0 0 1 18.10 3.80 Z',
              fill: 'url(#gicon-signal-low-glass-b2)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 4.85 15.65 L 4.85 15.65 A 1.50 1.50 0 0 1 6.35 17.15 L 6.35 19.55 A 1.50 1.50 0 0 1 4.85 21.05 L 4.85 21.05 A 1.50 1.50 0 0 1 3.35 19.55 L 3.35 17.15 A 1.50 1.50 0 0 1 4.85 15.65 Z',
              fill: 'url(#gicon-signal-low-glass-b3)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.30 15.00 L 4.30 15.00 A 1.50 1.50 0 0 1 5.80 16.50 L 5.80 18.90 A 1.50 1.50 0 0 1 4.30 20.40 L 4.30 20.40 A 1.50 1.50 0 0 1 2.80 18.90 L 2.80 16.50 A 1.50 1.50 0 0 1 4.30 15.00 Z',
      fill: 'url(#gicon-signal-low-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.30 15.00 L 4.30 15.00 A 1.50 1.50 0 0 1 5.80 16.50 L 5.80 18.90 A 1.50 1.50 0 0 1 4.30 20.40 L 4.30 20.40 A 1.50 1.50 0 0 1 2.80 18.90 L 2.80 16.50 A 1.50 1.50 0 0 1 4.30 15.00 Z M 4.30 15.75 A 0.75 0.75 0 0 0 3.55 16.50 L 3.55 18.90 A 0.75 0.75 0 0 0 4.30 19.65 L 4.30 19.65 A 0.75 0.75 0 0 0 5.05 18.90 L 5.05 16.50 A 0.75 0.75 0 0 0 4.30 15.75 Z',
      fill: 'url(#gicon-signal-low-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
