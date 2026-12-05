import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'redo',
  name: 'Redo',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-redo-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-redo-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.88 13.20 A 9.15 9.15 0 0 1 18.58 7.64 L 20.09 6.19 L 19.53 12.94 L 14.84 11.26 L 16.35 9.80 A 6.05 6.05 0 0 0 5.97 13.47 A 1.55 1.55 0 0 1 2.88 13.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-redo-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.88 13.20 A 9.15 9.15 0 0 1 18.58 7.64 L 20.09 6.19 L 19.53 12.94 L 14.84 11.26 L 16.35 9.80 A 6.05 6.05 0 0 0 5.97 13.47 A 1.55 1.55 0 0 1 2.88 13.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-redo-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-redo-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.75,
      x2: 0,
      y2: 13.66,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-redo-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.75,
      x2: 0,
      y2: 9.51,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-redo-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.88 13.20 A 9.15 9.15 0 0 1 18.58 7.64 L 20.09 6.19 L 19.53 12.94 L 14.84 11.26 L 16.35 9.80 A 6.05 6.05 0 0 0 5.97 13.47 A 1.55 1.55 0 0 1 2.88 13.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-redo-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.78 14.41 A 9.05 9.05 0 0 1 18.31 8.91 L 19.75 7.52 L 19.33 14.14 L 14.79 12.32 L 16.22 10.93 A 6.15 6.15 0 0 0 5.67 14.66 A 1.45 1.45 0 0 1 2.78 14.41 Z',
          fill: 'url(#gicon-redo-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-redo-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-redo-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.78 14.41 A 9.05 9.05 0 0 1 18.31 8.91 L 19.75 7.52 L 19.33 14.14 L 14.79 12.32 L 16.22 10.93 A 6.15 6.15 0 0 0 5.67 14.66 A 1.45 1.45 0 0 1 2.78 14.41 Z',
              fill: 'url(#gicon-redo-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.88 13.20 A 9.15 9.15 0 0 1 18.58 7.64 L 20.09 6.19 L 19.53 12.94 L 14.84 11.26 L 16.35 9.80 A 6.05 6.05 0 0 0 5.97 13.47 A 1.55 1.55 0 0 1 2.88 13.20 Z',
      fill: 'url(#gicon-redo-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-redo-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 2.88 13.20 A 9.15 9.15 0 0 1 18.58 7.64 L 20.09 6.19 L 19.53 12.94 L 14.84 11.26 L 16.35 9.80 A 6.05 6.05 0 0 0 5.97 13.47 A 1.55 1.55 0 0 1 2.88 13.20 Z',
          fill: 'none',
          stroke: 'url(#gicon-redo-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
