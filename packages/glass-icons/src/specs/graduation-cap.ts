import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'graduation-cap',
  name: 'Graduation cap',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-graduation-cap-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-graduation-cap-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.05 10.04 Q 1.80 9.40 3.05 8.76 L 10.75 4.84 Q 12.00 4.20 13.25 4.84 L 20.95 8.76 Q 22.20 9.40 20.95 10.04 L 13.25 13.96 Q 12.00 14.60 10.75 13.96 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-graduation-cap-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.05 10.04 Q 1.80 9.40 3.05 8.76 L 10.75 4.84 Q 12.00 4.20 13.25 4.84 L 20.95 8.76 Q 22.20 9.40 20.95 10.04 L 13.25 13.96 Q 12.00 14.60 10.75 13.96 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-graduation-cap-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-graduation-cap-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-graduation-cap-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 10.65,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-graduation-cap-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.20 11.60 Q 6.20 10.60 7.20 10.60 L 16.80 10.60 Q 17.80 10.60 17.80 11.60 L 17.80 15.00 Q 17.80 16.80 16.18 17.58 L 13.98 18.64 Q 12.00 19.60 10.02 18.64 L 7.82 17.58 Q 6.20 16.80 6.20 15.00 Z M 19.55 9.40 L 19.55 16.80 A 1.05 1.05 0 0 0 21.65 16.80 L 21.65 9.40 A 1.05 1.05 0 0 0 19.55 9.40 Z M 19.10 17.40 A 1.50 1.50 0 1 1 22.10 17.40 A 1.50 1.50 0 1 1 19.10 17.40 Z M 3.70 10.84 Q 2.45 10.20 3.70 9.56 L 11.40 5.64 Q 12.65 5.00 13.90 5.64 L 21.60 9.56 Q 22.85 10.20 21.60 10.84 L 13.90 14.76 Q 12.65 15.40 11.40 14.76 Z',
          fill: 'url(#gicon-graduation-cap-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-graduation-cap-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-graduation-cap-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.20 11.60 Q 6.20 10.60 7.20 10.60 L 16.80 10.60 Q 17.80 10.60 17.80 11.60 L 17.80 15.00 Q 17.80 16.80 16.18 17.58 L 13.98 18.64 Q 12.00 19.60 10.02 18.64 L 7.82 17.58 Q 6.20 16.80 6.20 15.00 Z M 19.55 9.40 L 19.55 16.80 A 1.05 1.05 0 0 0 21.65 16.80 L 21.65 9.40 A 1.05 1.05 0 0 0 19.55 9.40 Z M 19.10 17.40 A 1.50 1.50 0 1 1 22.10 17.40 A 1.50 1.50 0 1 1 19.10 17.40 Z M 3.70 10.84 Q 2.45 10.20 3.70 9.56 L 11.40 5.64 Q 12.65 5.00 13.90 5.64 L 21.60 9.56 Q 22.85 10.20 21.60 10.84 L 13.90 14.76 Q 12.65 15.40 11.40 14.76 Z',
              fill: 'url(#gicon-graduation-cap-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.05 10.04 Q 1.80 9.40 3.05 8.76 L 10.75 4.84 Q 12.00 4.20 13.25 4.84 L 20.95 8.76 Q 22.20 9.40 20.95 10.04 L 13.25 13.96 Q 12.00 14.60 10.75 13.96 Z',
      fill: 'url(#gicon-graduation-cap-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.05 10.04 Q 1.80 9.40 3.05 8.76 L 10.75 4.84 Q 12.00 4.20 13.25 4.84 L 20.95 8.76 Q 22.20 9.40 20.95 10.04 L 13.25 13.96 Q 12.00 14.60 10.75 13.96 Z M 11.22 13.36 Q 12.00 13.76 12.78 13.36 L 19.77 9.80 Q 20.55 9.40 19.77 9.00 L 12.78 5.44 Q 12.00 5.04 11.22 5.44 L 4.23 9.00 Q 3.45 9.40 4.23 9.80 Z',
      fill: 'url(#gicon-graduation-cap-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
