import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ungroup',
  name: 'Ungroup',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ungroup-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ungroup-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.60 11.20 L 19.00 11.20 A 2.40 2.40 0 0 1 21.40 13.60 L 21.40 19.00 A 2.40 2.40 0 0 1 19.00 21.40 L 13.60 21.40 A 2.40 2.40 0 0 1 11.20 19.00 L 11.20 13.60 A 2.40 2.40 0 0 1 13.60 11.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ungroup-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.60 11.20 L 19.00 11.20 A 2.40 2.40 0 0 1 21.40 13.60 L 21.40 19.00 A 2.40 2.40 0 0 1 19.00 21.40 L 13.60 21.40 A 2.40 2.40 0 0 1 11.20 19.00 L 11.20 13.60 A 2.40 2.40 0 0 1 13.60 11.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ungroup-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ungroup-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ungroup-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 17.52,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ungroup-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.00 2.60 L 10.40 2.60 A 2.40 2.40 0 0 1 12.80 5.00 L 12.80 10.40 A 2.40 2.40 0 0 1 10.40 12.80 L 5.00 12.80 A 2.40 2.40 0 0 1 2.60 10.40 L 2.60 5.00 A 2.40 2.40 0 0 1 5.00 2.60 Z M 14.30 11.90 L 19.70 11.90 A 2.40 2.40 0 0 1 22.10 14.30 L 22.10 19.70 A 2.40 2.40 0 0 1 19.70 22.10 L 14.30 22.10 A 2.40 2.40 0 0 1 11.90 19.70 L 11.90 14.30 A 2.40 2.40 0 0 1 14.30 11.90 Z',
          fill: 'url(#gicon-ungroup-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ungroup-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ungroup-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.00 2.60 L 10.40 2.60 A 2.40 2.40 0 0 1 12.80 5.00 L 12.80 10.40 A 2.40 2.40 0 0 1 10.40 12.80 L 5.00 12.80 A 2.40 2.40 0 0 1 2.60 10.40 L 2.60 5.00 A 2.40 2.40 0 0 1 5.00 2.60 Z M 14.30 11.90 L 19.70 11.90 A 2.40 2.40 0 0 1 22.10 14.30 L 22.10 19.70 A 2.40 2.40 0 0 1 19.70 22.10 L 14.30 22.10 A 2.40 2.40 0 0 1 11.90 19.70 L 11.90 14.30 A 2.40 2.40 0 0 1 14.30 11.90 Z',
              fill: 'url(#gicon-ungroup-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.60 11.20 L 19.00 11.20 A 2.40 2.40 0 0 1 21.40 13.60 L 21.40 19.00 A 2.40 2.40 0 0 1 19.00 21.40 L 13.60 21.40 A 2.40 2.40 0 0 1 11.20 19.00 L 11.20 13.60 A 2.40 2.40 0 0 1 13.60 11.20 Z',
      fill: 'url(#gicon-ungroup-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.60 11.20 L 19.00 11.20 A 2.40 2.40 0 0 1 21.40 13.60 L 21.40 19.00 A 2.40 2.40 0 0 1 19.00 21.40 L 13.60 21.40 A 2.40 2.40 0 0 1 11.20 19.00 L 11.20 13.60 A 2.40 2.40 0 0 1 13.60 11.20 Z M 13.60 11.95 A 1.65 1.65 0 0 0 11.95 13.60 L 11.95 19.00 A 1.65 1.65 0 0 0 13.60 20.65 L 19.00 20.65 A 1.65 1.65 0 0 0 20.65 19.00 L 20.65 13.60 A 1.65 1.65 0 0 0 19.00 11.95 Z',
      fill: 'url(#gicon-ungroup-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
