import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'briefcase-business',
  name: 'Briefcase business',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-briefcase-business-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-briefcase-business-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 7.40 L 18.40 7.40 A 2.00 2.00 0 0 1 20.40 9.40 L 20.40 12.20 A 2.00 2.00 0 0 1 18.40 14.20 L 5.60 14.20 A 2.00 2.00 0 0 1 3.60 12.20 L 3.60 9.40 A 2.00 2.00 0 0 1 5.60 7.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-briefcase-business-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 7.40 L 18.40 7.40 A 2.00 2.00 0 0 1 20.40 9.40 L 20.40 12.20 A 2.00 2.00 0 0 1 18.40 14.20 L 5.60 14.20 A 2.00 2.00 0 0 1 3.60 12.20 L 3.60 9.40 A 2.00 2.00 0 0 1 5.60 7.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-business-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-business-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-business-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 11.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-business-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.2,
      x2: 0,
      y2: 15.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-briefcase-business-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.00 2.60 L 14.00 2.60 A 1.80 1.80 0 0 1 15.80 4.40 L 15.80 5.80 A 1.80 1.80 0 0 1 14.00 7.60 L 10.00 7.60 A 1.80 1.80 0 0 1 8.20 5.80 L 8.20 4.40 A 1.80 1.80 0 0 1 10.00 2.60 Z M 5.80 6.20 L 18.20 6.20 A 3.40 3.40 0 0 1 21.60 9.60 L 21.60 17.60 A 3.40 3.40 0 0 1 18.20 21.00 L 5.80 21.00 A 3.40 3.40 0 0 1 2.40 17.60 L 2.40 9.60 A 3.40 3.40 0 0 1 5.80 6.20 Z',
          fill: 'url(#gicon-briefcase-business-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-briefcase-business-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-briefcase-business-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.00 2.60 L 14.00 2.60 A 1.80 1.80 0 0 1 15.80 4.40 L 15.80 5.80 A 1.80 1.80 0 0 1 14.00 7.60 L 10.00 7.60 A 1.80 1.80 0 0 1 8.20 5.80 L 8.20 4.40 A 1.80 1.80 0 0 1 10.00 2.60 Z M 5.80 6.20 L 18.20 6.20 A 3.40 3.40 0 0 1 21.60 9.60 L 21.60 17.60 A 3.40 3.40 0 0 1 18.20 21.00 L 5.80 21.00 A 3.40 3.40 0 0 1 2.40 17.60 L 2.40 9.60 A 3.40 3.40 0 0 1 5.80 6.20 Z',
              fill: 'url(#gicon-briefcase-business-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 7.40 L 18.40 7.40 A 2.00 2.00 0 0 1 20.40 9.40 L 20.40 12.20 A 2.00 2.00 0 0 1 18.40 14.20 L 5.60 14.20 A 2.00 2.00 0 0 1 3.60 12.20 L 3.60 9.40 A 2.00 2.00 0 0 1 5.60 7.40 Z',
      fill: 'url(#gicon-briefcase-business-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 7.40 L 18.40 7.40 A 2.00 2.00 0 0 1 20.40 9.40 L 20.40 12.20 A 2.00 2.00 0 0 1 18.40 14.20 L 5.60 14.20 A 2.00 2.00 0 0 1 3.60 12.20 L 3.60 9.40 A 2.00 2.00 0 0 1 5.60 7.40 Z M 5.60 8.15 A 1.25 1.25 0 0 0 4.35 9.40 L 4.35 12.20 A 1.25 1.25 0 0 0 5.60 13.45 L 18.40 13.45 A 1.25 1.25 0 0 0 19.65 12.20 L 19.65 9.40 A 1.25 1.25 0 0 0 18.40 8.15 Z',
      fill: 'url(#gicon-briefcase-business-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.60 12.20 L 12.40 12.20 A 1.10 1.10 0 0 1 13.50 13.30 L 13.50 14.50 A 1.10 1.10 0 0 1 12.40 15.60 L 11.60 15.60 A 1.10 1.10 0 0 1 10.50 14.50 L 10.50 13.30 A 1.10 1.10 0 0 1 11.60 12.20 Z',
      fill: 'url(#gicon-briefcase-business-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
