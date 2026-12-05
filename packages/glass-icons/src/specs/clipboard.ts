import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'clipboard',
  name: 'Clipboard',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-clipboard-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-clipboard-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.20 5.20 L 15.80 5.20 A 2.40 2.40 0 0 1 18.20 7.60 L 18.20 18.00 A 2.40 2.40 0 0 1 15.80 20.40 L 8.20 20.40 A 2.40 2.40 0 0 1 5.80 18.00 L 5.80 7.60 A 2.40 2.40 0 0 1 8.20 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-clipboard-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.20 5.20 L 15.80 5.20 A 2.40 2.40 0 0 1 18.20 7.60 L 18.20 18.00 A 2.40 2.40 0 0 1 15.80 20.40 L 8.20 20.40 A 2.40 2.40 0 0 1 5.80 18.00 L 5.80 7.60 A 2.40 2.40 0 0 1 8.20 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 6.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 14.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.2,
      x2: 0,
      y2: 15.3,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-clipboard-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.40 4.00 L 16.60 4.00 A 3.40 3.40 0 0 1 20.00 7.40 L 20.00 18.60 A 3.40 3.40 0 0 1 16.60 22.00 L 7.40 22.00 A 3.40 3.40 0 0 1 4.00 18.60 L 4.00 7.40 A 3.40 3.40 0 0 1 7.40 4.00 Z',
          fill: 'url(#gicon-clipboard-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-clipboard-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.70 2.00 L 14.30 2.00 A 1.70 1.70 0 0 1 16.00 3.70 L 16.00 4.50 A 1.70 1.70 0 0 1 14.30 6.20 L 9.70 6.20 A 1.70 1.70 0 0 1 8.00 4.50 L 8.00 3.70 A 1.70 1.70 0 0 1 9.70 2.00 Z',
          fill: 'url(#gicon-clipboard-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-clipboard-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-clipboard-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.40 4.00 L 16.60 4.00 A 3.40 3.40 0 0 1 20.00 7.40 L 20.00 18.60 A 3.40 3.40 0 0 1 16.60 22.00 L 7.40 22.00 A 3.40 3.40 0 0 1 4.00 18.60 L 4.00 7.40 A 3.40 3.40 0 0 1 7.40 4.00 Z',
              fill: 'url(#gicon-clipboard-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 9.70 2.00 L 14.30 2.00 A 1.70 1.70 0 0 1 16.00 3.70 L 16.00 4.50 A 1.70 1.70 0 0 1 14.30 6.20 L 9.70 6.20 A 1.70 1.70 0 0 1 8.00 4.50 L 8.00 3.70 A 1.70 1.70 0 0 1 9.70 2.00 Z',
              fill: 'url(#gicon-clipboard-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.20 5.20 L 15.80 5.20 A 2.40 2.40 0 0 1 18.20 7.60 L 18.20 18.00 A 2.40 2.40 0 0 1 15.80 20.40 L 8.20 20.40 A 2.40 2.40 0 0 1 5.80 18.00 L 5.80 7.60 A 2.40 2.40 0 0 1 8.20 5.20 Z',
      fill: 'url(#gicon-clipboard-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 5.20 L 15.80 5.20 A 2.40 2.40 0 0 1 18.20 7.60 L 18.20 18.00 A 2.40 2.40 0 0 1 15.80 20.40 L 8.20 20.40 A 2.40 2.40 0 0 1 5.80 18.00 L 5.80 7.60 A 2.40 2.40 0 0 1 8.20 5.20 Z M 8.20 5.95 A 1.65 1.65 0 0 0 6.55 7.60 L 6.55 18.00 A 1.65 1.65 0 0 0 8.20 19.65 L 15.80 19.65 A 1.65 1.65 0 0 0 17.45 18.00 L 17.45 7.60 A 1.65 1.65 0 0 0 15.80 5.95 Z',
      fill: 'url(#gicon-clipboard-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.15 10.20 L 14.85 10.20 A 0.75 0.75 0 0 1 15.60 10.95 L 15.60 10.95 A 0.75 0.75 0 0 1 14.85 11.70 L 9.15 11.70 A 0.75 0.75 0 0 1 8.40 10.95 L 8.40 10.95 A 0.75 0.75 0 0 1 9.15 10.20 Z M 9.15 13.80 L 12.85 13.80 A 0.75 0.75 0 0 1 13.60 14.55 L 13.60 14.55 A 0.75 0.75 0 0 1 12.85 15.30 L 9.15 15.30 A 0.75 0.75 0 0 1 8.40 14.55 L 8.40 14.55 A 0.75 0.75 0 0 1 9.15 13.80 Z',
      fill: 'url(#gicon-clipboard-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
