import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ban',
  name: 'Ban',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ban-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ban-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ban-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ban-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.25,
      x2: 0,
      y2: 21.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ban-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ban-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 13.87,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ban-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.65,
      x2: 0,
      y2: 19.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ban-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.25 12.00 A 9.75 9.75 0 1 1 21.75 12.00 A 9.75 9.75 0 1 1 2.25 12.00 Z M 5.30 12.00 A 6.70 6.70 0 1 0 18.70 12.00 A 6.70 6.70 0 1 0 5.30 12.00 Z',
          fill: 'url(#gicon-ban-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ban-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ban-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.25 12.00 A 9.75 9.75 0 1 1 21.75 12.00 A 9.75 9.75 0 1 1 2.25 12.00 Z M 5.30 12.00 A 6.70 6.70 0 1 0 18.70 12.00 A 6.70 6.70 0 1 0 5.30 12.00 Z',
              fill: 'url(#gicon-ban-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z',
      fill: 'url(#gicon-ban-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z M 4.95 12.00 A 7.05 7.05 0 1 0 19.05 12.00 A 7.05 7.05 0 1 0 4.95 12.00 Z',
      fill: 'url(#gicon-ban-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.99 6.61 L 17.39 19.01 A 1.15 1.15 0 0 0 19.01 17.39 L 6.61 4.99 A 1.15 1.15 0 0 0 4.99 6.61 Z',
      fill: 'url(#gicon-ban-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
