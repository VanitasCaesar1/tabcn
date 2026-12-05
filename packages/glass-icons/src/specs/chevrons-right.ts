import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevrons-right',
  name: 'Chevrons right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevrons-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.65 4.39 L 20.03 12.00 L 12.65 19.61 A 1.60 1.60 0 0 1 10.35 17.39 L 15.57 12.00 L 10.35 6.61 A 1.60 1.60 0 0 1 12.65 4.39 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.65 4.39 L 20.03 12.00 L 12.65 19.61 A 1.60 1.60 0 0 1 10.35 17.39 L 15.57 12.00 L 10.35 6.61 A 1.60 1.60 0 0 1 12.65 4.39 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-right-glass-g0',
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
      id: 'gicon-chevrons-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 13.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-right-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.65 4.39 L 20.03 12.00 L 12.65 19.61 A 1.60 1.60 0 0 1 10.35 17.39 L 15.57 12.00 L 10.35 6.61 A 1.60 1.60 0 0 1 12.65 4.39 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.31 4.42 L 14.66 12.00 L 7.31 19.58 A 1.55 1.55 0 0 1 5.09 17.42 L 10.34 12.00 L 5.09 6.58 A 1.55 1.55 0 0 1 7.31 4.42 Z',
          fill: 'url(#gicon-chevrons-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevrons-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.31 4.42 L 14.66 12.00 L 7.31 19.58 A 1.55 1.55 0 0 1 5.09 17.42 L 10.34 12.00 L 5.09 6.58 A 1.55 1.55 0 0 1 7.31 4.42 Z',
              fill: 'url(#gicon-chevrons-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.65 4.39 L 20.03 12.00 L 12.65 19.61 A 1.60 1.60 0 0 1 10.35 17.39 L 15.57 12.00 L 10.35 6.61 A 1.60 1.60 0 0 1 12.65 4.39 Z',
      fill: 'url(#gicon-chevrons-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-right-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 12.65 4.39 L 20.03 12.00 L 12.65 19.61 A 1.60 1.60 0 0 1 10.35 17.39 L 15.57 12.00 L 10.35 6.61 A 1.60 1.60 0 0 1 12.65 4.39 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevrons-right-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
