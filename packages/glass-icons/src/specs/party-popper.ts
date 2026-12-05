import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'party-popper',
  name: 'Party popper',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-party-popper-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-party-popper-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.14 20.81 Q 2.80 21.20 3.19 19.86 L 6.15 9.74 Q 6.60 8.20 7.73 9.33 L 14.67 16.27 Q 15.80 17.40 14.26 17.85 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-party-popper-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.14 20.81 Q 2.80 21.20 3.19 19.86 L 6.15 9.74 Q 6.60 8.20 7.73 9.33 L 14.67 16.27 Q 15.80 17.40 14.26 17.85 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-party-popper-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-party-popper-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-party-popper-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-party-popper-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 16.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-party-popper-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.94 21.61 Q 3.60 22.00 3.99 20.66 L 6.95 10.54 Q 7.40 9.00 8.53 10.13 L 15.47 17.07 Q 16.60 18.20 15.06 18.65 Z',
          fill: 'url(#gicon-party-popper-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-party-popper-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.41 8.59 L 14.81 3.59 A 0.90 0.90 0 0 0 13.19 2.81 L 10.79 7.81 A 0.90 0.90 0 0 0 12.41 8.59 Z M 16.19 13.21 L 21.19 10.81 A 0.90 0.90 0 0 0 20.41 9.19 L 15.41 11.59 A 0.90 0.90 0 0 0 16.19 13.21 Z M 14.27 11.07 L 19.87 5.47 A 0.95 0.95 0 0 0 18.53 4.13 L 12.93 9.73 A 0.95 0.95 0 0 0 14.27 11.07 Z M 8.40 4.20 A 1.20 1.20 0 1 1 10.80 4.20 A 1.20 1.20 0 1 1 8.40 4.20 Z M 18.80 14.80 A 1.20 1.20 0 1 1 21.20 14.80 A 1.20 1.20 0 1 1 18.80 14.80 Z M 6.80 14.00 L 10.80 18.00 A 0.85 0.85 0 0 0 12.00 16.80 L 8.00 12.80 A 0.85 0.85 0 0 0 6.80 14.00 Z',
          fill: 'url(#gicon-party-popper-glass-b1)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-party-popper-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-party-popper-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.94 21.61 Q 3.60 22.00 3.99 20.66 L 6.95 10.54 Q 7.40 9.00 8.53 10.13 L 15.47 17.07 Q 16.60 18.20 15.06 18.65 Z',
              fill: 'url(#gicon-party-popper-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 12.41 8.59 L 14.81 3.59 A 0.90 0.90 0 0 0 13.19 2.81 L 10.79 7.81 A 0.90 0.90 0 0 0 12.41 8.59 Z M 16.19 13.21 L 21.19 10.81 A 0.90 0.90 0 0 0 20.41 9.19 L 15.41 11.59 A 0.90 0.90 0 0 0 16.19 13.21 Z M 14.27 11.07 L 19.87 5.47 A 0.95 0.95 0 0 0 18.53 4.13 L 12.93 9.73 A 0.95 0.95 0 0 0 14.27 11.07 Z M 8.40 4.20 A 1.20 1.20 0 1 1 10.80 4.20 A 1.20 1.20 0 1 1 8.40 4.20 Z M 18.80 14.80 A 1.20 1.20 0 1 1 21.20 14.80 A 1.20 1.20 0 1 1 18.80 14.80 Z M 6.80 14.00 L 10.80 18.00 A 0.85 0.85 0 0 0 12.00 16.80 L 8.00 12.80 A 0.85 0.85 0 0 0 6.80 14.00 Z',
              fill: 'url(#gicon-party-popper-glass-b1)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.14 20.81 Q 2.80 21.20 3.19 19.86 L 6.15 9.74 Q 6.60 8.20 7.73 9.33 L 14.67 16.27 Q 15.80 17.40 14.26 17.85 Z',
      fill: 'url(#gicon-party-popper-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.14 20.81 Q 2.80 21.20 3.19 19.86 L 6.15 9.74 Q 6.60 8.20 7.73 9.33 L 14.67 16.27 Q 15.80 17.40 14.26 17.85 Z M 13.34 17.34 Q 14.37 17.04 13.61 16.28 L 7.72 10.39 Q 6.96 9.63 6.66 10.66 L 4.15 19.26 Q 3.90 20.10 4.74 19.85 Z',
      fill: 'url(#gicon-party-popper-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
