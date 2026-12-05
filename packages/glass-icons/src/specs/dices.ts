import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'dices',
  name: 'Dices',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-dices-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-dices-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 9.40 L 12.20 9.40 A 3.00 3.00 0 0 1 15.20 12.40 L 15.20 19.00 A 3.00 3.00 0 0 1 12.20 22.00 L 5.60 22.00 A 3.00 3.00 0 0 1 2.60 19.00 L 2.60 12.40 A 3.00 3.00 0 0 1 5.60 9.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-dices-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 9.40 L 12.20 9.40 A 3.00 3.00 0 0 1 15.20 12.40 L 15.20 19.00 A 3.00 3.00 0 0 1 12.20 22.00 L 5.60 22.00 A 3.00 3.00 0 0 1 2.60 19.00 L 2.60 12.40 A 3.00 3.00 0 0 1 5.60 9.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dices-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 22.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dices-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dices-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 17.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dices-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.7,
      x2: 0,
      y2: 19.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-dices-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.60 7.05 Q 9.40 5.20 11.45 4.40 L 14.55 3.20 Q 16.60 2.40 17.80 4.25 L 20.20 7.95 Q 21.40 9.80 19.35 10.60 L 16.25 11.80 Q 14.20 12.60 13.00 10.75 Z M 6.20 10.00 L 12.80 10.00 A 3.00 3.00 0 0 1 15.80 13.00 L 15.80 19.60 A 3.00 3.00 0 0 1 12.80 22.60 L 6.20 22.60 A 3.00 3.00 0 0 1 3.20 19.60 L 3.20 13.00 A 3.00 3.00 0 0 1 6.20 10.00 Z',
          fill: 'url(#gicon-dices-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-dices-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-dices-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.60 7.05 Q 9.40 5.20 11.45 4.40 L 14.55 3.20 Q 16.60 2.40 17.80 4.25 L 20.20 7.95 Q 21.40 9.80 19.35 10.60 L 16.25 11.80 Q 14.20 12.60 13.00 10.75 Z M 6.20 10.00 L 12.80 10.00 A 3.00 3.00 0 0 1 15.80 13.00 L 15.80 19.60 A 3.00 3.00 0 0 1 12.80 22.60 L 6.20 22.60 A 3.00 3.00 0 0 1 3.20 19.60 L 3.20 13.00 A 3.00 3.00 0 0 1 6.20 10.00 Z',
              fill: 'url(#gicon-dices-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 9.40 L 12.20 9.40 A 3.00 3.00 0 0 1 15.20 12.40 L 15.20 19.00 A 3.00 3.00 0 0 1 12.20 22.00 L 5.60 22.00 A 3.00 3.00 0 0 1 2.60 19.00 L 2.60 12.40 A 3.00 3.00 0 0 1 5.60 9.40 Z',
      fill: 'url(#gicon-dices-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 9.40 L 12.20 9.40 A 3.00 3.00 0 0 1 15.20 12.40 L 15.20 19.00 A 3.00 3.00 0 0 1 12.20 22.00 L 5.60 22.00 A 3.00 3.00 0 0 1 2.60 19.00 L 2.60 12.40 A 3.00 3.00 0 0 1 5.60 9.40 Z M 5.60 10.15 A 2.25 2.25 0 0 0 3.35 12.40 L 3.35 19.00 A 2.25 2.25 0 0 0 5.60 21.25 L 12.20 21.25 A 2.25 2.25 0 0 0 14.45 19.00 L 14.45 12.40 A 2.25 2.25 0 0 0 12.20 10.15 Z',
      fill: 'url(#gicon-dices-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.90 12.80 A 1.10 1.10 0 1 1 7.10 12.80 A 1.10 1.10 0 1 1 4.90 12.80 Z M 7.80 15.70 A 1.10 1.10 0 1 1 10.00 15.70 A 1.10 1.10 0 1 1 7.80 15.70 Z M 10.70 18.60 A 1.10 1.10 0 1 1 12.90 18.60 A 1.10 1.10 0 1 1 10.70 18.60 Z',
      fill: 'url(#gicon-dices-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
