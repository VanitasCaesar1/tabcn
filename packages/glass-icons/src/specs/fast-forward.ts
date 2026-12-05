import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'fast-forward',
  name: 'Fast forward',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-fast-forward-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-fast-forward-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 6.80 Q 3.00 5.20 4.31 6.11 L 11.49 11.09 Q 12.80 12.00 11.49 12.91 L 4.31 17.89 Q 3.00 18.80 3.00 17.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-fast-forward-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 6.80 Q 3.00 5.20 4.31 6.11 L 11.49 11.09 Q 12.80 12.00 11.49 12.91 L 4.31 17.89 Q 3.00 18.80 3.00 17.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fast-forward-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 23.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fast-forward-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-fast-forward-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-fast-forward-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.60 6.80 Q 11.60 5.20 12.91 6.11 L 20.09 11.09 Q 21.40 12.00 20.09 12.91 L 12.91 17.89 Q 11.60 18.80 11.60 17.20 Z',
          fill: 'url(#gicon-fast-forward-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-fast-forward-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-fast-forward-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.60 6.80 Q 11.60 5.20 12.91 6.11 L 20.09 11.09 Q 21.40 12.00 20.09 12.91 L 12.91 17.89 Q 11.60 18.80 11.60 17.20 Z',
              fill: 'url(#gicon-fast-forward-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 6.80 Q 3.00 5.20 4.31 6.11 L 11.49 11.09 Q 12.80 12.00 11.49 12.91 L 4.31 17.89 Q 3.00 18.80 3.00 17.20 Z',
      fill: 'url(#gicon-fast-forward-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 6.80 Q 3.00 5.20 4.31 6.11 L 11.49 11.09 Q 12.80 12.00 11.49 12.91 L 4.31 17.89 Q 3.00 18.80 3.00 17.20 Z M 3.75 16.29 Q 3.75 17.37 4.63 16.75 L 10.60 12.61 Q 11.48 12.00 10.60 11.39 L 4.63 7.25 Q 3.75 6.63 3.75 7.71 Z',
      fill: 'url(#gicon-fast-forward-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
