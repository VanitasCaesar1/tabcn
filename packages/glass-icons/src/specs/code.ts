import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'code',
  name: 'Code',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-code-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-code-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 5.20 L 16.40 5.20 A 3.40 3.40 0 0 1 19.80 8.60 L 19.80 17.60 A 3.40 3.40 0 0 1 16.40 21.00 L 5.60 21.00 A 3.40 3.40 0 0 1 2.20 17.60 L 2.20 8.60 A 3.40 3.40 0 0 1 5.60 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-code-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 5.20 L 16.40 5.20 A 3.40 3.40 0 0 1 19.80 8.60 L 19.80 17.60 A 3.40 3.40 0 0 1 16.40 21.00 L 5.60 21.00 A 3.40 3.40 0 0 1 2.20 17.60 L 2.20 8.60 A 3.40 3.40 0 0 1 5.60 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-code-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-code-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-code-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 15,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-code-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-code-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-code-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.80 2.80 L 18.40 2.80 A 3.40 3.40 0 0 1 21.80 6.20 L 21.80 15.20 A 3.40 3.40 0 0 1 18.40 18.60 L 7.80 18.60 A 3.40 3.40 0 0 1 4.40 15.20 L 4.40 6.20 A 3.40 3.40 0 0 1 7.80 2.80 Z',
          fill: 'url(#gicon-code-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-code-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-code-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.80 2.80 L 18.40 2.80 A 3.40 3.40 0 0 1 21.80 6.20 L 21.80 15.20 A 3.40 3.40 0 0 1 18.40 18.60 L 7.80 18.60 A 3.40 3.40 0 0 1 4.40 15.20 L 4.40 6.20 A 3.40 3.40 0 0 1 7.80 2.80 Z',
              fill: 'url(#gicon-code-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 5.20 L 16.40 5.20 A 3.40 3.40 0 0 1 19.80 8.60 L 19.80 17.60 A 3.40 3.40 0 0 1 16.40 21.00 L 5.60 21.00 A 3.40 3.40 0 0 1 2.20 17.60 L 2.20 8.60 A 3.40 3.40 0 0 1 5.60 5.20 Z',
      fill: 'url(#gicon-code-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 5.20 L 16.40 5.20 A 3.40 3.40 0 0 1 19.80 8.60 L 19.80 17.60 A 3.40 3.40 0 0 1 16.40 21.00 L 5.60 21.00 A 3.40 3.40 0 0 1 2.20 17.60 L 2.20 8.60 A 3.40 3.40 0 0 1 5.60 5.20 Z M 5.60 5.95 A 2.65 2.65 0 0 0 2.95 8.60 L 2.95 17.60 A 2.65 2.65 0 0 0 5.60 20.25 L 16.40 20.25 A 2.65 2.65 0 0 0 19.05 17.60 L 19.05 8.60 A 2.65 2.65 0 0 0 16.40 5.95 Z',
      fill: 'url(#gicon-code-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.42 10.92 L 7.24 13.10 L 9.42 15.28 A 0.88 0.88 0 0 1 8.18 16.52 L 4.76 13.10 L 8.18 9.68 A 0.88 0.88 0 0 1 9.42 10.92 Z',
      fill: 'url(#gicon-code-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.82 9.68 L 17.24 13.10 L 13.82 16.52 A 0.88 0.88 0 0 1 12.58 15.28 L 14.76 13.10 L 12.58 10.92 A 0.88 0.88 0 0 1 13.82 9.68 Z',
      fill: 'url(#gicon-code-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
