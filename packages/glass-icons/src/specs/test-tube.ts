import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'test-tube',
  name: 'Test tube',
  category: 'Science',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-test-tube-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-test-tube-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.99 19.39 L 18.39 9.99 A 3.10 3.10 0 0 0 14.01 5.61 L 4.61 15.01 A 3.10 3.10 0 0 0 8.99 19.39 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-test-tube-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.99 19.39 L 18.39 9.99 A 3.10 3.10 0 0 0 14.01 5.61 L 4.61 15.01 A 3.10 3.10 0 0 0 8.99 19.39 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-test-tube-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-test-tube-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.7,
      x2: 0,
      y2: 20.3,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-test-tube-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.7,
      x2: 0,
      y2: 14.37,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-test-tube-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-test-tube-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.25 5.35 L 17.85 10.95 A 1.35 1.35 0 0 0 19.75 9.05 L 14.15 3.45 A 1.35 1.35 0 0 0 12.25 5.35 Z M 9.64 20.04 L 19.04 10.64 A 3.10 3.10 0 0 0 14.66 6.26 L 5.26 15.66 A 3.10 3.10 0 0 0 9.64 20.04 Z',
          fill: 'url(#gicon-test-tube-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-test-tube-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-test-tube-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.25 5.35 L 17.85 10.95 A 1.35 1.35 0 0 0 19.75 9.05 L 14.15 3.45 A 1.35 1.35 0 0 0 12.25 5.35 Z M 9.64 20.04 L 19.04 10.64 A 3.10 3.10 0 0 0 14.66 6.26 L 5.26 15.66 A 3.10 3.10 0 0 0 9.64 20.04 Z',
              fill: 'url(#gicon-test-tube-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.99 19.39 L 18.39 9.99 A 3.10 3.10 0 0 0 14.01 5.61 L 4.61 15.01 A 3.10 3.10 0 0 0 8.99 19.39 Z',
      fill: 'url(#gicon-test-tube-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.99 19.39 L 18.39 9.99 A 3.10 3.10 0 0 0 14.01 5.61 L 4.61 15.01 A 3.10 3.10 0 0 0 8.99 19.39 Z M 8.46 18.86 A 2.35 2.35 0 0 1 5.14 15.54 L 14.54 6.14 A 2.35 2.35 0 0 1 17.86 9.46 Z',
      fill: 'url(#gicon-test-tube-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.93 18.33 L 12.53 13.73 A 1.60 1.60 0 0 0 10.27 11.47 L 5.67 16.07 A 1.60 1.60 0 0 0 7.93 18.33 Z',
      fill: 'url(#gicon-test-tube-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
