import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevrons-up',
  name: 'Chevrons up',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevrons-up-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-up-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.39 11.35 L 12.00 3.97 L 19.61 11.35 A 1.60 1.60 0 0 1 17.39 13.65 L 12.00 8.43 L 6.61 13.65 A 1.60 1.60 0 0 1 4.39 11.35 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-up-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.39 11.35 L 12.00 3.97 L 19.61 11.35 A 1.60 1.60 0 0 1 17.39 13.65 L 12.00 8.43 L 6.61 13.65 A 1.60 1.60 0 0 1 4.39 11.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-up-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.9,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-up-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 14.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-up-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 10.49,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-up-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.39 11.35 L 12.00 3.97 L 19.61 11.35 A 1.60 1.60 0 0 1 17.39 13.65 L 12.00 8.43 L 6.61 13.65 A 1.60 1.60 0 0 1 4.39 11.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-up-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.42 16.69 L 12.00 9.34 L 19.58 16.69 A 1.55 1.55 0 0 1 17.42 18.91 L 12.00 13.66 L 6.58 18.91 A 1.55 1.55 0 0 1 4.42 16.69 Z',
          fill: 'url(#gicon-chevrons-up-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-up-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevrons-up-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.42 16.69 L 12.00 9.34 L 19.58 16.69 A 1.55 1.55 0 0 1 17.42 18.91 L 12.00 13.66 L 6.58 18.91 A 1.55 1.55 0 0 1 4.42 16.69 Z',
              fill: 'url(#gicon-chevrons-up-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.39 11.35 L 12.00 3.97 L 19.61 11.35 A 1.60 1.60 0 0 1 17.39 13.65 L 12.00 8.43 L 6.61 13.65 A 1.60 1.60 0 0 1 4.39 11.35 Z',
      fill: 'url(#gicon-chevrons-up-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-up-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 4.39 11.35 L 12.00 3.97 L 19.61 11.35 A 1.60 1.60 0 0 1 17.39 13.65 L 12.00 8.43 L 6.61 13.65 A 1.60 1.60 0 0 1 4.39 11.35 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevrons-up-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
