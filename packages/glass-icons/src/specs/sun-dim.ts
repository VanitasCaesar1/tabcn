import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sun-dim',
  name: 'Sun dim',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-sun-dim-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-sun-dim-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.50 12.00 A 4.50 4.50 0 1 1 16.50 12.00 A 4.50 4.50 0 1 1 7.50 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-sun-dim-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.50 12.00 A 4.50 4.50 0 1 1 16.50 12.00 A 4.50 4.50 0 1 1 7.50 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sun-dim-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.05,
      x2: 0,
      y2: 20.95,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sun-dim-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sun-dim-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.5,
      x2: 0,
      y2: 16.5,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sun-dim-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.5,
      x2: 0,
      y2: 13.08,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-sun-dim-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.65 12.00 A 1.15 1.15 0 1 1 20.95 12.00 A 1.15 1.15 0 1 1 18.65 12.00 Z M 16.37 17.52 A 1.15 1.15 0 1 1 18.67 17.52 A 1.15 1.15 0 1 1 16.37 17.52 Z M 10.85 19.80 A 1.15 1.15 0 1 1 13.15 19.80 A 1.15 1.15 0 1 1 10.85 19.80 Z M 5.33 17.52 A 1.15 1.15 0 1 1 7.63 17.52 A 1.15 1.15 0 1 1 5.33 17.52 Z M 3.05 12.00 A 1.15 1.15 0 1 1 5.35 12.00 A 1.15 1.15 0 1 1 3.05 12.00 Z M 5.33 6.48 A 1.15 1.15 0 1 1 7.63 6.48 A 1.15 1.15 0 1 1 5.33 6.48 Z M 10.85 4.20 A 1.15 1.15 0 1 1 13.15 4.20 A 1.15 1.15 0 1 1 10.85 4.20 Z M 16.37 6.48 A 1.15 1.15 0 1 1 18.67 6.48 A 1.15 1.15 0 1 1 16.37 6.48 Z',
          fill: 'url(#gicon-sun-dim-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sun-dim-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.20 12.60 A 4.40 4.40 0 1 1 17.00 12.60 A 4.40 4.40 0 1 1 8.20 12.60 Z',
          fill: 'url(#gicon-sun-dim-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sun-dim-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-sun-dim-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 18.65 12.00 A 1.15 1.15 0 1 1 20.95 12.00 A 1.15 1.15 0 1 1 18.65 12.00 Z M 16.37 17.52 A 1.15 1.15 0 1 1 18.67 17.52 A 1.15 1.15 0 1 1 16.37 17.52 Z M 10.85 19.80 A 1.15 1.15 0 1 1 13.15 19.80 A 1.15 1.15 0 1 1 10.85 19.80 Z M 5.33 17.52 A 1.15 1.15 0 1 1 7.63 17.52 A 1.15 1.15 0 1 1 5.33 17.52 Z M 3.05 12.00 A 1.15 1.15 0 1 1 5.35 12.00 A 1.15 1.15 0 1 1 3.05 12.00 Z M 5.33 6.48 A 1.15 1.15 0 1 1 7.63 6.48 A 1.15 1.15 0 1 1 5.33 6.48 Z M 10.85 4.20 A 1.15 1.15 0 1 1 13.15 4.20 A 1.15 1.15 0 1 1 10.85 4.20 Z M 16.37 6.48 A 1.15 1.15 0 1 1 18.67 6.48 A 1.15 1.15 0 1 1 16.37 6.48 Z',
              fill: 'url(#gicon-sun-dim-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 8.20 12.60 A 4.40 4.40 0 1 1 17.00 12.60 A 4.40 4.40 0 1 1 8.20 12.60 Z',
              fill: 'url(#gicon-sun-dim-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.50 12.00 A 4.50 4.50 0 1 1 16.50 12.00 A 4.50 4.50 0 1 1 7.50 12.00 Z',
      fill: 'url(#gicon-sun-dim-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.50 12.00 A 4.50 4.50 0 1 1 16.50 12.00 A 4.50 4.50 0 1 1 7.50 12.00 Z M 8.25 12.00 A 3.75 3.75 0 1 0 15.75 12.00 A 3.75 3.75 0 1 0 8.25 12.00 Z',
      fill: 'url(#gicon-sun-dim-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
