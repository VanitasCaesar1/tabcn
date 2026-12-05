import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tablet',
  name: 'Tablet',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tablet-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tablet-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.60 3.80 L 16.40 3.80 A 2.20 2.20 0 0 1 18.60 6.00 L 18.60 14.40 A 2.20 2.20 0 0 1 16.40 16.60 L 7.60 16.60 A 2.20 2.20 0 0 1 5.40 14.40 L 5.40 6.00 A 2.20 2.20 0 0 1 7.60 3.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tablet-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.60 3.80 L 16.40 3.80 A 2.20 2.20 0 0 1 18.60 6.00 L 18.60 14.40 A 2.20 2.20 0 0 1 16.40 16.60 L 7.60 16.60 A 2.20 2.20 0 0 1 5.40 14.40 L 5.40 6.00 A 2.20 2.20 0 0 1 7.60 3.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 16.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 11.74,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 17.8,
      x2: 0,
      y2: 19.3,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tablet-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 2.00 L 16.80 2.00 A 3.60 3.60 0 0 1 20.40 5.60 L 20.40 18.40 A 3.60 3.60 0 0 1 16.80 22.00 L 7.20 22.00 A 3.60 3.60 0 0 1 3.60 18.40 L 3.60 5.60 A 3.60 3.60 0 0 1 7.20 2.00 Z',
          fill: 'url(#gicon-tablet-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tablet-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tablet-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 2.00 L 16.80 2.00 A 3.60 3.60 0 0 1 20.40 5.60 L 20.40 18.40 A 3.60 3.60 0 0 1 16.80 22.00 L 7.20 22.00 A 3.60 3.60 0 0 1 3.60 18.40 L 3.60 5.60 A 3.60 3.60 0 0 1 7.20 2.00 Z',
              fill: 'url(#gicon-tablet-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.60 3.80 L 16.40 3.80 A 2.20 2.20 0 0 1 18.60 6.00 L 18.60 14.40 A 2.20 2.20 0 0 1 16.40 16.60 L 7.60 16.60 A 2.20 2.20 0 0 1 5.40 14.40 L 5.40 6.00 A 2.20 2.20 0 0 1 7.60 3.80 Z',
      fill: 'url(#gicon-tablet-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 3.80 L 16.40 3.80 A 2.20 2.20 0 0 1 18.60 6.00 L 18.60 14.40 A 2.20 2.20 0 0 1 16.40 16.60 L 7.60 16.60 A 2.20 2.20 0 0 1 5.40 14.40 L 5.40 6.00 A 2.20 2.20 0 0 1 7.60 3.80 Z M 7.60 4.55 A 1.45 1.45 0 0 0 6.15 6.00 L 6.15 14.40 A 1.45 1.45 0 0 0 7.60 15.85 L 16.40 15.85 A 1.45 1.45 0 0 0 17.85 14.40 L 17.85 6.00 A 1.45 1.45 0 0 0 16.40 4.55 Z',
      fill: 'url(#gicon-tablet-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.35 17.80 L 13.65 17.80 A 0.75 0.75 0 0 1 14.40 18.55 L 14.40 18.55 A 0.75 0.75 0 0 1 13.65 19.30 L 10.35 19.30 A 0.75 0.75 0 0 1 9.60 18.55 L 9.60 18.55 A 0.75 0.75 0 0 1 10.35 17.80 Z',
      fill: 'url(#gicon-tablet-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
