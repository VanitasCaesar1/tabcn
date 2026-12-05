import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevron-down',
  name: 'Chevron down',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevron-down-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-down-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.37 8.03 L 12.00 13.67 L 17.63 8.03 A 1.65 1.65 0 0 1 19.97 10.37 L 12.00 18.33 L 4.03 10.37 A 1.65 1.65 0 0 1 6.37 8.03 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-down-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.37 8.03 L 12.00 13.67 L 17.63 8.03 A 1.65 1.65 0 0 1 19.97 10.37 L 12.00 18.33 L 4.03 10.37 A 1.65 1.65 0 0 1 6.37 8.03 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-down-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 17.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-down-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.55,
      x2: 0,
      y2: 17.65,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-down-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.55,
      x2: 0,
      y2: 13.81,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-down-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.37 8.03 L 12.00 13.67 L 17.63 8.03 A 1.65 1.65 0 0 1 19.97 10.37 L 12.00 18.33 L 4.03 10.37 A 1.65 1.65 0 0 1 6.37 8.03 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.63 6.57 L 12.00 11.95 L 17.37 6.57 A 1.45 1.45 0 0 1 19.43 8.63 L 12.00 16.05 L 4.57 8.63 A 1.45 1.45 0 0 1 6.63 6.57 Z',
          fill: 'url(#gicon-chevron-down-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-down-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevron-down-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.63 6.57 L 12.00 11.95 L 17.37 6.57 A 1.45 1.45 0 0 1 19.43 8.63 L 12.00 16.05 L 4.57 8.63 A 1.45 1.45 0 0 1 6.63 6.57 Z',
              fill: 'url(#gicon-chevron-down-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.37 8.03 L 12.00 13.67 L 17.63 8.03 A 1.65 1.65 0 0 1 19.97 10.37 L 12.00 18.33 L 4.03 10.37 A 1.65 1.65 0 0 1 6.37 8.03 Z',
      fill: 'url(#gicon-chevron-down-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-down-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 6.37 8.03 L 12.00 13.67 L 17.63 8.03 A 1.65 1.65 0 0 1 19.97 10.37 L 12.00 18.33 L 4.03 10.37 A 1.65 1.65 0 0 1 6.37 8.03 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevron-down-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
