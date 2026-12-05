import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'server',
  name: 'Server',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-server-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-server-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 3.20 L 18.40 3.20 A 3.00 3.00 0 0 1 21.40 6.20 L 21.40 8.60 A 3.00 3.00 0 0 1 18.40 11.60 L 5.60 11.60 A 3.00 3.00 0 0 1 2.60 8.60 L 2.60 6.20 A 3.00 3.00 0 0 1 5.60 3.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-server-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 3.20 L 18.40 3.20 A 3.00 3.00 0 0 1 21.40 6.20 L 21.40 8.60 A 3.00 3.00 0 0 1 18.40 11.60 L 5.60 11.60 A 3.00 3.00 0 0 1 2.60 8.60 L 2.60 6.20 A 3.00 3.00 0 0 1 5.60 3.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 11.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 8.41,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.25,
      x2: 0,
      y2: 8.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.45,
      x2: 0,
      y2: 17.75,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-server-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 12.40 L 18.40 12.40 A 3.00 3.00 0 0 1 21.40 15.40 L 21.40 17.80 A 3.00 3.00 0 0 1 18.40 20.80 L 5.60 20.80 A 3.00 3.00 0 0 1 2.60 17.80 L 2.60 15.40 A 3.00 3.00 0 0 1 5.60 12.40 Z',
          fill: 'url(#gicon-server-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-server-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-server-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 12.40 L 18.40 12.40 A 3.00 3.00 0 0 1 21.40 15.40 L 21.40 17.80 A 3.00 3.00 0 0 1 18.40 20.80 L 5.60 20.80 A 3.00 3.00 0 0 1 2.60 17.80 L 2.60 15.40 A 3.00 3.00 0 0 1 5.60 12.40 Z',
              fill: 'url(#gicon-server-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 3.20 L 18.40 3.20 A 3.00 3.00 0 0 1 21.40 6.20 L 21.40 8.60 A 3.00 3.00 0 0 1 18.40 11.60 L 5.60 11.60 A 3.00 3.00 0 0 1 2.60 8.60 L 2.60 6.20 A 3.00 3.00 0 0 1 5.60 3.20 Z',
      fill: 'url(#gicon-server-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 3.20 L 18.40 3.20 A 3.00 3.00 0 0 1 21.40 6.20 L 21.40 8.60 A 3.00 3.00 0 0 1 18.40 11.60 L 5.60 11.60 A 3.00 3.00 0 0 1 2.60 8.60 L 2.60 6.20 A 3.00 3.00 0 0 1 5.60 3.20 Z M 5.60 3.95 A 2.25 2.25 0 0 0 3.35 6.20 L 3.35 8.60 A 2.25 2.25 0 0 0 5.60 10.85 L 18.40 10.85 A 2.25 2.25 0 0 0 20.65 8.60 L 20.65 6.20 A 2.25 2.25 0 0 0 18.40 3.95 Z',
      fill: 'url(#gicon-server-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.25 7.40 A 1.15 1.15 0 1 1 7.55 7.40 A 1.15 1.15 0 1 1 5.25 7.40 Z M 13.75 6.65 L 17.65 6.65 A 0.75 0.75 0 0 1 18.40 7.40 L 18.40 7.40 A 0.75 0.75 0 0 1 17.65 8.15 L 13.75 8.15 A 0.75 0.75 0 0 1 13.00 7.40 L 13.00 7.40 A 0.75 0.75 0 0 1 13.75 6.65 Z',
      fill: 'url(#gicon-server-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.25 16.60 A 1.15 1.15 0 1 1 7.55 16.60 A 1.15 1.15 0 1 1 5.25 16.60 Z M 13.75 15.85 L 17.65 15.85 A 0.75 0.75 0 0 1 18.40 16.60 L 18.40 16.60 A 0.75 0.75 0 0 1 17.65 17.35 L 13.75 17.35 A 0.75 0.75 0 0 1 13.00 16.60 L 13.00 16.60 A 0.75 0.75 0 0 1 13.75 15.85 Z',
      fill: 'url(#gicon-server-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
