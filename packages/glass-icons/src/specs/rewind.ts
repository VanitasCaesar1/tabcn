import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'rewind',
  name: 'Rewind',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-rewind-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-rewind-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 21.00 6.80 Q 21.00 5.20 19.69 6.11 L 12.51 11.09 Q 11.20 12.00 12.51 12.91 L 19.69 17.89 Q 21.00 18.80 21.00 17.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-rewind-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 21.00 6.80 Q 21.00 5.20 19.69 6.11 L 12.51 11.09 Q 11.20 12.00 12.51 12.91 L 19.69 17.89 Q 21.00 18.80 21.00 17.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-rewind-glass-b0',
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
      id: 'gicon-rewind-glass-g0',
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
      id: 'gicon-rewind-glass-r0',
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
      mask: 'url(#gicon-rewind-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.40 6.80 Q 12.40 5.20 11.09 6.11 L 3.91 11.09 Q 2.60 12.00 3.91 12.91 L 11.09 17.89 Q 12.40 18.80 12.40 17.20 Z',
          fill: 'url(#gicon-rewind-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-rewind-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-rewind-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.40 6.80 Q 12.40 5.20 11.09 6.11 L 3.91 11.09 Q 2.60 12.00 3.91 12.91 L 11.09 17.89 Q 12.40 18.80 12.40 17.20 Z',
              fill: 'url(#gicon-rewind-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 21.00 6.80 Q 21.00 5.20 19.69 6.11 L 12.51 11.09 Q 11.20 12.00 12.51 12.91 L 19.69 17.89 Q 21.00 18.80 21.00 17.20 Z',
      fill: 'url(#gicon-rewind-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 21.00 6.80 Q 21.00 5.20 19.69 6.11 L 12.51 11.09 Q 11.20 12.00 12.51 12.91 L 19.69 17.89 Q 21.00 18.80 21.00 17.20 Z M 20.25 16.29 Q 20.25 17.37 19.37 16.75 L 13.40 12.61 Q 12.52 12.00 13.40 11.39 L 19.37 7.25 Q 20.25 6.63 20.25 7.71 Z',
      fill: 'url(#gicon-rewind-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
