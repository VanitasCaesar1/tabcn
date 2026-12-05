import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'circle-arrow-right',
  name: 'Circle arrow right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-circle-arrow-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-circle-arrow-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-circle-arrow-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-arrow-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.35,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-arrow-right-glass-g0',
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
      id: 'gicon-circle-arrow-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 13.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-circle-arrow-right-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-circle-arrow-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
          fill: 'url(#gicon-circle-arrow-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-circle-arrow-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-circle-arrow-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
              fill: 'url(#gicon-circle-arrow-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
      fill: 'url(#gicon-circle-arrow-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z M 4.65 12.00 A 7.35 7.35 0 1 0 19.35 12.00 A 7.35 7.35 0 1 0 4.65 12.00 Z',
      fill: 'url(#gicon-circle-arrow-right-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.00 12.10 Q 8.00 13.00 8.90 13.00 L 12.40 13.00 Q 12.80 13.00 12.80 13.40 L 12.80 14.55 Q 12.80 15.20 13.27 14.75 L 15.58 12.58 Q 16.20 12.00 15.58 11.42 L 13.27 9.25 Q 12.80 8.80 12.80 9.45 L 12.80 10.60 Q 12.80 11.00 12.40 11.00 L 8.90 11.00 Q 8.00 11.00 8.00 11.90 Z',
      fill: 'url(#gicon-circle-arrow-right-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
