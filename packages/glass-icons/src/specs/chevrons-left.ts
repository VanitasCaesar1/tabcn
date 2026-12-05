import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevrons-left',
  name: 'Chevrons left',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevrons-left-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-left-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.65 6.61 L 8.43 12.00 L 13.65 17.39 A 1.60 1.60 0 0 1 11.35 19.61 L 3.97 12.00 L 11.35 4.39 A 1.60 1.60 0 0 1 13.65 6.61 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-left-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.65 6.61 L 8.43 12.00 L 13.65 17.39 A 1.60 1.60 0 0 1 11.35 19.61 L 3.97 12.00 L 11.35 4.39 A 1.60 1.60 0 0 1 13.65 6.61 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-left-glass-b0',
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
      id: 'gicon-chevrons-left-glass-g0',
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
      id: 'gicon-chevrons-left-glass-r0',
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
      id: 'gicon-chevrons-left-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.65 6.61 L 8.43 12.00 L 13.65 17.39 A 1.60 1.60 0 0 1 11.35 19.61 L 3.97 12.00 L 11.35 4.39 A 1.60 1.60 0 0 1 13.65 6.61 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-left-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.91 6.58 L 13.66 12.00 L 18.91 17.42 A 1.55 1.55 0 0 1 16.69 19.58 L 9.34 12.00 L 16.69 4.42 A 1.55 1.55 0 0 1 18.91 6.58 Z',
          fill: 'url(#gicon-chevrons-left-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-left-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevrons-left-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 18.91 6.58 L 13.66 12.00 L 18.91 17.42 A 1.55 1.55 0 0 1 16.69 19.58 L 9.34 12.00 L 16.69 4.42 A 1.55 1.55 0 0 1 18.91 6.58 Z',
              fill: 'url(#gicon-chevrons-left-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.65 6.61 L 8.43 12.00 L 13.65 17.39 A 1.60 1.60 0 0 1 11.35 19.61 L 3.97 12.00 L 11.35 4.39 A 1.60 1.60 0 0 1 13.65 6.61 Z',
      fill: 'url(#gicon-chevrons-left-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-left-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 13.65 6.61 L 8.43 12.00 L 13.65 17.39 A 1.60 1.60 0 0 1 11.35 19.61 L 3.97 12.00 L 11.35 4.39 A 1.60 1.60 0 0 1 13.65 6.61 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevrons-left-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
