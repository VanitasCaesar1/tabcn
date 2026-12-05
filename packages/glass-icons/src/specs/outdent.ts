import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'outdent',
  name: 'Outdent',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-outdent-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-outdent-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.70 10.90 L 19.70 10.90 A 1.10 1.10 0 0 1 20.80 12.00 L 20.80 12.00 A 1.10 1.10 0 0 1 19.70 13.10 L 11.70 13.10 A 1.10 1.10 0 0 1 10.60 12.00 L 10.60 12.00 A 1.10 1.10 0 0 1 11.70 10.90 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-outdent-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.70 10.90 L 19.70 10.90 A 1.10 1.10 0 0 1 20.80 12.00 L 20.80 12.00 A 1.10 1.10 0 0 1 19.70 13.10 L 11.70 13.10 A 1.10 1.10 0 0 1 10.60 12.00 L 10.60 12.00 A 1.10 1.10 0 0 1 11.70 10.90 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-outdent-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-outdent-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-outdent-glass-b2',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 13.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-outdent-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.9,
      x2: 0,
      y2: 13.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-outdent-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.9,
      x2: 0,
      y2: 12.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-outdent-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.60 9.00 Q 7.60 8.20 6.96 8.68 L 3.24 11.52 Q 2.60 12.00 3.24 12.48 L 6.96 15.32 Q 7.60 15.80 7.60 15.00 Z',
          fill: 'url(#gicon-outdent-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-outdent-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.70 5.40 L 20.10 5.40 A 1.10 1.10 0 0 1 21.20 6.50 L 21.20 6.50 A 1.10 1.10 0 0 1 20.10 7.60 L 11.70 7.60 A 1.10 1.10 0 0 1 10.60 6.50 L 10.60 6.50 A 1.10 1.10 0 0 1 11.70 5.40 Z M 11.70 16.40 L 20.10 16.40 A 1.10 1.10 0 0 1 21.20 17.50 L 21.20 17.50 A 1.10 1.10 0 0 1 20.10 18.60 L 11.70 18.60 A 1.10 1.10 0 0 1 10.60 17.50 L 10.60 17.50 A 1.10 1.10 0 0 1 11.70 16.40 Z',
          fill: 'url(#gicon-outdent-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-outdent-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.30 11.60 L 19.70 11.60 A 1.10 1.10 0 0 1 20.80 12.70 L 20.80 12.70 A 1.10 1.10 0 0 1 19.70 13.80 L 12.30 13.80 A 1.10 1.10 0 0 1 11.20 12.70 L 11.20 12.70 A 1.10 1.10 0 0 1 12.30 11.60 Z',
          fill: 'url(#gicon-outdent-glass-b2)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-outdent-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-outdent-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.60 9.00 Q 7.60 8.20 6.96 8.68 L 3.24 11.52 Q 2.60 12.00 3.24 12.48 L 6.96 15.32 Q 7.60 15.80 7.60 15.00 Z',
              fill: 'url(#gicon-outdent-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 11.70 5.40 L 20.10 5.40 A 1.10 1.10 0 0 1 21.20 6.50 L 21.20 6.50 A 1.10 1.10 0 0 1 20.10 7.60 L 11.70 7.60 A 1.10 1.10 0 0 1 10.60 6.50 L 10.60 6.50 A 1.10 1.10 0 0 1 11.70 5.40 Z M 11.70 16.40 L 20.10 16.40 A 1.10 1.10 0 0 1 21.20 17.50 L 21.20 17.50 A 1.10 1.10 0 0 1 20.10 18.60 L 11.70 18.60 A 1.10 1.10 0 0 1 10.60 17.50 L 10.60 17.50 A 1.10 1.10 0 0 1 11.70 16.40 Z',
              fill: 'url(#gicon-outdent-glass-b1)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 12.30 11.60 L 19.70 11.60 A 1.10 1.10 0 0 1 20.80 12.70 L 20.80 12.70 A 1.10 1.10 0 0 1 19.70 13.80 L 12.30 13.80 A 1.10 1.10 0 0 1 11.20 12.70 L 11.20 12.70 A 1.10 1.10 0 0 1 12.30 11.60 Z',
              fill: 'url(#gicon-outdent-glass-b2)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.70 10.90 L 19.70 10.90 A 1.10 1.10 0 0 1 20.80 12.00 L 20.80 12.00 A 1.10 1.10 0 0 1 19.70 13.10 L 11.70 13.10 A 1.10 1.10 0 0 1 10.60 12.00 L 10.60 12.00 A 1.10 1.10 0 0 1 11.70 10.90 Z',
      fill: 'url(#gicon-outdent-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.70 10.90 L 19.70 10.90 A 1.10 1.10 0 0 1 20.80 12.00 L 20.80 12.00 A 1.10 1.10 0 0 1 19.70 13.10 L 11.70 13.10 A 1.10 1.10 0 0 1 10.60 12.00 L 10.60 12.00 A 1.10 1.10 0 0 1 11.70 10.90 Z M 11.70 11.65 A 0.35 0.35 0 0 0 11.35 12.00 L 11.35 12.00 A 0.35 0.35 0 0 0 11.70 12.35 L 19.70 12.35 A 0.35 0.35 0 0 0 20.05 12.00 L 20.05 12.00 A 0.35 0.35 0 0 0 19.70 11.65 Z',
      fill: 'url(#gicon-outdent-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
