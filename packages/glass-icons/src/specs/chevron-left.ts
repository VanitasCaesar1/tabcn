import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chevron-left',
  name: 'Chevron left',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chevron-left-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-left-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 15.97 6.37 L 10.33 12.00 L 15.97 17.63 A 1.65 1.65 0 0 1 13.63 19.97 L 5.67 12.00 L 13.63 4.03 A 1.65 1.65 0 0 1 15.97 6.37 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chevron-left-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 15.97 6.37 L 10.33 12.00 L 15.97 17.63 A 1.65 1.65 0 0 1 13.63 19.97 L 5.67 12.00 L 13.63 4.03 A 1.65 1.65 0 0 1 15.97 6.37 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chevron-left-glass-b0',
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
      id: 'gicon-chevron-left-glass-g0',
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
      id: 'gicon-chevron-left-glass-r0',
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
      id: 'gicon-chevron-left-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 15.97 6.37 L 10.33 12.00 L 15.97 17.63 A 1.65 1.65 0 0 1 13.63 19.97 L 5.67 12.00 L 13.63 4.03 A 1.65 1.65 0 0 1 15.97 6.37 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-left-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 17.61 6.84 L 12.08 12.20 L 17.61 17.56 A 1.45 1.45 0 0 1 15.59 19.64 L 7.92 12.20 L 15.59 4.76 A 1.45 1.45 0 0 1 17.61 6.84 Z',
          fill: 'url(#gicon-chevron-left-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-left-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chevron-left-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 17.61 6.84 L 12.08 12.20 L 17.61 17.56 A 1.45 1.45 0 0 1 15.59 19.64 L 7.92 12.20 L 15.59 4.76 A 1.45 1.45 0 0 1 17.61 6.84 Z',
              fill: 'url(#gicon-chevron-left-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 15.97 6.37 L 10.33 12.00 L 15.97 17.63 A 1.65 1.65 0 0 1 13.63 19.97 L 5.67 12.00 L 13.63 4.03 A 1.65 1.65 0 0 1 15.97 6.37 Z',
      fill: 'url(#gicon-chevron-left-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chevron-left-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 15.97 6.37 L 10.33 12.00 L 15.97 17.63 A 1.65 1.65 0 0 1 13.63 19.97 L 5.67 12.00 L 13.63 4.03 A 1.65 1.65 0 0 1 15.97 6.37 Z',
          fill: 'none',
          stroke: 'url(#gicon-chevron-left-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
