import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'dice-6',
  name: 'Dice 6',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-dice-6-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-dice-6-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 4.40 L 15.60 4.40 A 4.00 4.00 0 0 1 19.60 8.40 L 19.60 17.60 A 4.00 4.00 0 0 1 15.60 21.60 L 6.40 21.60 A 4.00 4.00 0 0 1 2.40 17.60 L 2.40 8.40 A 4.00 4.00 0 0 1 6.40 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-dice-6-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 4.40 L 15.60 4.40 A 4.00 4.00 0 0 1 19.60 8.40 L 19.60 17.60 A 4.00 4.00 0 0 1 15.60 21.60 L 6.40 21.60 A 4.00 4.00 0 0 1 2.40 17.60 L 2.40 8.40 A 4.00 4.00 0 0 1 6.40 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dice-6-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dice-6-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dice-6-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 15.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-dice-6-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.95,
      x2: 0,
      y2: 19.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-dice-6-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.40 2.40 L 17.60 2.40 A 4.00 4.00 0 0 1 21.60 6.40 L 21.60 15.60 A 4.00 4.00 0 0 1 17.60 19.60 L 8.40 19.60 A 4.00 4.00 0 0 1 4.40 15.60 L 4.40 6.40 A 4.00 4.00 0 0 1 8.40 2.40 Z',
          fill: 'url(#gicon-dice-6-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-dice-6-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-dice-6-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.40 2.40 L 17.60 2.40 A 4.00 4.00 0 0 1 21.60 6.40 L 21.60 15.60 A 4.00 4.00 0 0 1 17.60 19.60 L 8.40 19.60 A 4.00 4.00 0 0 1 4.40 15.60 L 4.40 6.40 A 4.00 4.00 0 0 1 8.40 2.40 Z',
              fill: 'url(#gicon-dice-6-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 4.40 L 15.60 4.40 A 4.00 4.00 0 0 1 19.60 8.40 L 19.60 17.60 A 4.00 4.00 0 0 1 15.60 21.60 L 6.40 21.60 A 4.00 4.00 0 0 1 2.40 17.60 L 2.40 8.40 A 4.00 4.00 0 0 1 6.40 4.40 Z',
      fill: 'url(#gicon-dice-6-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 4.40 L 15.60 4.40 A 4.00 4.00 0 0 1 19.60 8.40 L 19.60 17.60 A 4.00 4.00 0 0 1 15.60 21.60 L 6.40 21.60 A 4.00 4.00 0 0 1 2.40 17.60 L 2.40 8.40 A 4.00 4.00 0 0 1 6.40 4.40 Z M 6.40 5.15 A 3.25 3.25 0 0 0 3.15 8.40 L 3.15 17.60 A 3.25 3.25 0 0 0 6.40 20.85 L 15.60 20.85 A 3.25 3.25 0 0 0 18.85 17.60 L 18.85 8.40 A 3.25 3.25 0 0 0 15.60 5.15 Z',
      fill: 'url(#gicon-dice-6-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.15 8.20 A 1.25 1.25 0 1 1 8.65 8.20 A 1.25 1.25 0 1 1 6.15 8.20 Z M 6.15 13.00 A 1.25 1.25 0 1 1 8.65 13.00 A 1.25 1.25 0 1 1 6.15 13.00 Z M 6.15 17.80 A 1.25 1.25 0 1 1 8.65 17.80 A 1.25 1.25 0 1 1 6.15 17.80 Z M 13.35 8.20 A 1.25 1.25 0 1 1 15.85 8.20 A 1.25 1.25 0 1 1 13.35 8.20 Z M 13.35 13.00 A 1.25 1.25 0 1 1 15.85 13.00 A 1.25 1.25 0 1 1 13.35 13.00 Z M 13.35 17.80 A 1.25 1.25 0 1 1 15.85 17.80 A 1.25 1.25 0 1 1 13.35 17.80 Z',
      fill: 'url(#gicon-dice-6-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
