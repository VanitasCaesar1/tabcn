import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'laptop-minimal',
  name: 'Laptop minimal',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-laptop-minimal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-laptop-minimal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.00 6.00 L 17.00 6.00 A 1.60 1.60 0 0 1 18.60 7.60 L 18.60 14.20 A 1.60 1.60 0 0 1 17.00 15.80 L 7.00 15.80 A 1.60 1.60 0 0 1 5.40 14.20 L 5.40 7.60 A 1.60 1.60 0 0 1 7.00 6.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-laptop-minimal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.00 6.00 L 17.00 6.00 A 1.60 1.60 0 0 1 18.60 7.60 L 18.60 14.20 A 1.60 1.60 0 0 1 17.00 15.80 L 7.00 15.80 A 1.60 1.60 0 0 1 5.40 14.20 L 5.40 7.60 A 1.60 1.60 0 0 1 7.00 6.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-laptop-minimal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-laptop-minimal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-laptop-minimal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 12.08,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-laptop-minimal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.20 17.40 L 20.80 17.40 A 1.40 1.40 0 0 1 22.20 18.80 L 22.20 18.80 A 1.40 1.40 0 0 1 20.80 20.20 L 3.20 20.20 A 1.40 1.40 0 0 1 1.80 18.80 L 1.80 18.80 A 1.40 1.40 0 0 1 3.20 17.40 Z M 6.60 4.60 L 17.40 4.60 A 2.60 2.60 0 0 1 20.00 7.20 L 20.00 14.60 A 2.60 2.60 0 0 1 17.40 17.20 L 6.60 17.20 A 2.60 2.60 0 0 1 4.00 14.60 L 4.00 7.20 A 2.60 2.60 0 0 1 6.60 4.60 Z',
          fill: 'url(#gicon-laptop-minimal-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-laptop-minimal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-laptop-minimal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.20 17.40 L 20.80 17.40 A 1.40 1.40 0 0 1 22.20 18.80 L 22.20 18.80 A 1.40 1.40 0 0 1 20.80 20.20 L 3.20 20.20 A 1.40 1.40 0 0 1 1.80 18.80 L 1.80 18.80 A 1.40 1.40 0 0 1 3.20 17.40 Z M 6.60 4.60 L 17.40 4.60 A 2.60 2.60 0 0 1 20.00 7.20 L 20.00 14.60 A 2.60 2.60 0 0 1 17.40 17.20 L 6.60 17.20 A 2.60 2.60 0 0 1 4.00 14.60 L 4.00 7.20 A 2.60 2.60 0 0 1 6.60 4.60 Z',
              fill: 'url(#gicon-laptop-minimal-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.00 6.00 L 17.00 6.00 A 1.60 1.60 0 0 1 18.60 7.60 L 18.60 14.20 A 1.60 1.60 0 0 1 17.00 15.80 L 7.00 15.80 A 1.60 1.60 0 0 1 5.40 14.20 L 5.40 7.60 A 1.60 1.60 0 0 1 7.00 6.00 Z',
      fill: 'url(#gicon-laptop-minimal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 6.00 L 17.00 6.00 A 1.60 1.60 0 0 1 18.60 7.60 L 18.60 14.20 A 1.60 1.60 0 0 1 17.00 15.80 L 7.00 15.80 A 1.60 1.60 0 0 1 5.40 14.20 L 5.40 7.60 A 1.60 1.60 0 0 1 7.00 6.00 Z M 7.00 6.75 A 0.85 0.85 0 0 0 6.15 7.60 L 6.15 14.20 A 0.85 0.85 0 0 0 7.00 15.05 L 17.00 15.05 A 0.85 0.85 0 0 0 17.85 14.20 L 17.85 7.60 A 0.85 0.85 0 0 0 17.00 6.75 Z',
      fill: 'url(#gicon-laptop-minimal-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
