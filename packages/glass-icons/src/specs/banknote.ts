import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'banknote',
  name: 'Banknote',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-banknote-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-banknote-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 7.80 L 15.80 7.80 A 3.00 3.00 0 0 1 18.80 10.80 L 18.80 16.60 A 3.00 3.00 0 0 1 15.80 19.60 L 5.20 19.60 A 3.00 3.00 0 0 1 2.20 16.60 L 2.20 10.80 A 3.00 3.00 0 0 1 5.20 7.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-banknote-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 7.80 L 15.80 7.80 A 3.00 3.00 0 0 1 18.80 10.80 L 18.80 16.60 A 3.00 3.00 0 0 1 15.80 19.60 L 5.20 19.60 A 3.00 3.00 0 0 1 2.20 16.60 L 2.20 10.80 A 3.00 3.00 0 0 1 5.20 7.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-banknote-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-banknote-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-banknote-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 15.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-banknote-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.15,
      x2: 0,
      y2: 16.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-banknote-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.20 4.20 L 18.80 4.20 A 3.00 3.00 0 0 1 21.80 7.20 L 21.80 13.00 A 3.00 3.00 0 0 1 18.80 16.00 L 8.20 16.00 A 3.00 3.00 0 0 1 5.20 13.00 L 5.20 7.20 A 3.00 3.00 0 0 1 8.20 4.20 Z',
          fill: 'url(#gicon-banknote-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-banknote-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-banknote-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.20 4.20 L 18.80 4.20 A 3.00 3.00 0 0 1 21.80 7.20 L 21.80 13.00 A 3.00 3.00 0 0 1 18.80 16.00 L 8.20 16.00 A 3.00 3.00 0 0 1 5.20 13.00 L 5.20 7.20 A 3.00 3.00 0 0 1 8.20 4.20 Z',
              fill: 'url(#gicon-banknote-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 7.80 L 15.80 7.80 A 3.00 3.00 0 0 1 18.80 10.80 L 18.80 16.60 A 3.00 3.00 0 0 1 15.80 19.60 L 5.20 19.60 A 3.00 3.00 0 0 1 2.20 16.60 L 2.20 10.80 A 3.00 3.00 0 0 1 5.20 7.80 Z',
      fill: 'url(#gicon-banknote-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 7.80 L 15.80 7.80 A 3.00 3.00 0 0 1 18.80 10.80 L 18.80 16.60 A 3.00 3.00 0 0 1 15.80 19.60 L 5.20 19.60 A 3.00 3.00 0 0 1 2.20 16.60 L 2.20 10.80 A 3.00 3.00 0 0 1 5.20 7.80 Z M 5.20 8.55 A 2.25 2.25 0 0 0 2.95 10.80 L 2.95 16.60 A 2.25 2.25 0 0 0 5.20 18.85 L 15.80 18.85 A 2.25 2.25 0 0 0 18.05 16.60 L 18.05 10.80 A 2.25 2.25 0 0 0 15.80 8.55 Z',
      fill: 'url(#gicon-banknote-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.95 13.70 A 2.55 2.55 0 1 1 13.05 13.70 A 2.55 2.55 0 1 1 7.95 13.70 Z M 4.40 13.70 A 0.90 0.90 0 1 1 6.20 13.70 A 0.90 0.90 0 1 1 4.40 13.70 Z M 14.80 13.70 A 0.90 0.90 0 1 1 16.60 13.70 A 0.90 0.90 0 1 1 14.80 13.70 Z',
      fill: 'url(#gicon-banknote-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
