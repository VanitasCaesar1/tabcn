import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevron-up',
  name: 'Chevron up',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevron-up-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-up-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.03 13.63 L 12.00 5.67 L 19.97 13.63 A 1.65 1.65 0 0 1 17.63 15.97 L 12.00 10.33 L 6.37 15.97 A 1.65 1.65 0 0 1 4.03 13.63 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-up-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.03 13.63 L 12.00 5.67 L 19.97 13.63 A 1.65 1.65 0 0 1 17.63 15.97 L 12.00 10.33 L 6.37 15.97 A 1.65 1.65 0 0 1 4.03 13.63 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-up-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 19.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-up-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.35,
      x2: 0,
      y2: 16.45,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-up-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.35,
      x2: 0,
      y2: 12.61,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-up-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.03 13.63 L 12.00 5.67 L 19.97 13.63 A 1.65 1.65 0 0 1 17.63 15.97 L 12.00 10.33 L 6.37 15.97 A 1.65 1.65 0 0 1 4.03 13.63 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-up-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.57 15.37 L 12.00 7.95 L 19.43 15.37 A 1.45 1.45 0 0 1 17.37 17.43 L 12.00 12.05 L 6.63 17.43 A 1.45 1.45 0 0 1 4.57 15.37 Z',
          fill: 'url(#gicon-chevron-up-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-up-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevron-up-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.57 15.37 L 12.00 7.95 L 19.43 15.37 A 1.45 1.45 0 0 1 17.37 17.43 L 12.00 12.05 L 6.63 17.43 A 1.45 1.45 0 0 1 4.57 15.37 Z',
              fill: 'url(#gicon-chevron-up-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.03 13.63 L 12.00 5.67 L 19.97 13.63 A 1.65 1.65 0 0 1 17.63 15.97 L 12.00 10.33 L 6.37 15.97 A 1.65 1.65 0 0 1 4.03 13.63 Z',
      fill: 'url(#gicon-chevron-up-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-up-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 4.03 13.63 L 12.00 5.67 L 19.97 13.63 A 1.65 1.65 0 0 1 17.63 15.97 L 12.00 10.33 L 6.37 15.97 A 1.65 1.65 0 0 1 4.03 13.63 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevron-up-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
