import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mail-open',
  name: 'Mail open',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mail-open-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mail-open-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.00 5.80 L 17.00 5.80 A 2.40 2.40 0 0 1 19.40 8.20 L 19.40 14.80 A 2.40 2.40 0 0 1 17.00 17.20 L 7.00 17.20 A 2.40 2.40 0 0 1 4.60 14.80 L 4.60 8.20 A 2.40 2.40 0 0 1 7.00 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mail-open-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.00 5.80 L 17.00 5.80 A 2.40 2.40 0 0 1 19.40 8.20 L 19.40 14.80 A 2.40 2.40 0 0 1 17.00 17.20 L 7.00 17.20 A 2.40 2.40 0 0 1 4.60 14.80 L 4.60 8.20 A 2.40 2.40 0 0 1 7.00 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-open-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-open-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-open-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 12.87,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-open-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 13.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mail-open-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.20 11.00 Q 2.20 8.80 4.06 7.62 L 10.14 3.78 Q 12.00 2.60 13.86 3.78 L 19.94 7.62 Q 21.80 8.80 21.80 11.00 L 21.80 17.40 Q 21.80 20.60 18.60 20.60 L 5.40 20.60 Q 2.20 20.60 2.20 17.40 Z',
          fill: 'url(#gicon-mail-open-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mail-open-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mail-open-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.20 11.00 Q 2.20 8.80 4.06 7.62 L 10.14 3.78 Q 12.00 2.60 13.86 3.78 L 19.94 7.62 Q 21.80 8.80 21.80 11.00 L 21.80 17.40 Q 21.80 20.60 18.60 20.60 L 5.40 20.60 Q 2.20 20.60 2.20 17.40 Z',
              fill: 'url(#gicon-mail-open-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.00 5.80 L 17.00 5.80 A 2.40 2.40 0 0 1 19.40 8.20 L 19.40 14.80 A 2.40 2.40 0 0 1 17.00 17.20 L 7.00 17.20 A 2.40 2.40 0 0 1 4.60 14.80 L 4.60 8.20 A 2.40 2.40 0 0 1 7.00 5.80 Z',
      fill: 'url(#gicon-mail-open-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 5.80 L 17.00 5.80 A 2.40 2.40 0 0 1 19.40 8.20 L 19.40 14.80 A 2.40 2.40 0 0 1 17.00 17.20 L 7.00 17.20 A 2.40 2.40 0 0 1 4.60 14.80 L 4.60 8.20 A 2.40 2.40 0 0 1 7.00 5.80 Z M 7.00 6.55 A 1.65 1.65 0 0 0 5.35 8.20 L 5.35 14.80 A 1.65 1.65 0 0 0 7.00 16.45 L 17.00 16.45 A 1.65 1.65 0 0 0 18.65 14.80 L 18.65 8.20 A 1.65 1.65 0 0 0 17.00 6.55 Z',
      fill: 'url(#gicon-mail-open-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.10 9.20 L 15.90 9.20 A 0.70 0.70 0 0 1 16.60 9.90 L 16.60 9.90 A 0.70 0.70 0 0 1 15.90 10.60 L 8.10 10.60 A 0.70 0.70 0 0 1 7.40 9.90 L 7.40 9.90 A 0.70 0.70 0 0 1 8.10 9.20 Z M 8.10 12.10 L 12.90 12.10 A 0.70 0.70 0 0 1 13.60 12.80 L 13.60 12.80 A 0.70 0.70 0 0 1 12.90 13.50 L 8.10 13.50 A 0.70 0.70 0 0 1 7.40 12.80 L 7.40 12.80 A 0.70 0.70 0 0 1 8.10 12.10 Z',
      fill: 'url(#gicon-mail-open-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
