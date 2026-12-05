import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'inbox',
  name: 'Inbox',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-inbox-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-inbox-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.60 14.40 Q 2.60 12.40 4.60 12.40 L 6.60 12.40 Q 7.60 12.40 8.18 13.22 L 8.61 13.82 Q 9.30 14.80 10.50 14.80 L 13.50 14.80 Q 14.70 14.80 15.39 13.82 L 15.82 13.22 Q 16.40 12.40 17.40 12.40 L 19.40 12.40 Q 21.40 12.40 21.40 14.40 L 21.40 17.40 Q 21.40 20.60 18.20 20.60 L 5.80 20.60 Q 2.60 20.60 2.60 17.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-inbox-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.60 14.40 Q 2.60 12.40 4.60 12.40 L 6.60 12.40 Q 7.60 12.40 8.18 13.22 L 8.61 13.82 Q 9.30 14.80 10.50 14.80 L 13.50 14.80 Q 14.70 14.80 15.39 13.82 L 15.82 13.22 Q 16.40 12.40 17.40 12.40 L 19.40 12.40 Q 21.40 12.40 21.40 14.40 L 21.40 17.40 Q 21.40 20.60 18.20 20.60 L 5.80 20.60 Q 2.60 20.60 2.60 17.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-inbox-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 16.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-inbox-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-inbox-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 17.48,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-inbox-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 12.8,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-inbox-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.00 3.40 L 18.00 3.40 A 3.40 3.40 0 0 1 21.40 6.80 L 21.40 13.50 A 3.40 3.40 0 0 1 18.00 16.90 L 6.00 16.90 A 3.40 3.40 0 0 1 2.60 13.50 L 2.60 6.80 A 3.40 3.40 0 0 1 6.00 3.40 Z',
          fill: 'url(#gicon-inbox-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-inbox-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-inbox-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.00 3.40 L 18.00 3.40 A 3.40 3.40 0 0 1 21.40 6.80 L 21.40 13.50 A 3.40 3.40 0 0 1 18.00 16.90 L 6.00 16.90 A 3.40 3.40 0 0 1 2.60 13.50 L 2.60 6.80 A 3.40 3.40 0 0 1 6.00 3.40 Z',
              fill: 'url(#gicon-inbox-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.60 14.40 Q 2.60 12.40 4.60 12.40 L 6.60 12.40 Q 7.60 12.40 8.18 13.22 L 8.61 13.82 Q 9.30 14.80 10.50 14.80 L 13.50 14.80 Q 14.70 14.80 15.39 13.82 L 15.82 13.22 Q 16.40 12.40 17.40 12.40 L 19.40 12.40 Q 21.40 12.40 21.40 14.40 L 21.40 17.40 Q 21.40 20.60 18.20 20.60 L 5.80 20.60 Q 2.60 20.60 2.60 17.40 Z',
      fill: 'url(#gicon-inbox-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.60 14.40 Q 2.60 12.40 4.60 12.40 L 6.60 12.40 Q 7.60 12.40 8.18 13.22 L 8.61 13.82 Q 9.30 14.80 10.50 14.80 L 13.50 14.80 Q 14.70 14.80 15.39 13.82 L 15.82 13.22 Q 16.40 12.40 17.40 12.40 L 19.40 12.40 Q 21.40 12.40 21.40 14.40 L 21.40 17.40 Q 21.40 20.60 18.20 20.60 L 5.80 20.60 Q 2.60 20.60 2.60 17.40 Z M 3.35 17.18 Q 3.35 19.85 6.03 19.85 L 17.97 19.85 Q 20.65 19.85 20.65 17.18 L 20.65 14.62 Q 20.65 13.15 19.17 13.15 L 17.26 13.15 Q 16.79 13.15 16.51 13.54 L 15.48 15.00 Q 15.09 15.55 14.41 15.55 L 9.59 15.55 Q 8.91 15.55 8.52 15.00 L 7.49 13.54 Q 7.21 13.15 6.74 13.15 L 4.83 13.15 Q 3.35 13.15 3.35 14.62 Z',
      fill: 'url(#gicon-inbox-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.89 4.80 Q 10.95 4.80 10.95 5.75 L 10.95 8.75 Q 10.95 9.20 10.50 9.20 L 9.40 9.20 Q 8.65 9.20 9.16 9.75 L 11.49 12.25 Q 12.00 12.80 12.51 12.25 L 14.84 9.75 Q 15.35 9.20 14.60 9.20 L 13.50 9.20 Q 13.05 9.20 13.05 8.75 L 13.05 5.75 Q 13.05 4.80 12.11 4.80 Z',
      fill: 'url(#gicon-inbox-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
