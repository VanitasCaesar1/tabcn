import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'triangle',
  name: 'Triangle',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-triangle-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-triangle-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.12 6.37 Q 12.00 4.80 12.88 6.37 L 18.72 16.83 Q 19.60 18.40 17.80 18.40 L 6.20 18.40 Q 4.40 18.40 5.28 16.83 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-triangle-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.12 6.37 Q 12.00 4.80 12.88 6.37 L 18.72 16.83 Q 19.60 18.40 17.80 18.40 L 6.20 18.40 Q 4.40 18.40 5.28 16.83 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-triangle-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-triangle-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-triangle-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-triangle-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.93 4.32 Q 12.00 2.40 13.07 4.32 L 20.53 17.68 Q 21.60 19.60 19.40 19.60 L 4.60 19.60 Q 2.40 19.60 3.47 17.68 Z',
          fill: 'url(#gicon-triangle-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-triangle-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-triangle-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.93 4.32 Q 12.00 2.40 13.07 4.32 L 20.53 17.68 Q 21.60 19.60 19.40 19.60 L 4.60 19.60 Q 2.40 19.60 3.47 17.68 Z',
              fill: 'url(#gicon-triangle-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.12 6.37 Q 12.00 4.80 12.88 6.37 L 18.72 16.83 Q 19.60 18.40 17.80 18.40 L 6.20 18.40 Q 4.40 18.40 5.28 16.83 Z',
      fill: 'url(#gicon-triangle-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.12 6.37 Q 12.00 4.80 12.88 6.37 L 18.72 16.83 Q 19.60 18.40 17.80 18.40 L 6.20 18.40 Q 4.40 18.40 5.28 16.83 Z M 6.30 16.54 Q 5.68 17.65 6.95 17.65 L 17.05 17.65 Q 18.32 17.65 17.70 16.54 L 12.62 7.45 Q 12.00 6.34 11.38 7.45 Z',
      fill: 'url(#gicon-triangle-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
