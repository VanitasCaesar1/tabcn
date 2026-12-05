import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'check-check',
  name: 'Check check',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-check-check-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-check-check-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 11.40 L 7.68 14.07 L 13.18 8.06 A 1.35 1.35 0 0 1 15.17 9.89 L 8.59 17.08 Q 7.77 17.98 6.91 17.12 L 3.10 13.30 A 1.35 1.35 0 0 1 5.00 11.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-check-check-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 11.40 L 7.68 14.07 L 13.18 8.06 A 1.35 1.35 0 0 1 15.17 9.89 L 8.59 17.08 Q 7.77 17.98 6.91 17.12 L 3.10 13.30 A 1.35 1.35 0 0 1 5.00 11.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-check-check-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 23,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-check-check-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-check-check-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-check-check-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 13.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-check-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.43 11.27 L 13.18 14.02 L 18.75 7.93 A 1.25 1.25 0 0 1 20.60 9.62 L 14.02 16.80 Q 13.27 17.63 12.47 16.84 L 8.67 13.03 A 1.25 1.25 0 0 1 10.43 11.27 Z',
          fill: 'url(#gicon-check-check-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-check-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.93 12.67 L 8.68 15.42 L 14.25 9.33 A 1.25 1.25 0 0 1 16.10 11.02 L 9.52 18.20 Q 8.77 19.03 7.97 18.24 L 4.17 14.43 A 1.25 1.25 0 0 1 5.93 12.67 Z',
          fill: 'url(#gicon-check-check-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-check-check-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-check-check-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.43 11.27 L 13.18 14.02 L 18.75 7.93 A 1.25 1.25 0 0 1 20.60 9.62 L 14.02 16.80 Q 13.27 17.63 12.47 16.84 L 8.67 13.03 A 1.25 1.25 0 0 1 10.43 11.27 Z',
              fill: 'url(#gicon-check-check-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 5.93 12.67 L 8.68 15.42 L 14.25 9.33 A 1.25 1.25 0 0 1 16.10 11.02 L 9.52 18.20 Q 8.77 19.03 7.97 18.24 L 4.17 14.43 A 1.25 1.25 0 0 1 5.93 12.67 Z',
              fill: 'url(#gicon-check-check-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 11.40 L 7.68 14.07 L 13.18 8.06 A 1.35 1.35 0 0 1 15.17 9.89 L 8.59 17.08 Q 7.77 17.98 6.91 17.12 L 3.10 13.30 A 1.35 1.35 0 0 1 5.00 11.40 Z',
      fill: 'url(#gicon-check-check-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 11.40 L 7.68 14.07 L 13.18 8.06 A 1.35 1.35 0 0 1 15.17 9.89 L 8.59 17.08 Q 7.77 17.98 6.91 17.12 L 3.10 13.30 A 1.35 1.35 0 0 1 5.00 11.40 Z M 4.51 11.89 A 0.65 0.65 0 0 0 3.59 12.81 L 7.33 16.55 Q 7.75 16.97 8.14 16.53 L 14.65 9.41 A 0.65 0.65 0 0 0 13.70 8.54 L 7.70 15.08 Z',
      fill: 'url(#gicon-check-check-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
