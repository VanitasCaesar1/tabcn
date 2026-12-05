import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mouse',
  name: 'Mouse',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mouse-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.00 3.40 L 12.00 3.40 A 5.40 5.40 0 0 1 17.40 8.80 L 17.40 15.20 A 5.40 5.40 0 0 1 12.00 20.60 L 12.00 20.60 A 5.40 5.40 0 0 1 6.60 15.20 L 6.60 8.80 A 5.40 5.40 0 0 1 12.00 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.00 3.40 L 12.00 3.40 A 5.40 5.40 0 0 1 17.40 8.80 L 17.40 15.20 A 5.40 5.40 0 0 1 12.00 20.60 L 12.00 20.60 A 5.40 5.40 0 0 1 6.60 15.20 L 6.60 8.80 A 5.40 5.40 0 0 1 12.00 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-glass-b0',
      role: 'base',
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
      id: 'gicon-mouse-glass-g0',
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
      id: 'gicon-mouse-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mouse-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.20 L 12.00 2.20 A 6.60 6.60 0 0 1 18.60 8.80 L 18.60 15.20 A 6.60 6.60 0 0 1 12.00 21.80 L 12.00 21.80 A 6.60 6.60 0 0 1 5.40 15.20 L 5.40 8.80 A 6.60 6.60 0 0 1 12.00 2.20 Z',
          fill: 'url(#gicon-mouse-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mouse-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mouse-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.00 2.20 L 12.00 2.20 A 6.60 6.60 0 0 1 18.60 8.80 L 18.60 15.20 A 6.60 6.60 0 0 1 12.00 21.80 L 12.00 21.80 A 6.60 6.60 0 0 1 5.40 15.20 L 5.40 8.80 A 6.60 6.60 0 0 1 12.00 2.20 Z',
              fill: 'url(#gicon-mouse-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.00 3.40 L 12.00 3.40 A 5.40 5.40 0 0 1 17.40 8.80 L 17.40 15.20 A 5.40 5.40 0 0 1 12.00 20.60 L 12.00 20.60 A 5.40 5.40 0 0 1 6.60 15.20 L 6.60 8.80 A 5.40 5.40 0 0 1 12.00 3.40 Z',
      fill: 'url(#gicon-mouse-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 3.40 L 12.00 3.40 A 5.40 5.40 0 0 1 17.40 8.80 L 17.40 15.20 A 5.40 5.40 0 0 1 12.00 20.60 L 12.00 20.60 A 5.40 5.40 0 0 1 6.60 15.20 L 6.60 8.80 A 5.40 5.40 0 0 1 12.00 3.40 Z M 12.00 4.15 A 4.65 4.65 0 0 0 7.35 8.80 L 7.35 15.20 A 4.65 4.65 0 0 0 12.00 19.85 L 12.00 19.85 A 4.65 4.65 0 0 0 16.65 15.20 L 16.65 8.80 A 4.65 4.65 0 0 0 12.00 4.15 Z',
      fill: 'url(#gicon-mouse-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 5.80 L 12.00 5.80 A 1.20 1.20 0 0 1 13.20 7.00 L 13.20 9.00 A 1.20 1.20 0 0 1 12.00 10.20 L 12.00 10.20 A 1.20 1.20 0 0 1 10.80 9.00 L 10.80 7.00 A 1.20 1.20 0 0 1 12.00 5.80 Z M 8.00 11.40 L 16.00 11.40 A 0.60 0.60 0 0 1 16.60 12.00 L 16.60 12.00 A 0.60 0.60 0 0 1 16.00 12.60 L 8.00 12.60 A 0.60 0.60 0 0 1 7.40 12.00 L 7.40 12.00 A 0.60 0.60 0 0 1 8.00 11.40 Z',
      fill: 'url(#gicon-mouse-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
