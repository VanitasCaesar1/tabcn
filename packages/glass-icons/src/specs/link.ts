import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'link',
  name: 'Link',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-link-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-link-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.27 19.60 L 15.00 14.87 A 4.15 4.15 0 0 0 9.13 9.00 L 4.40 13.73 A 4.15 4.15 0 0 0 10.27 19.60 Z M 8.78 18.12 A 2.05 2.05 0 0 1 5.88 15.22 L 10.62 10.48 A 2.05 2.05 0 0 1 13.52 13.38 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-link-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.27 19.60 L 15.00 14.87 A 4.15 4.15 0 0 0 9.13 9.00 L 4.40 13.73 A 4.15 4.15 0 0 0 10.27 19.60 Z M 8.78 18.12 A 2.05 2.05 0 0 1 5.88 15.22 L 10.62 10.48 A 2.05 2.05 0 0 1 13.52 13.38 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-link-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 15.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-link-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.5,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-link-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.5,
      x2: 0,
      y2: 15.69,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-link-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.87 15.00 L 19.60 10.27 A 4.15 4.15 0 0 0 13.73 4.40 L 9.00 9.13 A 4.15 4.15 0 0 0 14.87 15.00 Z M 13.38 13.52 A 2.05 2.05 0 0 1 10.48 10.62 L 15.22 5.88 A 2.05 2.05 0 0 1 18.12 8.78 Z',
          fill: 'url(#gicon-link-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-link-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-link-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.87 15.00 L 19.60 10.27 A 4.15 4.15 0 0 0 13.73 4.40 L 9.00 9.13 A 4.15 4.15 0 0 0 14.87 15.00 Z M 13.38 13.52 A 2.05 2.05 0 0 1 10.48 10.62 L 15.22 5.88 A 2.05 2.05 0 0 1 18.12 8.78 Z',
              fill: 'url(#gicon-link-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.27 19.60 L 15.00 14.87 A 4.15 4.15 0 0 0 9.13 9.00 L 4.40 13.73 A 4.15 4.15 0 0 0 10.27 19.60 Z M 8.78 18.12 A 2.05 2.05 0 0 1 5.88 15.22 L 10.62 10.48 A 2.05 2.05 0 0 1 13.52 13.38 Z',
      fill: 'url(#gicon-link-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.27 19.60 L 15.00 14.87 A 4.15 4.15 0 0 0 9.13 9.00 L 4.40 13.73 A 4.15 4.15 0 0 0 10.27 19.60 Z M 9.74 19.07 A 3.40 3.40 0 0 1 4.93 14.26 L 9.66 9.53 A 3.40 3.40 0 0 1 14.47 14.34 Z',
      fill: 'url(#gicon-link-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
