import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bring-to-front',
  name: 'Bring to front',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bring-to-front-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bring-to-front-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.00 6.40 L 15.00 6.40 A 2.60 2.60 0 0 1 17.60 9.00 L 17.60 15.00 A 2.60 2.60 0 0 1 15.00 17.60 L 9.00 17.60 A 2.60 2.60 0 0 1 6.40 15.00 L 6.40 9.00 A 2.60 2.60 0 0 1 9.00 6.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bring-to-front-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.00 6.40 L 15.00 6.40 A 2.60 2.60 0 0 1 17.60 9.00 L 17.60 15.00 A 2.60 2.60 0 0 1 15.00 17.60 L 9.00 17.60 A 2.60 2.60 0 0 1 6.40 15.00 L 6.40 9.00 A 2.60 2.60 0 0 1 9.00 6.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bring-to-front-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bring-to-front-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bring-to-front-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 13.34,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bring-to-front-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.60 2.40 L 9.00 2.40 A 2.20 2.20 0 0 1 11.20 4.60 L 11.20 9.00 A 2.20 2.20 0 0 1 9.00 11.20 L 4.60 11.20 A 2.20 2.20 0 0 1 2.40 9.00 L 2.40 4.60 A 2.20 2.20 0 0 1 4.60 2.40 Z M 15.00 12.80 L 19.40 12.80 A 2.20 2.20 0 0 1 21.60 15.00 L 21.60 19.40 A 2.20 2.20 0 0 1 19.40 21.60 L 15.00 21.60 A 2.20 2.20 0 0 1 12.80 19.40 L 12.80 15.00 A 2.20 2.20 0 0 1 15.00 12.80 Z M 9.70 7.10 L 15.70 7.10 A 2.60 2.60 0 0 1 18.30 9.70 L 18.30 15.70 A 2.60 2.60 0 0 1 15.70 18.30 L 9.70 18.30 A 2.60 2.60 0 0 1 7.10 15.70 L 7.10 9.70 A 2.60 2.60 0 0 1 9.70 7.10 Z',
          fill: 'url(#gicon-bring-to-front-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bring-to-front-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bring-to-front-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.60 2.40 L 9.00 2.40 A 2.20 2.20 0 0 1 11.20 4.60 L 11.20 9.00 A 2.20 2.20 0 0 1 9.00 11.20 L 4.60 11.20 A 2.20 2.20 0 0 1 2.40 9.00 L 2.40 4.60 A 2.20 2.20 0 0 1 4.60 2.40 Z M 15.00 12.80 L 19.40 12.80 A 2.20 2.20 0 0 1 21.60 15.00 L 21.60 19.40 A 2.20 2.20 0 0 1 19.40 21.60 L 15.00 21.60 A 2.20 2.20 0 0 1 12.80 19.40 L 12.80 15.00 A 2.20 2.20 0 0 1 15.00 12.80 Z M 9.70 7.10 L 15.70 7.10 A 2.60 2.60 0 0 1 18.30 9.70 L 18.30 15.70 A 2.60 2.60 0 0 1 15.70 18.30 L 9.70 18.30 A 2.60 2.60 0 0 1 7.10 15.70 L 7.10 9.70 A 2.60 2.60 0 0 1 9.70 7.10 Z',
              fill: 'url(#gicon-bring-to-front-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.00 6.40 L 15.00 6.40 A 2.60 2.60 0 0 1 17.60 9.00 L 17.60 15.00 A 2.60 2.60 0 0 1 15.00 17.60 L 9.00 17.60 A 2.60 2.60 0 0 1 6.40 15.00 L 6.40 9.00 A 2.60 2.60 0 0 1 9.00 6.40 Z',
      fill: 'url(#gicon-bring-to-front-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.00 6.40 L 15.00 6.40 A 2.60 2.60 0 0 1 17.60 9.00 L 17.60 15.00 A 2.60 2.60 0 0 1 15.00 17.60 L 9.00 17.60 A 2.60 2.60 0 0 1 6.40 15.00 L 6.40 9.00 A 2.60 2.60 0 0 1 9.00 6.40 Z M 9.00 7.15 A 1.85 1.85 0 0 0 7.15 9.00 L 7.15 15.00 A 1.85 1.85 0 0 0 9.00 16.85 L 15.00 16.85 A 1.85 1.85 0 0 0 16.85 15.00 L 16.85 9.00 A 1.85 1.85 0 0 0 15.00 7.15 Z',
      fill: 'url(#gicon-bring-to-front-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
