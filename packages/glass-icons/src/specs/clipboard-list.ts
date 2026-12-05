import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'clipboard-list',
  name: 'Clipboard list',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-clipboard-list-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-clipboard-list-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-clipboard-list-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-list-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 22.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-list-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-list-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 15.14,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-list-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-list-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.45,
      x2: 0,
      y2: 18.15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-clipboard-list-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 3.20 L 16.80 3.20 A 3.20 3.20 0 0 1 20.00 6.40 L 20.00 19.00 A 3.20 3.20 0 0 1 16.80 22.20 L 7.20 22.20 A 3.20 3.20 0 0 1 4.00 19.00 L 4.00 6.40 A 3.20 3.20 0 0 1 7.20 3.20 Z M 9.60 1.80 L 14.40 1.80 A 1.40 1.40 0 0 1 15.80 3.20 L 15.80 3.60 A 1.40 1.40 0 0 1 14.40 5.00 L 9.60 5.00 A 1.40 1.40 0 0 1 8.20 3.60 L 8.20 3.20 A 1.40 1.40 0 0 1 9.60 1.80 Z',
          fill: 'url(#gicon-clipboard-list-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-clipboard-list-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-clipboard-list-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 3.20 L 16.80 3.20 A 3.20 3.20 0 0 1 20.00 6.40 L 20.00 19.00 A 3.20 3.20 0 0 1 16.80 22.20 L 7.20 22.20 A 3.20 3.20 0 0 1 4.00 19.00 L 4.00 6.40 A 3.20 3.20 0 0 1 7.20 3.20 Z M 9.60 1.80 L 14.40 1.80 A 1.40 1.40 0 0 1 15.80 3.20 L 15.80 3.60 A 1.40 1.40 0 0 1 14.40 5.00 L 9.60 5.00 A 1.40 1.40 0 0 1 8.20 3.60 L 8.20 3.20 A 1.40 1.40 0 0 1 9.60 1.80 Z',
              fill: 'url(#gicon-clipboard-list-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z',
      fill: 'url(#gicon-clipboard-list-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z M 7.20 5.35 A 2.05 2.05 0 0 0 5.15 7.40 L 5.15 18.80 A 2.05 2.05 0 0 0 7.20 20.85 L 16.80 20.85 A 2.05 2.05 0 0 0 18.85 18.80 L 18.85 7.40 A 2.05 2.05 0 0 0 16.80 5.35 Z',
      fill: 'url(#gicon-clipboard-list-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.90 2.60 L 14.10 2.60 A 1.50 1.50 0 0 1 15.60 4.10 L 15.60 4.50 A 1.50 1.50 0 0 1 14.10 6.00 L 9.90 6.00 A 1.50 1.50 0 0 1 8.40 4.50 L 8.40 4.10 A 1.50 1.50 0 0 1 9.90 2.60 Z',
      fill: 'url(#gicon-clipboard-list-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.15 10.40 A 0.95 0.95 0 1 1 9.05 10.40 A 0.95 0.95 0 1 1 7.15 10.40 Z M 11.20 9.60 L 15.60 9.60 A 0.80 0.80 0 0 1 16.40 10.40 L 16.40 10.40 A 0.80 0.80 0 0 1 15.60 11.20 L 11.20 11.20 A 0.80 0.80 0 0 1 10.40 10.40 L 10.40 10.40 A 0.80 0.80 0 0 1 11.20 9.60 Z M 7.15 13.80 A 0.95 0.95 0 1 1 9.05 13.80 A 0.95 0.95 0 1 1 7.15 13.80 Z M 11.20 13.00 L 15.60 13.00 A 0.80 0.80 0 0 1 16.40 13.80 L 16.40 13.80 A 0.80 0.80 0 0 1 15.60 14.60 L 11.20 14.60 A 0.80 0.80 0 0 1 10.40 13.80 L 10.40 13.80 A 0.80 0.80 0 0 1 11.20 13.00 Z M 7.15 17.20 A 0.95 0.95 0 1 1 9.05 17.20 A 0.95 0.95 0 1 1 7.15 17.20 Z M 11.20 16.40 L 14.00 16.40 A 0.80 0.80 0 0 1 14.80 17.20 L 14.80 17.20 A 0.80 0.80 0 0 1 14.00 18.00 L 11.20 18.00 A 0.80 0.80 0 0 1 10.40 17.20 L 10.40 17.20 A 0.80 0.80 0 0 1 11.20 16.40 Z',
      fill: 'url(#gicon-clipboard-list-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
