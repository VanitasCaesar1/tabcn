import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'toggle-right',
  name: 'Toggle right',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-toggle-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-toggle-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.50 5.50 L 15.50 5.50 A 6.50 6.50 0 0 1 22.00 12.00 L 22.00 12.00 A 6.50 6.50 0 0 1 15.50 18.50 L 8.50 18.50 A 6.50 6.50 0 0 1 2.00 12.00 L 2.00 12.00 A 6.50 6.50 0 0 1 8.50 5.50 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-toggle-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.50 5.50 L 15.50 5.50 A 6.50 6.50 0 0 1 22.00 12.00 L 22.00 12.00 A 6.50 6.50 0 0 1 15.50 18.50 L 8.50 18.50 A 6.50 6.50 0 0 1 2.00 12.00 L 2.00 12.00 A 6.50 6.50 0 0 1 8.50 5.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-toggle-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.25,
      x2: 0,
      y2: 19.25,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-toggle-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 18.5,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-toggle-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 13.56,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-toggle-right-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.5,
      x2: 0,
      y2: 15.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-toggle-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.15 6.25 L 16.15 6.25 A 6.50 6.50 0 0 1 22.65 12.75 L 22.65 12.75 A 6.50 6.50 0 0 1 16.15 19.25 L 9.15 19.25 A 6.50 6.50 0 0 1 2.65 12.75 L 2.65 12.75 A 6.50 6.50 0 0 1 9.15 6.25 Z',
          fill: 'url(#gicon-toggle-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-toggle-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-toggle-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.15 6.25 L 16.15 6.25 A 6.50 6.50 0 0 1 22.65 12.75 L 22.65 12.75 A 6.50 6.50 0 0 1 16.15 19.25 L 9.15 19.25 A 6.50 6.50 0 0 1 2.65 12.75 L 2.65 12.75 A 6.50 6.50 0 0 1 9.15 6.25 Z',
              fill: 'url(#gicon-toggle-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.50 5.50 L 15.50 5.50 A 6.50 6.50 0 0 1 22.00 12.00 L 22.00 12.00 A 6.50 6.50 0 0 1 15.50 18.50 L 8.50 18.50 A 6.50 6.50 0 0 1 2.00 12.00 L 2.00 12.00 A 6.50 6.50 0 0 1 8.50 5.50 Z',
      fill: 'url(#gicon-toggle-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.50 5.50 L 15.50 5.50 A 6.50 6.50 0 0 1 22.00 12.00 L 22.00 12.00 A 6.50 6.50 0 0 1 15.50 18.50 L 8.50 18.50 A 6.50 6.50 0 0 1 2.00 12.00 L 2.00 12.00 A 6.50 6.50 0 0 1 8.50 5.50 Z M 8.50 6.25 A 5.75 5.75 0 0 0 2.75 12.00 L 2.75 12.00 A 5.75 5.75 0 0 0 8.50 17.75 L 15.50 17.75 A 5.75 5.75 0 0 0 21.25 12.00 L 21.25 12.00 A 5.75 5.75 0 0 0 15.50 6.25 Z',
      fill: 'url(#gicon-toggle-right-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 12.00 A 3.50 3.50 0 1 1 19.00 12.00 A 3.50 3.50 0 1 1 12.00 12.00 Z',
      fill: 'url(#gicon-toggle-right-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
