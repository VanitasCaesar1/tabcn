import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'panel-bottom-close',
  name: 'Panel bottom close',
  category: 'Layout',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-panel-bottom-close-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-panel-bottom-close-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 2.60 L 17.80 2.60 A 3.60 3.60 0 0 1 21.40 6.20 L 21.40 17.80 A 3.60 3.60 0 0 1 17.80 21.40 L 6.20 21.40 A 3.60 3.60 0 0 1 2.60 17.80 L 2.60 6.20 A 3.60 3.60 0 0 1 6.20 2.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-panel-bottom-close-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 2.60 L 17.80 2.60 A 3.60 3.60 0 0 1 21.40 6.20 L 21.40 17.80 A 3.60 3.60 0 0 1 17.80 21.40 L 6.20 21.40 A 3.60 3.60 0 0 1 2.60 17.80 L 2.60 6.20 A 3.60 3.60 0 0 1 6.20 2.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-close-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-close-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-close-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-close-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.05,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-panel-bottom-close-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.80 3.20 L 18.40 3.20 A 3.60 3.60 0 0 1 22.00 6.80 L 22.00 18.40 A 3.60 3.60 0 0 1 18.40 22.00 L 6.80 22.00 A 3.60 3.60 0 0 1 3.20 18.40 L 3.20 6.80 A 3.60 3.60 0 0 1 6.80 3.20 Z',
          fill: 'url(#gicon-panel-bottom-close-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-panel-bottom-close-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-panel-bottom-close-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.80 3.20 L 18.40 3.20 A 3.60 3.60 0 0 1 22.00 6.80 L 22.00 18.40 A 3.60 3.60 0 0 1 18.40 22.00 L 6.80 22.00 A 3.60 3.60 0 0 1 3.20 18.40 L 3.20 6.80 A 3.60 3.60 0 0 1 6.80 3.20 Z',
              fill: 'url(#gicon-panel-bottom-close-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 2.60 L 17.80 2.60 A 3.60 3.60 0 0 1 21.40 6.20 L 21.40 17.80 A 3.60 3.60 0 0 1 17.80 21.40 L 6.20 21.40 A 3.60 3.60 0 0 1 2.60 17.80 L 2.60 6.20 A 3.60 3.60 0 0 1 6.20 2.60 Z',
      fill: 'url(#gicon-panel-bottom-close-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 2.60 L 17.80 2.60 A 3.60 3.60 0 0 1 21.40 6.20 L 21.40 17.80 A 3.60 3.60 0 0 1 17.80 21.40 L 6.20 21.40 A 3.60 3.60 0 0 1 2.60 17.80 L 2.60 6.20 A 3.60 3.60 0 0 1 6.20 2.60 Z M 6.20 3.35 A 2.85 2.85 0 0 0 3.35 6.20 L 3.35 17.80 A 2.85 2.85 0 0 0 6.20 20.65 L 17.80 20.65 A 2.85 2.85 0 0 0 20.65 17.80 L 20.65 6.20 A 2.85 2.85 0 0 0 17.80 3.35 Z',
      fill: 'url(#gicon-panel-bottom-close-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 15.00 L 18.00 15.00 A 1.40 1.40 0 0 1 19.40 16.40 L 19.40 17.80 A 1.40 1.40 0 0 1 18.00 19.20 L 6.00 19.20 A 1.40 1.40 0 0 1 4.60 17.80 L 4.60 16.40 A 1.40 1.40 0 0 1 6.00 15.00 Z M 9.27 7.33 L 12.00 10.06 L 14.73 7.33 A 0.95 0.95 0 0 1 16.07 8.67 L 12.00 12.74 L 7.93 8.67 A 0.95 0.95 0 0 1 9.27 7.33 Z',
      fill: 'url(#gicon-panel-bottom-close-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
