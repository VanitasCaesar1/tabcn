import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'copy',
  name: 'Copy',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-copy-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-copy-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 6.40 L 13.40 6.40 A 3.20 3.20 0 0 1 16.60 9.60 L 16.60 18.60 A 3.20 3.20 0 0 1 13.40 21.80 L 5.60 21.80 A 3.20 3.20 0 0 1 2.40 18.60 L 2.40 9.60 A 3.20 3.20 0 0 1 5.60 6.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-copy-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 6.40 L 13.40 6.40 A 3.20 3.20 0 0 1 16.60 9.60 L 16.60 18.60 A 3.20 3.20 0 0 1 13.40 21.80 L 5.60 21.80 A 3.20 3.20 0 0 1 2.40 18.60 L 2.40 9.60 A 3.20 3.20 0 0 1 5.60 6.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-copy-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-copy-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-copy-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 15.95,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-copy-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.60 2.20 L 18.40 2.20 A 3.20 3.20 0 0 1 21.60 5.40 L 21.60 14.40 A 3.20 3.20 0 0 1 18.40 17.60 L 10.60 17.60 A 3.20 3.20 0 0 1 7.40 14.40 L 7.40 5.40 A 3.20 3.20 0 0 1 10.60 2.20 Z',
          fill: 'url(#gicon-copy-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-copy-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-copy-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.60 2.20 L 18.40 2.20 A 3.20 3.20 0 0 1 21.60 5.40 L 21.60 14.40 A 3.20 3.20 0 0 1 18.40 17.60 L 10.60 17.60 A 3.20 3.20 0 0 1 7.40 14.40 L 7.40 5.40 A 3.20 3.20 0 0 1 10.60 2.20 Z',
              fill: 'url(#gicon-copy-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 6.40 L 13.40 6.40 A 3.20 3.20 0 0 1 16.60 9.60 L 16.60 18.60 A 3.20 3.20 0 0 1 13.40 21.80 L 5.60 21.80 A 3.20 3.20 0 0 1 2.40 18.60 L 2.40 9.60 A 3.20 3.20 0 0 1 5.60 6.40 Z',
      fill: 'url(#gicon-copy-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 6.40 L 13.40 6.40 A 3.20 3.20 0 0 1 16.60 9.60 L 16.60 18.60 A 3.20 3.20 0 0 1 13.40 21.80 L 5.60 21.80 A 3.20 3.20 0 0 1 2.40 18.60 L 2.40 9.60 A 3.20 3.20 0 0 1 5.60 6.40 Z M 5.60 7.15 A 2.45 2.45 0 0 0 3.15 9.60 L 3.15 18.60 A 2.45 2.45 0 0 0 5.60 21.05 L 13.40 21.05 A 2.45 2.45 0 0 0 15.85 18.60 L 15.85 9.60 A 2.45 2.45 0 0 0 13.40 7.15 Z',
      fill: 'url(#gicon-copy-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
