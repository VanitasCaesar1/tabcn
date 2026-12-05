import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'alert-circle',
  name: 'Alert circle',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-alert-circle-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-alert-circle-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-alert-circle-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-circle-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.35,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-circle-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-circle-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 13.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-circle-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-alert-circle-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
          fill: 'url(#gicon-alert-circle-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-alert-circle-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-alert-circle-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
              fill: 'url(#gicon-alert-circle-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
      fill: 'url(#gicon-alert-circle-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z M 4.65 12.00 A 7.35 7.35 0 1 0 19.35 12.00 A 7.35 7.35 0 1 0 4.65 12.00 Z',
      fill: 'url(#gicon-alert-circle-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 7.60 L 12.00 7.60 A 0.90 0.90 0 0 1 12.90 8.50 L 12.90 12.10 A 0.90 0.90 0 0 1 12.00 13.00 L 12.00 13.00 A 0.90 0.90 0 0 1 11.10 12.10 L 11.10 8.50 A 0.90 0.90 0 0 1 12.00 7.60 Z M 10.95 15.60 A 1.05 1.05 0 1 1 13.05 15.60 A 1.05 1.05 0 1 1 10.95 15.60 Z',
      fill: 'url(#gicon-alert-circle-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
