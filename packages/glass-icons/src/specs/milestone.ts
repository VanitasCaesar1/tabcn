import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'milestone',
  name: 'Milestone',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-milestone-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-milestone-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.40 8.00 Q 3.40 6.40 5.00 6.40 L 16.20 6.40 Q 17.20 6.40 17.91 7.11 L 19.95 9.15 Q 20.80 10.00 19.95 10.85 L 17.91 12.89 Q 17.20 13.60 16.20 13.60 L 5.00 13.60 Q 3.40 13.60 3.40 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-milestone-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.40 8.00 Q 3.40 6.40 5.00 6.40 L 16.20 6.40 Q 17.20 6.40 17.91 7.11 L 19.95 9.15 Q 20.80 10.00 19.95 10.85 L 17.91 12.89 Q 17.20 13.60 16.20 13.60 L 5.00 13.60 Q 3.40 13.60 3.40 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milestone-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milestone-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 13.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milestone-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.4,
      x2: 0,
      y2: 10.86,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-milestone-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.25,
      x2: 0,
      y2: 10.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-milestone-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.80 L 12.00 2.80 A 1.20 1.20 0 0 1 13.20 4.00 L 13.20 20.40 A 1.20 1.20 0 0 1 12.00 21.60 L 12.00 21.60 A 1.20 1.20 0 0 1 10.80 20.40 L 10.80 4.00 A 1.20 1.20 0 0 1 12.00 2.80 Z M 4.00 8.70 Q 4.00 7.10 5.60 7.10 L 16.80 7.10 Q 17.80 7.10 18.51 7.81 L 20.55 9.85 Q 21.40 10.70 20.55 11.55 L 18.51 13.59 Q 17.80 14.30 16.80 14.30 L 5.60 14.30 Q 4.00 14.30 4.00 12.70 Z',
          fill: 'url(#gicon-milestone-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-milestone-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-milestone-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.00 2.80 L 12.00 2.80 A 1.20 1.20 0 0 1 13.20 4.00 L 13.20 20.40 A 1.20 1.20 0 0 1 12.00 21.60 L 12.00 21.60 A 1.20 1.20 0 0 1 10.80 20.40 L 10.80 4.00 A 1.20 1.20 0 0 1 12.00 2.80 Z M 4.00 8.70 Q 4.00 7.10 5.60 7.10 L 16.80 7.10 Q 17.80 7.10 18.51 7.81 L 20.55 9.85 Q 21.40 10.70 20.55 11.55 L 18.51 13.59 Q 17.80 14.30 16.80 14.30 L 5.60 14.30 Q 4.00 14.30 4.00 12.70 Z',
              fill: 'url(#gicon-milestone-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.40 8.00 Q 3.40 6.40 5.00 6.40 L 16.20 6.40 Q 17.20 6.40 17.91 7.11 L 19.95 9.15 Q 20.80 10.00 19.95 10.85 L 17.91 12.89 Q 17.20 13.60 16.20 13.60 L 5.00 13.60 Q 3.40 13.60 3.40 12.00 Z',
      fill: 'url(#gicon-milestone-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.40 8.00 Q 3.40 6.40 5.00 6.40 L 16.20 6.40 Q 17.20 6.40 17.91 7.11 L 19.95 9.15 Q 20.80 10.00 19.95 10.85 L 17.91 12.89 Q 17.20 13.60 16.20 13.60 L 5.00 13.60 Q 3.40 13.60 3.40 12.00 Z M 4.15 11.77 Q 4.15 12.85 5.23 12.85 L 16.41 12.85 Q 16.89 12.85 17.23 12.51 L 19.26 10.48 Q 19.74 10.00 19.26 9.52 L 17.23 7.49 Q 16.89 7.15 16.41 7.15 L 5.23 7.15 Q 4.15 7.15 4.15 8.23 Z',
      fill: 'url(#gicon-milestone-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.95 9.25 L 13.85 9.25 A 0.75 0.75 0 0 1 14.60 10.00 L 14.60 10.00 A 0.75 0.75 0 0 1 13.85 10.75 L 6.95 10.75 A 0.75 0.75 0 0 1 6.20 10.00 L 6.20 10.00 A 0.75 0.75 0 0 1 6.95 9.25 Z',
      fill: 'url(#gicon-milestone-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
