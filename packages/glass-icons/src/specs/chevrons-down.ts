import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevrons-down',
  name: 'Chevrons down',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevrons-down-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-down-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.61 10.35 L 12.00 15.57 L 17.39 10.35 A 1.60 1.60 0 0 1 19.61 12.65 L 12.00 20.03 L 4.39 12.65 A 1.60 1.60 0 0 1 6.61 10.35 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-down-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.61 10.35 L 12.00 15.57 L 17.39 10.35 A 1.60 1.60 0 0 1 19.61 12.65 L 12.00 20.03 L 4.39 12.65 A 1.60 1.60 0 0 1 6.61 10.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-down-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 14.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-down-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.9,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-down-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.9,
      x2: 0,
      y2: 15.79,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-down-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.61 10.35 L 12.00 15.57 L 17.39 10.35 A 1.60 1.60 0 0 1 19.61 12.65 L 12.00 20.03 L 4.39 12.65 A 1.60 1.60 0 0 1 6.61 10.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.58 5.09 L 12.00 10.34 L 17.42 5.09 A 1.55 1.55 0 0 1 19.58 7.31 L 12.00 14.66 L 4.42 7.31 A 1.55 1.55 0 0 1 6.58 5.09 Z',
          fill: 'url(#gicon-chevrons-down-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-down-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevrons-down-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.58 5.09 L 12.00 10.34 L 17.42 5.09 A 1.55 1.55 0 0 1 19.58 7.31 L 12.00 14.66 L 4.42 7.31 A 1.55 1.55 0 0 1 6.58 5.09 Z',
              fill: 'url(#gicon-chevrons-down-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.61 10.35 L 12.00 15.57 L 17.39 10.35 A 1.60 1.60 0 0 1 19.61 12.65 L 12.00 20.03 L 4.39 12.65 A 1.60 1.60 0 0 1 6.61 10.35 Z',
      fill: 'url(#gicon-chevrons-down-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-down-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 6.61 10.35 L 12.00 15.57 L 17.39 10.35 A 1.60 1.60 0 0 1 19.61 12.65 L 12.00 20.03 L 4.39 12.65 A 1.60 1.60 0 0 1 6.61 10.35 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevrons-down-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
