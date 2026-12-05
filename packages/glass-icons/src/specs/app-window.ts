import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'app-window',
  name: 'App window',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-app-window-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-app-window-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 8.80 L 18.00 8.80 A 2.00 2.00 0 0 1 20.00 10.80 L 20.00 16.80 A 2.00 2.00 0 0 1 18.00 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 10.80 A 2.00 2.00 0 0 1 6.00 8.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-app-window-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 8.80 L 18.00 8.80 A 2.00 2.00 0 0 1 20.00 10.80 L 20.00 16.80 A 2.00 2.00 0 0 1 18.00 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 10.80 A 2.00 2.00 0 0 1 6.00 8.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-app-window-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-app-window-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-app-window-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 15,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-app-window-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.1,
      x2: 0,
      y2: 7.1,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-app-window-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 3.40 L 18.20 3.40 A 3.60 3.60 0 0 1 21.80 7.00 L 21.80 17.00 A 3.60 3.60 0 0 1 18.20 20.60 L 5.80 20.60 A 3.60 3.60 0 0 1 2.20 17.00 L 2.20 7.00 A 3.60 3.60 0 0 1 5.80 3.40 Z',
          fill: 'url(#gicon-app-window-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-app-window-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-app-window-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.80 3.40 L 18.20 3.40 A 3.60 3.60 0 0 1 21.80 7.00 L 21.80 17.00 A 3.60 3.60 0 0 1 18.20 20.60 L 5.80 20.60 A 3.60 3.60 0 0 1 2.20 17.00 L 2.20 7.00 A 3.60 3.60 0 0 1 5.80 3.40 Z',
              fill: 'url(#gicon-app-window-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 8.80 L 18.00 8.80 A 2.00 2.00 0 0 1 20.00 10.80 L 20.00 16.80 A 2.00 2.00 0 0 1 18.00 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 10.80 A 2.00 2.00 0 0 1 6.00 8.80 Z',
      fill: 'url(#gicon-app-window-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 8.80 L 18.00 8.80 A 2.00 2.00 0 0 1 20.00 10.80 L 20.00 16.80 A 2.00 2.00 0 0 1 18.00 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 10.80 A 2.00 2.00 0 0 1 6.00 8.80 Z M 6.00 9.55 A 1.25 1.25 0 0 0 4.75 10.80 L 4.75 16.80 A 1.25 1.25 0 0 0 6.00 18.05 L 18.00 18.05 A 1.25 1.25 0 0 0 19.25 16.80 L 19.25 10.80 A 1.25 1.25 0 0 0 18.00 9.55 Z',
      fill: 'url(#gicon-app-window-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.20 6.10 A 1.00 1.00 0 1 1 6.20 6.10 A 1.00 1.00 0 1 1 4.20 6.10 Z M 7.00 6.10 A 1.00 1.00 0 1 1 9.00 6.10 A 1.00 1.00 0 1 1 7.00 6.10 Z M 9.80 6.10 A 1.00 1.00 0 1 1 11.80 6.10 A 1.00 1.00 0 1 1 9.80 6.10 Z',
      fill: 'url(#gicon-app-window-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
