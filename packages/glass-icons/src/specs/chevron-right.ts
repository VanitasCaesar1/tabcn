import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevron-right',
  name: 'Chevron right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevron-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.37 4.03 L 18.33 12.00 L 10.37 19.97 A 1.65 1.65 0 0 1 8.03 17.63 L 13.67 12.00 L 8.03 6.37 A 1.65 1.65 0 0 1 10.37 4.03 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.37 4.03 L 18.33 12.00 L 10.37 19.97 A 1.65 1.65 0 0 1 8.03 17.63 L 13.67 12.00 L 8.03 6.37 A 1.65 1.65 0 0 1 10.37 4.03 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.55,
      x2: 0,
      y2: 20.45,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.55,
      x2: 0,
      y2: 14.03,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-right-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.37 4.03 L 18.33 12.00 L 10.37 19.97 A 1.65 1.65 0 0 1 8.03 17.63 L 13.67 12.00 L 8.03 6.37 A 1.65 1.65 0 0 1 10.37 4.03 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.41 4.76 L 16.08 12.20 L 8.41 19.64 A 1.45 1.45 0 0 1 6.39 17.56 L 11.92 12.20 L 6.39 6.84 A 1.45 1.45 0 0 1 8.41 4.76 Z',
          fill: 'url(#gicon-chevron-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevron-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.41 4.76 L 16.08 12.20 L 8.41 19.64 A 1.45 1.45 0 0 1 6.39 17.56 L 11.92 12.20 L 6.39 6.84 A 1.45 1.45 0 0 1 8.41 4.76 Z',
              fill: 'url(#gicon-chevron-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.37 4.03 L 18.33 12.00 L 10.37 19.97 A 1.65 1.65 0 0 1 8.03 17.63 L 13.67 12.00 L 8.03 6.37 A 1.65 1.65 0 0 1 10.37 4.03 Z',
      fill: 'url(#gicon-chevron-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-right-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 10.37 4.03 L 18.33 12.00 L 10.37 19.97 A 1.65 1.65 0 0 1 8.03 17.63 L 13.67 12.00 L 8.03 6.37 A 1.65 1.65 0 0 1 10.37 4.03 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevron-right-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
