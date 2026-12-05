import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'rotate-cw',
  name: 'Rotate cw',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-rotate-cw-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-cw-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 20.08 16.00 A 9.15 9.15 0 1 1 14.06 2.78 L 14.51 0.84 L 17.37 6.33 L 12.91 7.75 L 13.36 5.81 A 6.05 6.05 0 1 0 17.34 14.54 A 1.55 1.55 0 0 1 20.08 16.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-cw-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 20.08 16.00 A 9.15 9.15 0 1 1 14.06 2.78 L 14.51 0.84 L 17.37 6.33 L 12.91 7.75 L 13.36 5.81 A 6.05 6.05 0 1 0 17.34 14.54 A 1.55 1.55 0 0 1 20.08 16.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-cw-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-cw-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 0.56,
      x2: 0,
      y2: 22.84,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rotate-cw-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 0.56,
      x2: 0,
      y2: 14.37,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-rotate-cw-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 20.08 16.00 A 9.15 9.15 0 1 1 14.06 2.78 L 14.51 0.84 L 17.37 6.33 L 12.91 7.75 L 13.36 5.81 A 6.05 6.05 0 1 0 17.34 14.54 A 1.55 1.55 0 0 1 20.08 16.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-cw-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 20.55 16.65 A 8.95 8.95 0 1 1 14.97 3.80 L 15.35 2.36 L 18.02 7.08 L 13.88 7.86 L 14.27 6.41 A 6.25 6.25 0 1 0 18.17 15.38 A 1.35 1.35 0 0 1 20.55 16.65 Z',
          fill: 'url(#gicon-rotate-cw-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-cw-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-rotate-cw-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 20.55 16.65 A 8.95 8.95 0 1 1 14.97 3.80 L 15.35 2.36 L 18.02 7.08 L 13.88 7.86 L 14.27 6.41 A 6.25 6.25 0 1 0 18.17 15.38 A 1.35 1.35 0 0 1 20.55 16.65 Z',
              fill: 'url(#gicon-rotate-cw-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 20.08 16.00 A 9.15 9.15 0 1 1 14.06 2.78 L 14.51 0.84 L 17.37 6.33 L 12.91 7.75 L 13.36 5.81 A 6.05 6.05 0 1 0 17.34 14.54 A 1.55 1.55 0 0 1 20.08 16.00 Z',
      fill: 'url(#gicon-rotate-cw-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rotate-cw-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 20.08 16.00 A 9.15 9.15 0 1 1 14.06 2.78 L 14.51 0.84 L 17.37 6.33 L 12.91 7.75 L 13.36 5.81 A 6.05 6.05 0 1 0 17.34 14.54 A 1.55 1.55 0 0 1 20.08 16.00 Z',
          fill: 'none',
          stroke: 'url(#gicon-rotate-cw-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
