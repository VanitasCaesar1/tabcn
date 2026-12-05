import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'picture-in-picture',
  name: 'Picture in picture',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-picture-in-picture-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-picture-in-picture-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.60 11.60 L 19.40 11.60 A 2.20 2.20 0 0 1 21.60 13.80 L 21.60 18.00 A 2.20 2.20 0 0 1 19.40 20.20 L 13.60 20.20 A 2.20 2.20 0 0 1 11.40 18.00 L 11.40 13.80 A 2.20 2.20 0 0 1 13.60 11.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-picture-in-picture-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.60 11.60 L 19.40 11.60 A 2.20 2.20 0 0 1 21.60 13.80 L 21.60 18.00 A 2.20 2.20 0 0 1 19.40 20.20 L 13.60 20.20 A 2.20 2.20 0 0 1 11.40 18.00 L 11.40 13.80 A 2.20 2.20 0 0 1 13.60 11.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-picture-in-picture-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 19,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-picture-in-picture-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-picture-in-picture-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 16.93,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-picture-in-picture-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 3.40 L 18.40 3.40 A 3.40 3.40 0 0 1 21.80 6.80 L 21.80 15.60 A 3.40 3.40 0 0 1 18.40 19.00 L 5.60 19.00 A 3.40 3.40 0 0 1 2.20 15.60 L 2.20 6.80 A 3.40 3.40 0 0 1 5.60 3.40 Z',
          fill: 'url(#gicon-picture-in-picture-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-picture-in-picture-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-picture-in-picture-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 3.40 L 18.40 3.40 A 3.40 3.40 0 0 1 21.80 6.80 L 21.80 15.60 A 3.40 3.40 0 0 1 18.40 19.00 L 5.60 19.00 A 3.40 3.40 0 0 1 2.20 15.60 L 2.20 6.80 A 3.40 3.40 0 0 1 5.60 3.40 Z',
              fill: 'url(#gicon-picture-in-picture-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.60 11.60 L 19.40 11.60 A 2.20 2.20 0 0 1 21.60 13.80 L 21.60 18.00 A 2.20 2.20 0 0 1 19.40 20.20 L 13.60 20.20 A 2.20 2.20 0 0 1 11.40 18.00 L 11.40 13.80 A 2.20 2.20 0 0 1 13.60 11.60 Z',
      fill: 'url(#gicon-picture-in-picture-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.60 11.60 L 19.40 11.60 A 2.20 2.20 0 0 1 21.60 13.80 L 21.60 18.00 A 2.20 2.20 0 0 1 19.40 20.20 L 13.60 20.20 A 2.20 2.20 0 0 1 11.40 18.00 L 11.40 13.80 A 2.20 2.20 0 0 1 13.60 11.60 Z M 13.60 12.35 A 1.45 1.45 0 0 0 12.15 13.80 L 12.15 18.00 A 1.45 1.45 0 0 0 13.60 19.45 L 19.40 19.45 A 1.45 1.45 0 0 0 20.85 18.00 L 20.85 13.80 A 1.45 1.45 0 0 0 19.40 12.35 Z',
      fill: 'url(#gicon-picture-in-picture-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
