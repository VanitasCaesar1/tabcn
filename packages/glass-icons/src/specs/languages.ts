import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'languages',
  name: 'Languages',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-languages-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-languages-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 9.20 L 12.00 9.20 A 2.80 2.80 0 0 1 14.80 12.00 L 14.80 18.60 A 2.80 2.80 0 0 1 12.00 21.40 L 5.40 21.40 A 2.80 2.80 0 0 1 2.60 18.60 L 2.60 12.00 A 2.80 2.80 0 0 1 5.40 9.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-languages-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 9.20 L 12.00 9.20 A 2.80 2.80 0 0 1 14.80 12.00 L 14.80 18.60 A 2.80 2.80 0 0 1 12.00 21.40 L 5.40 21.40 A 2.80 2.80 0 0 1 2.60 18.60 L 2.60 12.00 A 2.80 2.80 0 0 1 5.40 9.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-languages-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-languages-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-languages-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 16.76,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-languages-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.8,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-languages-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-languages-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.60 3.00 L 18.80 3.00 A 2.60 2.60 0 0 1 21.40 5.60 L 21.40 11.80 A 2.60 2.60 0 0 1 18.80 14.40 L 12.60 14.40 A 2.60 2.60 0 0 1 10.00 11.80 L 10.00 5.60 A 2.60 2.60 0 0 1 12.60 3.00 Z',
          fill: 'url(#gicon-languages-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-languages-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-languages-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.60 3.00 L 18.80 3.00 A 2.60 2.60 0 0 1 21.40 5.60 L 21.40 11.80 A 2.60 2.60 0 0 1 18.80 14.40 L 12.60 14.40 A 2.60 2.60 0 0 1 10.00 11.80 L 10.00 5.60 A 2.60 2.60 0 0 1 12.60 3.00 Z',
              fill: 'url(#gicon-languages-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 9.20 L 12.00 9.20 A 2.80 2.80 0 0 1 14.80 12.00 L 14.80 18.60 A 2.80 2.80 0 0 1 12.00 21.40 L 5.40 21.40 A 2.80 2.80 0 0 1 2.60 18.60 L 2.60 12.00 A 2.80 2.80 0 0 1 5.40 9.20 Z',
      fill: 'url(#gicon-languages-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 9.20 L 12.00 9.20 A 2.80 2.80 0 0 1 14.80 12.00 L 14.80 18.60 A 2.80 2.80 0 0 1 12.00 21.40 L 5.40 21.40 A 2.80 2.80 0 0 1 2.60 18.60 L 2.60 12.00 A 2.80 2.80 0 0 1 5.40 9.20 Z M 5.40 9.95 A 2.05 2.05 0 0 0 3.35 12.00 L 3.35 18.60 A 2.05 2.05 0 0 0 5.40 20.65 L 12.00 20.65 A 2.05 2.05 0 0 0 14.05 18.60 L 14.05 12.00 A 2.05 2.05 0 0 0 12.00 9.95 Z',
      fill: 'url(#gicon-languages-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.01 18.27 L 7.91 11.27 L 9.49 11.27 L 12.39 18.27 A 0.85 0.85 0 0 1 10.81 18.93 L 8.70 13.82 L 6.59 18.93 A 0.85 0.85 0 0 1 5.01 18.27 Z M 7.55 15.60 L 9.85 15.60 A 0.75 0.75 0 0 1 10.60 16.35 L 10.60 16.35 A 0.75 0.75 0 0 1 9.85 17.10 L 7.55 17.10 A 0.75 0.75 0 0 1 6.80 16.35 L 6.80 16.35 A 0.75 0.75 0 0 1 7.55 15.60 Z',
      fill: 'url(#gicon-languages-glass-f0)',
      fillRule: 'nonzero',
    },
    {
      tag: 'path',
      d: 'M 15.05 4.60 L 15.05 6.20 A 0.65 0.65 0 0 0 16.35 6.20 L 16.35 4.60 A 0.65 0.65 0 0 0 15.05 4.60 Z M 13.08 6.20 L 18.32 6.20 A 0.68 0.68 0 0 1 19.00 6.88 L 19.00 6.88 A 0.68 0.68 0 0 1 18.32 7.55 L 13.08 7.55 A 0.68 0.68 0 0 1 12.40 6.88 L 12.40 6.88 A 0.68 0.68 0 0 1 13.08 6.20 Z M 13.09 8.05 L 17.29 12.85 A 0.68 0.68 0 0 0 18.31 11.95 L 14.11 7.15 A 0.68 0.68 0 0 0 13.09 8.05 Z M 17.29 7.15 L 13.09 11.95 A 0.68 0.68 0 0 0 14.11 12.85 L 18.31 8.05 A 0.68 0.68 0 0 0 17.29 7.15 Z',
      fill: 'url(#gicon-languages-glass-f1)',
      fillRule: 'nonzero',
    },
  ],
};
