import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'eclipse',
  name: 'Eclipse',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-eclipse-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-eclipse-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 10.60 A 8.20 8.20 0 1 1 18.80 10.60 A 8.20 8.20 0 1 1 2.40 10.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-eclipse-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 10.60 A 8.20 8.20 0 1 1 18.80 10.60 A 8.20 8.20 0 1 1 2.40 10.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eclipse-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.1,
      x2: 0,
      y2: 19.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eclipse-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eclipse-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 12.57,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eclipse-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-eclipse-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.00 11.30 A 8.20 8.20 0 1 1 19.40 11.30 A 8.20 8.20 0 1 1 3.00 11.30 Z',
          fill: 'url(#gicon-eclipse-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-eclipse-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-eclipse-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.00 11.30 A 8.20 8.20 0 1 1 19.40 11.30 A 8.20 8.20 0 1 1 3.00 11.30 Z',
              fill: 'url(#gicon-eclipse-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 10.60 A 8.20 8.20 0 1 1 18.80 10.60 A 8.20 8.20 0 1 1 2.40 10.60 Z',
      fill: 'url(#gicon-eclipse-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.40 10.60 A 8.20 8.20 0 1 1 18.80 10.60 A 8.20 8.20 0 1 1 2.40 10.60 Z M 3.15 10.60 A 7.45 7.45 0 1 0 18.05 10.60 A 7.45 7.45 0 1 0 3.15 10.60 Z',
      fill: 'url(#gicon-eclipse-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 13.80 A 6.80 6.80 0 1 1 21.00 13.80 A 6.80 6.80 0 1 1 7.40 13.80 Z',
      fill: 'url(#gicon-eclipse-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
