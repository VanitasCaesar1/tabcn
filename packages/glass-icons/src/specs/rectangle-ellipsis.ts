import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'rectangle-ellipsis',
  name: 'Rectangle ellipsis',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-rectangle-ellipsis-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-rectangle-ellipsis-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 6.40 L 18.40 6.40 A 3.20 3.20 0 0 1 21.60 9.60 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.20 17.00 A 3.20 3.20 0 0 1 2.00 13.80 L 2.00 9.60 A 3.20 3.20 0 0 1 5.20 6.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-rectangle-ellipsis-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 6.40 L 18.40 6.40 A 3.20 3.20 0 0 1 21.60 9.60 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.20 17.00 A 3.20 3.20 0 0 1 2.00 13.80 L 2.00 9.60 A 3.20 3.20 0 0 1 5.20 6.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rectangle-ellipsis-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.1,
      x2: 0,
      y2: 17.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rectangle-ellipsis-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rectangle-ellipsis-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 12.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rectangle-ellipsis-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.15,
      x2: 0,
      y2: 13.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-rectangle-ellipsis-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 7.10 L 19.00 7.10 A 3.20 3.20 0 0 1 22.20 10.30 L 22.20 14.50 A 3.20 3.20 0 0 1 19.00 17.70 L 5.80 17.70 A 3.20 3.20 0 0 1 2.60 14.50 L 2.60 10.30 A 3.20 3.20 0 0 1 5.80 7.10 Z',
          fill: 'url(#gicon-rectangle-ellipsis-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rectangle-ellipsis-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-rectangle-ellipsis-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.80 7.10 L 19.00 7.10 A 3.20 3.20 0 0 1 22.20 10.30 L 22.20 14.50 A 3.20 3.20 0 0 1 19.00 17.70 L 5.80 17.70 A 3.20 3.20 0 0 1 2.60 14.50 L 2.60 10.30 A 3.20 3.20 0 0 1 5.80 7.10 Z',
              fill: 'url(#gicon-rectangle-ellipsis-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 6.40 L 18.40 6.40 A 3.20 3.20 0 0 1 21.60 9.60 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.20 17.00 A 3.20 3.20 0 0 1 2.00 13.80 L 2.00 9.60 A 3.20 3.20 0 0 1 5.20 6.40 Z',
      fill: 'url(#gicon-rectangle-ellipsis-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 6.40 L 18.40 6.40 A 3.20 3.20 0 0 1 21.60 9.60 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.20 17.00 A 3.20 3.20 0 0 1 2.00 13.80 L 2.00 9.60 A 3.20 3.20 0 0 1 5.20 6.40 Z M 5.20 7.15 A 2.45 2.45 0 0 0 2.75 9.60 L 2.75 13.80 A 2.45 2.45 0 0 0 5.20 16.25 L 18.40 16.25 A 2.45 2.45 0 0 0 20.85 13.80 L 20.85 9.60 A 2.45 2.45 0 0 0 18.40 7.15 Z',
      fill: 'url(#gicon-rectangle-ellipsis-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.65 11.70 A 1.55 1.55 0 1 1 8.75 11.70 A 1.55 1.55 0 1 1 5.65 11.70 Z M 10.45 11.70 A 1.55 1.55 0 1 1 13.55 11.70 A 1.55 1.55 0 1 1 10.45 11.70 Z M 15.25 11.70 A 1.55 1.55 0 1 1 18.35 11.70 A 1.55 1.55 0 1 1 15.25 11.70 Z',
      fill: 'url(#gicon-rectangle-ellipsis-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
