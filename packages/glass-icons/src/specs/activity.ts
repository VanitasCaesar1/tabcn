import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'activity',
  name: 'Activity',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-activity-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-activity-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 4.40 L 15.40 4.40 A 4.20 4.20 0 0 1 19.60 8.60 L 19.60 17.40 A 4.20 4.20 0 0 1 15.40 21.60 L 6.60 21.60 A 4.20 4.20 0 0 1 2.40 17.40 L 2.40 8.60 A 4.20 4.20 0 0 1 6.60 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-activity-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 4.40 L 15.40 4.40 A 4.20 4.20 0 0 1 19.60 8.60 L 19.60 17.40 A 4.20 4.20 0 0 1 15.40 21.60 L 6.60 21.60 A 4.20 4.20 0 0 1 2.40 17.40 L 2.40 8.60 A 4.20 4.20 0 0 1 6.60 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-activity-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-activity-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-activity-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 15.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-activity-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-activity-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.60 2.40 L 17.40 2.40 A 4.20 4.20 0 0 1 21.60 6.60 L 21.60 15.40 A 4.20 4.20 0 0 1 17.40 19.60 L 8.60 19.60 A 4.20 4.20 0 0 1 4.40 15.40 L 4.40 6.60 A 4.20 4.20 0 0 1 8.60 2.40 Z',
          fill: 'url(#gicon-activity-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-activity-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-activity-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.60 2.40 L 17.40 2.40 A 4.20 4.20 0 0 1 21.60 6.60 L 21.60 15.40 A 4.20 4.20 0 0 1 17.40 19.60 L 8.60 19.60 A 4.20 4.20 0 0 1 4.40 15.40 L 4.40 6.60 A 4.20 4.20 0 0 1 8.60 2.40 Z',
              fill: 'url(#gicon-activity-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 4.40 L 15.40 4.40 A 4.20 4.20 0 0 1 19.60 8.60 L 19.60 17.40 A 4.20 4.20 0 0 1 15.40 21.60 L 6.60 21.60 A 4.20 4.20 0 0 1 2.40 17.40 L 2.40 8.60 A 4.20 4.20 0 0 1 6.60 4.40 Z',
      fill: 'url(#gicon-activity-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 4.40 L 15.40 4.40 A 4.20 4.20 0 0 1 19.60 8.60 L 19.60 17.40 A 4.20 4.20 0 0 1 15.40 21.60 L 6.60 21.60 A 4.20 4.20 0 0 1 2.40 17.40 L 2.40 8.60 A 4.20 4.20 0 0 1 6.60 4.40 Z M 6.60 5.15 A 3.45 3.45 0 0 0 3.15 8.60 L 3.15 17.40 A 3.45 3.45 0 0 0 6.60 20.85 L 15.40 20.85 A 3.45 3.45 0 0 0 18.85 17.40 L 18.85 8.60 A 3.45 3.45 0 0 0 15.40 5.15 Z',
      fill: 'url(#gicon-activity-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.80 12.15 L 7.05 12.15 L 8.83 8.25 L 10.41 8.34 L 12.54 15.04 L 13.85 12.15 L 17.20 12.15 A 0.85 0.85 0 0 1 17.20 13.85 L 14.95 13.85 L 13.17 17.75 L 11.59 17.66 L 9.46 10.96 L 8.15 13.85 L 4.80 13.85 A 0.85 0.85 0 0 1 4.80 12.15 Z',
      fill: 'url(#gicon-activity-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
