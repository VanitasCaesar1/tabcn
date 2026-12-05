import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bug-play',
  name: 'Bug play',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bug-play-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bug-play-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.20 6.80 L 11.60 6.80 A 5.40 5.40 0 0 1 17.00 12.20 L 17.00 14.60 A 5.40 5.40 0 0 1 11.60 20.00 L 11.20 20.00 A 5.40 5.40 0 0 1 5.80 14.60 L 5.80 12.20 A 5.40 5.40 0 0 1 11.20 6.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bug-play-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.20 6.80 L 11.60 6.80 A 5.40 5.40 0 0 1 17.00 12.20 L 17.00 14.60 A 5.40 5.40 0 0 1 11.60 20.00 L 11.20 20.00 A 5.40 5.40 0 0 1 5.80 14.60 L 5.80 12.20 A 5.40 5.40 0 0 1 11.20 6.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-play-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 14.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-play-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-play-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 14.98,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-play-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-play-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.6,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bug-play-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 5.00 A 2.60 2.60 0 1 1 14.00 5.00 A 2.60 2.60 0 1 1 8.80 5.00 Z M 2.88 9.84 L 6.08 11.04 A 0.90 0.90 0 0 0 6.72 9.36 L 3.52 8.16 A 0.90 0.90 0 0 0 2.88 9.84 Z M 19.28 8.16 L 16.08 9.36 A 0.90 0.90 0 0 0 16.72 11.04 L 19.92 9.84 A 0.90 0.90 0 0 0 19.28 8.16 Z M 2.80 14.30 L 6.00 14.30 A 0.90 0.90 0 0 0 6.00 12.50 L 2.80 12.50 A 0.90 0.90 0 0 0 2.80 14.30 Z M 20.00 12.50 L 16.80 12.50 A 0.90 0.90 0 0 0 16.80 14.30 L 20.00 14.30 A 0.90 0.90 0 0 0 20.00 12.50 Z',
          fill: 'url(#gicon-bug-play-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bug-play-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bug-play-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 5.00 A 2.60 2.60 0 1 1 14.00 5.00 A 2.60 2.60 0 1 1 8.80 5.00 Z M 2.88 9.84 L 6.08 11.04 A 0.90 0.90 0 0 0 6.72 9.36 L 3.52 8.16 A 0.90 0.90 0 0 0 2.88 9.84 Z M 19.28 8.16 L 16.08 9.36 A 0.90 0.90 0 0 0 16.72 11.04 L 19.92 9.84 A 0.90 0.90 0 0 0 19.28 8.16 Z M 2.80 14.30 L 6.00 14.30 A 0.90 0.90 0 0 0 6.00 12.50 L 2.80 12.50 A 0.90 0.90 0 0 0 2.80 14.30 Z M 20.00 12.50 L 16.80 12.50 A 0.90 0.90 0 0 0 16.80 14.30 L 20.00 14.30 A 0.90 0.90 0 0 0 20.00 12.50 Z',
              fill: 'url(#gicon-bug-play-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.20 6.80 L 11.60 6.80 A 5.40 5.40 0 0 1 17.00 12.20 L 17.00 14.60 A 5.40 5.40 0 0 1 11.60 20.00 L 11.20 20.00 A 5.40 5.40 0 0 1 5.80 14.60 L 5.80 12.20 A 5.40 5.40 0 0 1 11.20 6.80 Z',
      fill: 'url(#gicon-bug-play-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.20 6.80 L 11.60 6.80 A 5.40 5.40 0 0 1 17.00 12.20 L 17.00 14.60 A 5.40 5.40 0 0 1 11.60 20.00 L 11.20 20.00 A 5.40 5.40 0 0 1 5.80 14.60 L 5.80 12.20 A 5.40 5.40 0 0 1 11.20 6.80 Z M 11.20 7.55 A 4.65 4.65 0 0 0 6.55 12.20 L 6.55 14.60 A 4.65 4.65 0 0 0 11.20 19.25 L 11.60 19.25 A 4.65 4.65 0 0 0 16.25 14.60 L 16.25 12.20 A 4.65 4.65 0 0 0 11.60 7.55 Z',
      fill: 'url(#gicon-bug-play-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.80 17.60 A 4.00 4.00 0 1 1 21.80 17.60 A 4.00 4.00 0 1 1 13.80 17.60 Z',
      fill: 'url(#gicon-bug-play-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.70 16.15 Q 16.70 15.60 17.17 15.89 L 19.43 17.31 Q 19.90 17.60 19.43 17.89 L 17.17 19.31 Q 16.70 19.60 16.70 19.05 Z',
      fill: 'url(#gicon-bug-play-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
