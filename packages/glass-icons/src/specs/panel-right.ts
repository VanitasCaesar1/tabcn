import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'panel-right',
  name: 'Panel right',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-panel-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-panel-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 5.20 L 12.60 5.20 A 2.00 2.00 0 0 1 14.60 7.20 L 14.60 16.80 A 2.00 2.00 0 0 1 12.60 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 7.20 A 2.00 2.00 0 0 1 6.00 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-panel-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 5.20 L 12.60 5.20 A 2.00 2.00 0 0 1 14.60 7.20 L 14.60 16.80 A 2.00 2.00 0 0 1 12.60 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 7.20 A 2.00 2.00 0 0 1 6.00 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-right-glass-b0',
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
      id: 'gicon-panel-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-panel-right-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-panel-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 3.40 L 18.20 3.40 A 3.60 3.60 0 0 1 21.80 7.00 L 21.80 17.00 A 3.60 3.60 0 0 1 18.20 20.60 L 5.80 20.60 A 3.60 3.60 0 0 1 2.20 17.00 L 2.20 7.00 A 3.60 3.60 0 0 1 5.80 3.40 Z',
          fill: 'url(#gicon-panel-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-panel-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-panel-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.80 3.40 L 18.20 3.40 A 3.60 3.60 0 0 1 21.80 7.00 L 21.80 17.00 A 3.60 3.60 0 0 1 18.20 20.60 L 5.80 20.60 A 3.60 3.60 0 0 1 2.20 17.00 L 2.20 7.00 A 3.60 3.60 0 0 1 5.80 3.40 Z',
              fill: 'url(#gicon-panel-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 5.20 L 12.60 5.20 A 2.00 2.00 0 0 1 14.60 7.20 L 14.60 16.80 A 2.00 2.00 0 0 1 12.60 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 7.20 A 2.00 2.00 0 0 1 6.00 5.20 Z',
      fill: 'url(#gicon-panel-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 5.20 L 12.60 5.20 A 2.00 2.00 0 0 1 14.60 7.20 L 14.60 16.80 A 2.00 2.00 0 0 1 12.60 18.80 L 6.00 18.80 A 2.00 2.00 0 0 1 4.00 16.80 L 4.00 7.20 A 2.00 2.00 0 0 1 6.00 5.20 Z M 6.00 5.95 A 1.25 1.25 0 0 0 4.75 7.20 L 4.75 16.80 A 1.25 1.25 0 0 0 6.00 18.05 L 12.60 18.05 A 1.25 1.25 0 0 0 13.85 16.80 L 13.85 7.20 A 1.25 1.25 0 0 0 12.60 5.95 Z',
      fill: 'url(#gicon-panel-right-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.40 6.40 L 19.00 6.40 A 1.00 1.00 0 0 1 20.00 7.40 L 20.00 7.40 A 1.00 1.00 0 0 1 19.00 8.40 L 17.40 8.40 A 1.00 1.00 0 0 1 16.40 7.40 L 16.40 7.40 A 1.00 1.00 0 0 1 17.40 6.40 Z M 17.40 10.20 L 19.00 10.20 A 1.00 1.00 0 0 1 20.00 11.20 L 20.00 11.20 A 1.00 1.00 0 0 1 19.00 12.20 L 17.40 12.20 A 1.00 1.00 0 0 1 16.40 11.20 L 16.40 11.20 A 1.00 1.00 0 0 1 17.40 10.20 Z M 18.40 14.00 L 19.00 14.00 A 1.00 1.00 0 0 1 20.00 15.00 L 20.00 15.00 A 1.00 1.00 0 0 1 19.00 16.00 L 18.40 16.00 A 1.00 1.00 0 0 1 17.40 15.00 L 17.40 15.00 A 1.00 1.00 0 0 1 18.40 14.00 Z',
      fill: 'url(#gicon-panel-right-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
