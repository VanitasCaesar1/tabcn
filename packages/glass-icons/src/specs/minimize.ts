import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'minimize',
  name: 'Minimize',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-minimize-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-minimize-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.40 4.00 L 16.60 4.00 A 3.40 3.40 0 0 1 20.00 7.40 L 20.00 16.60 A 3.40 3.40 0 0 1 16.60 20.00 L 7.40 20.00 A 3.40 3.40 0 0 1 4.00 16.60 L 4.00 7.40 A 3.40 3.40 0 0 1 7.40 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-minimize-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.40 4.00 L 16.60 4.00 A 3.40 3.40 0 0 1 20.00 7.40 L 20.00 16.60 A 3.40 3.40 0 0 1 16.60 20.00 L 7.40 20.00 A 3.40 3.40 0 0 1 4.00 16.60 L 4.00 7.40 A 3.40 3.40 0 0 1 7.40 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.5,
      x2: 0,
      y2: 19.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minimize-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 12,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-minimize-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.20 2.20 L 17.80 2.20 A 4.00 4.00 0 0 1 21.80 6.20 L 21.80 17.80 A 4.00 4.00 0 0 1 17.80 21.80 L 6.20 21.80 A 4.00 4.00 0 0 1 2.20 17.80 L 2.20 6.20 A 4.00 4.00 0 0 1 6.20 2.20 Z',
          fill: 'url(#gicon-minimize-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-minimize-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-minimize-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.20 2.20 L 17.80 2.20 A 4.00 4.00 0 0 1 21.80 6.20 L 21.80 17.80 A 4.00 4.00 0 0 1 17.80 21.80 L 6.20 21.80 A 4.00 4.00 0 0 1 2.20 17.80 L 2.20 6.20 A 4.00 4.00 0 0 1 6.20 2.20 Z',
              fill: 'url(#gicon-minimize-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.40 4.00 L 16.60 4.00 A 3.40 3.40 0 0 1 20.00 7.40 L 20.00 16.60 A 3.40 3.40 0 0 1 16.60 20.00 L 7.40 20.00 A 3.40 3.40 0 0 1 4.00 16.60 L 4.00 7.40 A 3.40 3.40 0 0 1 7.40 4.00 Z',
      fill: 'url(#gicon-minimize-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 4.00 L 16.60 4.00 A 3.40 3.40 0 0 1 20.00 7.40 L 20.00 16.60 A 3.40 3.40 0 0 1 16.60 20.00 L 7.40 20.00 A 3.40 3.40 0 0 1 4.00 16.60 L 4.00 7.40 A 3.40 3.40 0 0 1 7.40 4.00 Z M 7.40 4.75 A 2.65 2.65 0 0 0 4.75 7.40 L 4.75 16.60 A 2.65 2.65 0 0 0 7.40 19.25 L 16.60 19.25 A 2.65 2.65 0 0 0 19.25 16.60 L 19.25 7.40 A 2.65 2.65 0 0 0 16.60 4.75 Z',
      fill: 'url(#gicon-minimize-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.56 17.56 Q 7.14 18.14 7.71 17.56 L 9.45 15.82 Q 9.77 15.50 10.09 15.82 L 10.27 16.01 Q 10.69 16.42 10.74 15.67 L 10.85 13.85 Q 10.90 13.10 10.15 13.15 L 8.33 13.26 Q 7.58 13.31 7.99 13.73 L 8.18 13.91 Q 8.50 14.23 8.18 14.55 L 6.44 16.29 Q 5.86 16.86 6.44 17.44 Z',
      fill: 'url(#gicon-minimize-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.44 6.44 Q 16.86 5.86 16.29 6.44 L 14.55 8.18 Q 14.23 8.50 13.91 8.18 L 13.73 7.99 Q 13.31 7.58 13.26 8.33 L 13.15 10.15 Q 13.10 10.90 13.85 10.85 L 15.67 10.74 Q 16.42 10.69 16.01 10.27 L 15.82 10.09 Q 15.50 9.77 15.82 9.45 L 17.56 7.71 Q 18.14 7.14 17.56 6.56 Z',
      fill: 'url(#gicon-minimize-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
