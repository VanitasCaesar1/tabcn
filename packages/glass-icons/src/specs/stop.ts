import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'stop',
  name: 'Stop',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-stop-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-stop-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.90 7.60 L 14.10 7.60 A 2.30 2.30 0 0 1 16.40 9.90 L 16.40 14.10 A 2.30 2.30 0 0 1 14.10 16.40 L 9.90 16.40 A 2.30 2.30 0 0 1 7.60 14.10 L 7.60 9.90 A 2.30 2.30 0 0 1 9.90 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-stop-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.90 7.60 L 14.10 7.60 A 2.30 2.30 0 0 1 16.40 9.90 L 16.40 14.10 A 2.30 2.30 0 0 1 14.10 16.40 L 9.90 16.40 A 2.30 2.30 0 0 1 7.60 14.10 L 7.60 9.90 A 2.30 2.30 0 0 1 9.90 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-stop-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-stop-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-stop-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 13.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-stop-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.40 12.00 A 9.60 9.60 0 1 1 21.60 12.00 A 9.60 9.60 0 1 1 2.40 12.00 Z',
          fill: 'url(#gicon-stop-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-stop-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-stop-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.40 12.00 A 9.60 9.60 0 1 1 21.60 12.00 A 9.60 9.60 0 1 1 2.40 12.00 Z',
              fill: 'url(#gicon-stop-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.90 7.60 L 14.10 7.60 A 2.30 2.30 0 0 1 16.40 9.90 L 16.40 14.10 A 2.30 2.30 0 0 1 14.10 16.40 L 9.90 16.40 A 2.30 2.30 0 0 1 7.60 14.10 L 7.60 9.90 A 2.30 2.30 0 0 1 9.90 7.60 Z',
      fill: 'url(#gicon-stop-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.90 7.60 L 14.10 7.60 A 2.30 2.30 0 0 1 16.40 9.90 L 16.40 14.10 A 2.30 2.30 0 0 1 14.10 16.40 L 9.90 16.40 A 2.30 2.30 0 0 1 7.60 14.10 L 7.60 9.90 A 2.30 2.30 0 0 1 9.90 7.60 Z M 9.90 8.35 A 1.55 1.55 0 0 0 8.35 9.90 L 8.35 14.10 A 1.55 1.55 0 0 0 9.90 15.65 L 14.10 15.65 A 1.55 1.55 0 0 0 15.65 14.10 L 15.65 9.90 A 1.55 1.55 0 0 0 14.10 8.35 Z',
      fill: 'url(#gicon-stop-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
