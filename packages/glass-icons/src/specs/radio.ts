import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'radio',
  name: 'Radio',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-radio-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-radio-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 7.00 L 18.20 7.00 A 3.60 3.60 0 0 1 21.80 10.60 L 21.80 17.40 A 3.60 3.60 0 0 1 18.20 21.00 L 5.80 21.00 A 3.60 3.60 0 0 1 2.20 17.40 L 2.20 10.60 A 3.60 3.60 0 0 1 5.80 7.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-radio-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 7.00 L 18.20 7.00 A 3.60 3.60 0 0 1 21.80 10.60 L 21.80 17.40 A 3.60 3.60 0 0 1 18.20 21.00 L 5.80 21.00 A 3.60 3.60 0 0 1 2.20 17.40 L 2.20 10.60 A 3.60 3.60 0 0 1 5.80 7.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.5,
      x2: 0,
      y2: 13.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 15.68,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.95,
      x2: 0,
      y2: 17.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-radio-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.83 9.01 L 18.03 4.21 A 1.10 1.10 0 0 0 17.17 2.19 L 5.97 6.99 A 1.10 1.10 0 0 0 6.83 9.01 Z M 16.75 3.00 A 1.45 1.45 0 1 1 19.65 3.00 A 1.45 1.45 0 1 1 16.75 3.00 Z',
          fill: 'url(#gicon-radio-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-radio-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-radio-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.83 9.01 L 18.03 4.21 A 1.10 1.10 0 0 0 17.17 2.19 L 5.97 6.99 A 1.10 1.10 0 0 0 6.83 9.01 Z M 16.75 3.00 A 1.45 1.45 0 1 1 19.65 3.00 A 1.45 1.45 0 1 1 16.75 3.00 Z',
              fill: 'url(#gicon-radio-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 7.00 L 18.20 7.00 A 3.60 3.60 0 0 1 21.80 10.60 L 21.80 17.40 A 3.60 3.60 0 0 1 18.20 21.00 L 5.80 21.00 A 3.60 3.60 0 0 1 2.20 17.40 L 2.20 10.60 A 3.60 3.60 0 0 1 5.80 7.00 Z',
      fill: 'url(#gicon-radio-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 7.00 L 18.20 7.00 A 3.60 3.60 0 0 1 21.80 10.60 L 21.80 17.40 A 3.60 3.60 0 0 1 18.20 21.00 L 5.80 21.00 A 3.60 3.60 0 0 1 2.20 17.40 L 2.20 10.60 A 3.60 3.60 0 0 1 5.80 7.00 Z M 5.80 7.75 A 2.85 2.85 0 0 0 2.95 10.60 L 2.95 17.40 A 2.85 2.85 0 0 0 5.80 20.25 L 18.20 20.25 A 2.85 2.85 0 0 0 21.05 17.40 L 21.05 10.60 A 2.85 2.85 0 0 0 18.20 7.75 Z',
      fill: 'url(#gicon-radio-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.95 14.00 A 3.05 3.05 0 1 1 11.05 14.00 A 3.05 3.05 0 1 1 4.95 14.00 Z',
      fill: 'url(#gicon-radio-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.95 11.40 L 17.85 11.40 A 0.75 0.75 0 0 1 18.60 12.15 L 18.60 12.15 A 0.75 0.75 0 0 1 17.85 12.90 L 13.95 12.90 A 0.75 0.75 0 0 1 13.20 12.15 L 13.20 12.15 A 0.75 0.75 0 0 1 13.95 11.40 Z M 13.95 14.70 L 17.85 14.70 A 0.75 0.75 0 0 1 18.60 15.45 L 18.60 15.45 A 0.75 0.75 0 0 1 17.85 16.20 L 13.95 16.20 A 0.75 0.75 0 0 1 13.20 15.45 L 13.20 15.45 A 0.75 0.75 0 0 1 13.95 14.70 Z',
      fill: 'url(#gicon-radio-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
