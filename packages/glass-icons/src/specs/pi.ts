import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pi',
  name: 'Pi',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pi-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pi-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 5.40 L 18.80 5.40 A 1.60 1.60 0 0 1 20.40 7.00 L 20.40 7.00 A 1.60 1.60 0 0 1 18.80 8.60 L 5.20 8.60 A 1.60 1.60 0 0 1 3.60 7.00 L 3.60 7.00 A 1.60 1.60 0 0 1 5.20 5.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pi-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 5.40 L 18.80 5.40 A 1.60 1.60 0 0 1 20.40 7.00 L 20.40 7.00 A 1.60 1.60 0 0 1 18.80 8.60 L 5.20 8.60 A 1.60 1.60 0 0 1 3.60 7.00 L 3.60 7.00 A 1.60 1.60 0 0 1 5.20 5.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pi-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.1,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pi-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 8.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pi-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 7.38,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pi-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.60 7.80 L 8.60 7.80 A 1.40 1.40 0 0 1 10.00 9.20 L 10.00 19.00 A 1.40 1.40 0 0 1 8.60 20.40 L 8.60 20.40 A 1.40 1.40 0 0 1 7.20 19.00 L 7.20 9.20 A 1.40 1.40 0 0 1 8.60 7.80 Z M 15.40 7.80 L 15.40 7.80 A 1.40 1.40 0 0 1 16.80 9.20 L 16.80 19.00 A 1.40 1.40 0 0 1 15.40 20.40 L 15.40 20.40 A 1.40 1.40 0 0 1 14.00 19.00 L 14.00 9.20 A 1.40 1.40 0 0 1 15.40 7.80 Z M 15.60 17.60 L 18.00 17.60 A 1.40 1.40 0 0 1 19.40 19.00 L 19.40 19.00 A 1.40 1.40 0 0 1 18.00 20.40 L 15.60 20.40 A 1.40 1.40 0 0 1 14.20 19.00 L 14.20 19.00 A 1.40 1.40 0 0 1 15.60 17.60 Z M 4.20 7.50 Q 4.20 6.10 5.60 6.10 L 19.60 6.10 Q 21.00 6.10 21.00 7.50 L 21.00 7.90 Q 21.00 9.30 19.60 9.30 L 5.60 9.30 Q 4.20 9.30 4.20 7.90 Z',
          fill: 'url(#gicon-pi-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pi-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pi-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.60 7.80 L 8.60 7.80 A 1.40 1.40 0 0 1 10.00 9.20 L 10.00 19.00 A 1.40 1.40 0 0 1 8.60 20.40 L 8.60 20.40 A 1.40 1.40 0 0 1 7.20 19.00 L 7.20 9.20 A 1.40 1.40 0 0 1 8.60 7.80 Z M 15.40 7.80 L 15.40 7.80 A 1.40 1.40 0 0 1 16.80 9.20 L 16.80 19.00 A 1.40 1.40 0 0 1 15.40 20.40 L 15.40 20.40 A 1.40 1.40 0 0 1 14.00 19.00 L 14.00 9.20 A 1.40 1.40 0 0 1 15.40 7.80 Z M 15.60 17.60 L 18.00 17.60 A 1.40 1.40 0 0 1 19.40 19.00 L 19.40 19.00 A 1.40 1.40 0 0 1 18.00 20.40 L 15.60 20.40 A 1.40 1.40 0 0 1 14.20 19.00 L 14.20 19.00 A 1.40 1.40 0 0 1 15.60 17.60 Z M 4.20 7.50 Q 4.20 6.10 5.60 6.10 L 19.60 6.10 Q 21.00 6.10 21.00 7.50 L 21.00 7.90 Q 21.00 9.30 19.60 9.30 L 5.60 9.30 Q 4.20 9.30 4.20 7.90 Z',
              fill: 'url(#gicon-pi-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 5.40 L 18.80 5.40 A 1.60 1.60 0 0 1 20.40 7.00 L 20.40 7.00 A 1.60 1.60 0 0 1 18.80 8.60 L 5.20 8.60 A 1.60 1.60 0 0 1 3.60 7.00 L 3.60 7.00 A 1.60 1.60 0 0 1 5.20 5.40 Z',
      fill: 'url(#gicon-pi-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 5.40 L 18.80 5.40 A 1.60 1.60 0 0 1 20.40 7.00 L 20.40 7.00 A 1.60 1.60 0 0 1 18.80 8.60 L 5.20 8.60 A 1.60 1.60 0 0 1 3.60 7.00 L 3.60 7.00 A 1.60 1.60 0 0 1 5.20 5.40 Z M 5.20 6.15 A 0.85 0.85 0 0 0 4.35 7.00 L 4.35 7.00 A 0.85 0.85 0 0 0 5.20 7.85 L 18.80 7.85 A 0.85 0.85 0 0 0 19.65 7.00 L 19.65 7.00 A 0.85 0.85 0 0 0 18.80 6.15 Z',
      fill: 'url(#gicon-pi-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
