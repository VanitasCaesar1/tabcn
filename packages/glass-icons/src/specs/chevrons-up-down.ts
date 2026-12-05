import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevrons-up-down',
  name: 'Chevrons up down',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevrons-up-down-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-up-down-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.10 8.50 L 12.00 1.61 L 18.90 8.50 A 1.55 1.55 0 0 1 16.70 10.70 L 12.00 5.99 L 7.30 10.70 A 1.55 1.55 0 0 1 5.10 8.50 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-up-down-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.10 8.50 L 12.00 1.61 L 18.90 8.50 A 1.55 1.55 0 0 1 16.70 10.70 L 12.00 5.99 L 7.30 10.70 A 1.55 1.55 0 0 1 5.10 8.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-up-down-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.1,
      x2: 0,
      y2: 11.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-up-down-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 26,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-up-down-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.25,
      x2: 0,
      y2: 11.15,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevrons-up-down-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.25,
      x2: 0,
      y2: 7.77,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chevrons-up-down-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.10 8.50 L 12.00 1.61 L 18.90 8.50 A 1.55 1.55 0 0 1 16.70 10.70 L 12.00 5.99 L 7.30 10.70 A 1.55 1.55 0 0 1 5.10 8.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-up-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.77 9.37 L 12.60 2.55 L 19.43 9.37 A 1.45 1.45 0 0 1 17.37 11.43 L 12.60 6.65 L 7.83 11.43 A 1.45 1.45 0 0 1 5.77 9.37 Z',
          fill: 'url(#gicon-chevrons-up-down-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-up-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.30 13.30 L 12.00 18.01 L 16.70 13.30 A 1.55 1.55 0 0 1 18.90 15.50 L 12.00 22.39 L 5.10 15.50 A 1.55 1.55 0 0 1 7.30 13.30 Z',
          fill: 'url(#gicon-chevrons-up-down-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-up-down-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevrons-up-down-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.77 9.37 L 12.60 2.55 L 19.43 9.37 A 1.45 1.45 0 0 1 17.37 11.43 L 12.60 6.65 L 7.83 11.43 A 1.45 1.45 0 0 1 5.77 9.37 Z',
              fill: 'url(#gicon-chevrons-up-down-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.30 13.30 L 12.00 18.01 L 16.70 13.30 A 1.55 1.55 0 0 1 18.90 15.50 L 12.00 22.39 L 5.10 15.50 A 1.55 1.55 0 0 1 7.30 13.30 Z',
              fill: 'url(#gicon-chevrons-up-down-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.10 8.50 L 12.00 1.61 L 18.90 8.50 A 1.55 1.55 0 0 1 16.70 10.70 L 12.00 5.99 L 7.30 10.70 A 1.55 1.55 0 0 1 5.10 8.50 Z',
      fill: 'url(#gicon-chevrons-up-down-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevrons-up-down-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 5.10 8.50 L 12.00 1.61 L 18.90 8.50 A 1.55 1.55 0 0 1 16.70 10.70 L 12.00 5.99 L 7.30 10.70 A 1.55 1.55 0 0 1 5.10 8.50 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevrons-up-down-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
