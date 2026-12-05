import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'undo',
  name: 'Undo',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-undo-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-undo-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 21.12 13.20 A 9.15 9.15 0 0 0 5.42 7.64 L 3.91 6.19 L 4.47 12.94 L 9.16 11.26 L 7.65 9.80 A 6.05 6.05 0 0 1 18.03 13.47 A 1.55 1.55 0 0 0 21.12 13.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-undo-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 21.12 13.20 A 9.15 9.15 0 0 0 5.42 7.64 L 3.91 6.19 L 4.47 12.94 L 9.16 11.26 L 7.65 9.80 A 6.05 6.05 0 0 1 18.03 13.47 A 1.55 1.55 0 0 0 21.12 13.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-undo-glass-b0',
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
      id: 'gicon-undo-glass-g0',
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
      id: 'gicon-undo-glass-r0',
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
      id: 'gicon-undo-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 21.12 13.20 A 9.15 9.15 0 0 0 5.42 7.64 L 3.91 6.19 L 4.47 12.94 L 9.16 11.26 L 7.65 9.80 A 6.05 6.05 0 0 1 18.03 13.47 A 1.55 1.55 0 0 0 21.12 13.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-undo-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 21.22 14.41 A 9.05 9.05 0 0 0 5.69 8.91 L 4.25 7.52 L 4.67 14.14 L 9.21 12.32 L 7.78 10.93 A 6.15 6.15 0 0 1 18.33 14.66 A 1.45 1.45 0 0 0 21.22 14.41 Z',
          fill: 'url(#gicon-undo-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-undo-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-undo-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 21.22 14.41 A 9.05 9.05 0 0 0 5.69 8.91 L 4.25 7.52 L 4.67 14.14 L 9.21 12.32 L 7.78 10.93 A 6.15 6.15 0 0 1 18.33 14.66 A 1.45 1.45 0 0 0 21.22 14.41 Z',
              fill: 'url(#gicon-undo-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 21.12 13.20 A 9.15 9.15 0 0 0 5.42 7.64 L 3.91 6.19 L 4.47 12.94 L 9.16 11.26 L 7.65 9.80 A 6.05 6.05 0 0 1 18.03 13.47 A 1.55 1.55 0 0 0 21.12 13.20 Z',
      fill: 'url(#gicon-undo-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-undo-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 21.12 13.20 A 9.15 9.15 0 0 0 5.42 7.64 L 3.91 6.19 L 4.47 12.94 L 9.16 11.26 L 7.65 9.80 A 6.05 6.05 0 0 1 18.03 13.47 A 1.55 1.55 0 0 0 21.12 13.20 Z',
          fill: 'none',
          stroke: 'url(#gicon-undo-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
