import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'terminal',
  name: 'Terminal',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-terminal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-terminal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 4.80 L 17.60 4.80 A 2.60 2.60 0 0 1 20.20 7.40 L 20.20 16.60 A 2.60 2.60 0 0 1 17.60 19.20 L 6.40 19.20 A 2.60 2.60 0 0 1 3.80 16.60 L 3.80 7.40 A 2.60 2.60 0 0 1 6.40 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-terminal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 4.80 L 17.60 4.80 A 2.60 2.60 0 0 1 20.20 7.40 L 20.20 16.60 A 2.60 2.60 0 0 1 17.60 19.20 L 6.40 19.20 A 2.60 2.60 0 0 1 3.80 16.60 L 3.80 7.40 A 2.60 2.60 0 0 1 6.40 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-terminal-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-terminal-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-terminal-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.73,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-terminal-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 15.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-terminal-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.5,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-terminal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 3.20 L 18.20 3.20 A 3.60 3.60 0 0 1 21.80 6.80 L 21.80 17.20 A 3.60 3.60 0 0 1 18.20 20.80 L 5.80 20.80 A 3.60 3.60 0 0 1 2.20 17.20 L 2.20 6.80 A 3.60 3.60 0 0 1 5.80 3.20 Z',
          fill: 'url(#gicon-terminal-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-terminal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-terminal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.80 3.20 L 18.20 3.20 A 3.60 3.60 0 0 1 21.80 6.80 L 21.80 17.20 A 3.60 3.60 0 0 1 18.20 20.80 L 5.80 20.80 A 3.60 3.60 0 0 1 2.20 17.20 L 2.20 6.80 A 3.60 3.60 0 0 1 5.80 3.20 Z',
              fill: 'url(#gicon-terminal-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 4.80 L 17.60 4.80 A 2.60 2.60 0 0 1 20.20 7.40 L 20.20 16.60 A 2.60 2.60 0 0 1 17.60 19.20 L 6.40 19.20 A 2.60 2.60 0 0 1 3.80 16.60 L 3.80 7.40 A 2.60 2.60 0 0 1 6.40 4.80 Z',
      fill: 'url(#gicon-terminal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 4.80 L 17.60 4.80 A 2.60 2.60 0 0 1 20.20 7.40 L 20.20 16.60 A 2.60 2.60 0 0 1 17.60 19.20 L 6.40 19.20 A 2.60 2.60 0 0 1 3.80 16.60 L 3.80 7.40 A 2.60 2.60 0 0 1 6.40 4.80 Z M 6.40 5.55 A 1.85 1.85 0 0 0 4.55 7.40 L 4.55 16.60 A 1.85 1.85 0 0 0 6.40 18.45 L 17.60 18.45 A 1.85 1.85 0 0 0 19.45 16.60 L 19.45 7.40 A 1.85 1.85 0 0 0 17.60 5.55 Z',
      fill: 'url(#gicon-terminal-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.38 8.61 L 11.40 12.00 L 7.38 15.39 A 0.90 0.90 0 0 1 6.22 14.01 L 8.60 12.00 L 6.22 9.99 A 0.90 0.90 0 0 1 7.38 8.61 Z',
      fill: 'url(#gicon-terminal-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.25 13.50 L 15.95 13.50 A 0.85 0.85 0 0 1 16.80 14.35 L 16.80 14.35 A 0.85 0.85 0 0 1 15.95 15.20 L 12.25 15.20 A 0.85 0.85 0 0 1 11.40 14.35 L 11.40 14.35 A 0.85 0.85 0 0 1 12.25 13.50 Z',
      fill: 'url(#gicon-terminal-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
