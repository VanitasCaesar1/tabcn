import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'projector',
  name: 'Projector',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-projector-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-projector-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 7.40 L 18.40 7.40 A 2.80 2.80 0 0 1 21.20 10.20 L 21.20 13.80 A 2.80 2.80 0 0 1 18.40 16.60 L 5.60 16.60 A 2.80 2.80 0 0 1 2.80 13.80 L 2.80 10.20 A 2.80 2.80 0 0 1 5.60 7.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-projector-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 7.40 L 18.40 7.40 A 2.80 2.80 0 0 1 21.20 10.20 L 21.20 13.80 A 2.80 2.80 0 0 1 18.40 16.60 L 5.60 16.60 A 2.80 2.80 0 0 1 2.80 13.80 L 2.80 10.20 A 2.80 2.80 0 0 1 5.60 7.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-projector-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 19,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-projector-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 16.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-projector-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 13.1,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-projector-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-projector-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.20 7.20 L 18.80 7.20 A 3.00 3.00 0 0 1 21.80 10.20 L 21.80 14.00 A 3.00 3.00 0 0 1 18.80 17.00 L 5.20 17.00 A 3.00 3.00 0 0 1 2.20 14.00 L 2.20 10.20 A 3.00 3.00 0 0 1 5.20 7.20 Z M 5.80 16.00 L 6.60 16.00 A 1.20 1.20 0 0 1 7.80 17.20 L 7.80 17.80 A 1.20 1.20 0 0 1 6.60 19.00 L 5.80 19.00 A 1.20 1.20 0 0 1 4.60 17.80 L 4.60 17.20 A 1.20 1.20 0 0 1 5.80 16.00 Z M 17.40 16.00 L 18.20 16.00 A 1.20 1.20 0 0 1 19.40 17.20 L 19.40 17.80 A 1.20 1.20 0 0 1 18.20 19.00 L 17.40 19.00 A 1.20 1.20 0 0 1 16.20 17.80 L 16.20 17.20 A 1.20 1.20 0 0 1 17.40 16.00 Z',
          fill: 'url(#gicon-projector-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-projector-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-projector-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.20 7.20 L 18.80 7.20 A 3.00 3.00 0 0 1 21.80 10.20 L 21.80 14.00 A 3.00 3.00 0 0 1 18.80 17.00 L 5.20 17.00 A 3.00 3.00 0 0 1 2.20 14.00 L 2.20 10.20 A 3.00 3.00 0 0 1 5.20 7.20 Z M 5.80 16.00 L 6.60 16.00 A 1.20 1.20 0 0 1 7.80 17.20 L 7.80 17.80 A 1.20 1.20 0 0 1 6.60 19.00 L 5.80 19.00 A 1.20 1.20 0 0 1 4.60 17.80 L 4.60 17.20 A 1.20 1.20 0 0 1 5.80 16.00 Z M 17.40 16.00 L 18.20 16.00 A 1.20 1.20 0 0 1 19.40 17.20 L 19.40 17.80 A 1.20 1.20 0 0 1 18.20 19.00 L 17.40 19.00 A 1.20 1.20 0 0 1 16.20 17.80 L 16.20 17.20 A 1.20 1.20 0 0 1 17.40 16.00 Z',
              fill: 'url(#gicon-projector-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 7.40 L 18.40 7.40 A 2.80 2.80 0 0 1 21.20 10.20 L 21.20 13.80 A 2.80 2.80 0 0 1 18.40 16.60 L 5.60 16.60 A 2.80 2.80 0 0 1 2.80 13.80 L 2.80 10.20 A 2.80 2.80 0 0 1 5.60 7.40 Z',
      fill: 'url(#gicon-projector-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 7.40 L 18.40 7.40 A 2.80 2.80 0 0 1 21.20 10.20 L 21.20 13.80 A 2.80 2.80 0 0 1 18.40 16.60 L 5.60 16.60 A 2.80 2.80 0 0 1 2.80 13.80 L 2.80 10.20 A 2.80 2.80 0 0 1 5.60 7.40 Z M 5.60 8.15 A 2.05 2.05 0 0 0 3.55 10.20 L 3.55 13.80 A 2.05 2.05 0 0 0 5.60 15.85 L 18.40 15.85 A 2.05 2.05 0 0 0 20.45 13.80 L 20.45 10.20 A 2.05 2.05 0 0 0 18.40 8.15 Z',
      fill: 'url(#gicon-projector-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.20 12.00 A 3.20 3.20 0 1 1 18.60 12.00 A 3.20 3.20 0 1 1 12.20 12.00 Z M 13.85 12.00 A 1.55 1.55 0 1 0 16.95 12.00 A 1.55 1.55 0 1 0 13.85 12.00 Z M 14.45 12.00 A 0.95 0.95 0 1 1 16.35 12.00 A 0.95 0.95 0 1 1 14.45 12.00 Z M 5.70 10.20 L 9.10 10.20 A 0.70 0.70 0 0 1 9.80 10.90 L 9.80 10.90 A 0.70 0.70 0 0 1 9.10 11.60 L 5.70 11.60 A 0.70 0.70 0 0 1 5.00 10.90 L 5.00 10.90 A 0.70 0.70 0 0 1 5.70 10.20 Z M 5.70 13.00 L 7.90 13.00 A 0.70 0.70 0 0 1 8.60 13.70 L 8.60 13.70 A 0.70 0.70 0 0 1 7.90 14.40 L 5.70 14.40 A 0.70 0.70 0 0 1 5.00 13.70 L 5.00 13.70 A 0.70 0.70 0 0 1 5.70 13.00 Z',
      fill: 'url(#gicon-projector-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
