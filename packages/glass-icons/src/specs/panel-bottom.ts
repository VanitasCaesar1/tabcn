import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'panel-bottom',
  name: 'Panel bottom',
  category: 'Layout',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-panel-bottom-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-panel-bottom-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.35 14.30 L 18.65 14.30 A 3.35 3.35 0 0 1 22.00 17.65 L 22.00 17.65 A 3.35 3.35 0 0 1 18.65 21.00 L 5.35 21.00 A 3.35 3.35 0 0 1 2.00 17.65 L 2.00 17.65 A 3.35 3.35 0 0 1 5.35 14.30 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-panel-bottom-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.35 14.30 L 18.65 14.30 A 3.35 3.35 0 0 1 22.00 17.65 L 22.00 17.65 A 3.35 3.35 0 0 1 18.65 21.00 L 5.35 21.00 A 3.35 3.35 0 0 1 2.00 17.65 L 2.00 17.65 A 3.35 3.35 0 0 1 5.35 14.30 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 20.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.3,
      x2: 0,
      y2: 18.45,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-bottom-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.45,
      x2: 0,
      y2: 18.85,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-panel-bottom-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.10 2.20 L 16.90 2.20 A 3.60 3.60 0 0 1 20.50 5.80 L 20.50 16.90 A 3.60 3.60 0 0 1 16.90 20.50 L 7.10 20.50 A 3.60 3.60 0 0 1 3.50 16.90 L 3.50 5.80 A 3.60 3.60 0 0 1 7.10 2.20 Z',
          fill: 'url(#gicon-panel-bottom-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-panel-bottom-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-panel-bottom-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.10 2.20 L 16.90 2.20 A 3.60 3.60 0 0 1 20.50 5.80 L 20.50 16.90 A 3.60 3.60 0 0 1 16.90 20.50 L 7.10 20.50 A 3.60 3.60 0 0 1 3.50 16.90 L 3.50 5.80 A 3.60 3.60 0 0 1 7.10 2.20 Z',
              fill: 'url(#gicon-panel-bottom-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.35 14.30 L 18.65 14.30 A 3.35 3.35 0 0 1 22.00 17.65 L 22.00 17.65 A 3.35 3.35 0 0 1 18.65 21.00 L 5.35 21.00 A 3.35 3.35 0 0 1 2.00 17.65 L 2.00 17.65 A 3.35 3.35 0 0 1 5.35 14.30 Z',
      fill: 'url(#gicon-panel-bottom-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.35 14.30 L 18.65 14.30 A 3.35 3.35 0 0 1 22.00 17.65 L 22.00 17.65 A 3.35 3.35 0 0 1 18.65 21.00 L 5.35 21.00 A 3.35 3.35 0 0 1 2.00 17.65 L 2.00 17.65 A 3.35 3.35 0 0 1 5.35 14.30 Z M 5.35 15.05 A 2.60 2.60 0 0 0 2.75 17.65 L 2.75 17.65 A 2.60 2.60 0 0 0 5.35 20.25 L 18.65 20.25 A 2.60 2.60 0 0 0 21.25 17.65 L 21.25 17.65 A 2.60 2.60 0 0 0 18.65 15.05 Z',
      fill: 'url(#gicon-panel-bottom-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.30 17.65 A 1.20 1.20 0 1 1 7.70 17.65 A 1.20 1.20 0 1 1 5.30 17.65 Z M 10.80 17.65 A 1.20 1.20 0 1 1 13.20 17.65 A 1.20 1.20 0 1 1 10.80 17.65 Z M 16.30 17.65 A 1.20 1.20 0 1 1 18.70 17.65 A 1.20 1.20 0 1 1 16.30 17.65 Z',
      fill: 'url(#gicon-panel-bottom-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
