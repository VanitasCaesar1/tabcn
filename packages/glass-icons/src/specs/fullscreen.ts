import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'fullscreen',
  name: 'Fullscreen',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-fullscreen-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-fullscreen-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.40 7.20 L 14.60 7.20 A 2.20 2.20 0 0 1 16.80 9.40 L 16.80 14.60 A 2.20 2.20 0 0 1 14.60 16.80 L 9.40 16.80 A 2.20 2.20 0 0 1 7.20 14.60 L 7.20 9.40 A 2.20 2.20 0 0 1 9.40 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-fullscreen-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.40 7.20 L 14.60 7.20 A 2.20 2.20 0 0 1 16.80 9.40 L 16.80 14.60 A 2.20 2.20 0 0 1 14.60 16.80 L 9.40 16.80 A 2.20 2.20 0 0 1 7.20 14.60 L 7.20 9.40 A 2.20 2.20 0 0 1 9.40 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fullscreen-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fullscreen-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fullscreen-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fullscreen-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13.15,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-fullscreen-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
          fill: 'url(#gicon-fullscreen-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-fullscreen-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
          fill: 'url(#gicon-fullscreen-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-fullscreen-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-fullscreen-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
              fill: 'url(#gicon-fullscreen-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
              fill: 'url(#gicon-fullscreen-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.40 7.20 L 14.60 7.20 A 2.20 2.20 0 0 1 16.80 9.40 L 16.80 14.60 A 2.20 2.20 0 0 1 14.60 16.80 L 9.40 16.80 A 2.20 2.20 0 0 1 7.20 14.60 L 7.20 9.40 A 2.20 2.20 0 0 1 9.40 7.20 Z',
      fill: 'url(#gicon-fullscreen-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.40 7.20 L 14.60 7.20 A 2.20 2.20 0 0 1 16.80 9.40 L 16.80 14.60 A 2.20 2.20 0 0 1 14.60 16.80 L 9.40 16.80 A 2.20 2.20 0 0 1 7.20 14.60 L 7.20 9.40 A 2.20 2.20 0 0 1 9.40 7.20 Z M 9.40 7.95 A 1.45 1.45 0 0 0 7.95 9.40 L 7.95 14.60 A 1.45 1.45 0 0 0 9.40 16.05 L 14.60 16.05 A 1.45 1.45 0 0 0 16.05 14.60 L 16.05 9.40 A 1.45 1.45 0 0 0 14.60 7.95 Z',
      fill: 'url(#gicon-fullscreen-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
