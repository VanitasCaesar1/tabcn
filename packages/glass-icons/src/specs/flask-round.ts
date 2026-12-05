import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'flask-round',
  name: 'Flask round',
  category: 'Science',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-flask-round-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-flask-round-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 14.20 A 7.00 7.00 0 1 1 19.00 14.20 A 7.00 7.00 0 1 1 5.00 14.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-flask-round-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 14.20 A 7.00 7.00 0 1 1 19.00 14.20 A 7.00 7.00 0 1 1 5.00 14.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-round-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-round-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-round-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 15.88,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-round-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.8,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-flask-round-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.10 2.40 L 14.90 2.40 A 1.10 1.10 0 0 1 16.00 3.50 L 16.00 3.50 A 1.10 1.10 0 0 1 14.90 4.60 L 9.10 4.60 A 1.10 1.10 0 0 1 8.00 3.50 L 8.00 3.50 A 1.10 1.10 0 0 1 9.10 2.40 Z M 10.80 3.80 L 13.20 3.80 A 1.20 1.20 0 0 1 14.40 5.00 L 14.40 8.20 A 1.20 1.20 0 0 1 13.20 9.40 L 10.80 9.40 A 1.20 1.20 0 0 1 9.60 8.20 L 9.60 5.00 A 1.20 1.20 0 0 1 10.80 3.80 Z M 5.60 14.80 A 7.00 7.00 0 1 1 19.60 14.80 A 7.00 7.00 0 1 1 5.60 14.80 Z',
          fill: 'url(#gicon-flask-round-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flask-round-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-flask-round-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.10 2.40 L 14.90 2.40 A 1.10 1.10 0 0 1 16.00 3.50 L 16.00 3.50 A 1.10 1.10 0 0 1 14.90 4.60 L 9.10 4.60 A 1.10 1.10 0 0 1 8.00 3.50 L 8.00 3.50 A 1.10 1.10 0 0 1 9.10 2.40 Z M 10.80 3.80 L 13.20 3.80 A 1.20 1.20 0 0 1 14.40 5.00 L 14.40 8.20 A 1.20 1.20 0 0 1 13.20 9.40 L 10.80 9.40 A 1.20 1.20 0 0 1 9.60 8.20 L 9.60 5.00 A 1.20 1.20 0 0 1 10.80 3.80 Z M 5.60 14.80 A 7.00 7.00 0 1 1 19.60 14.80 A 7.00 7.00 0 1 1 5.60 14.80 Z',
              fill: 'url(#gicon-flask-round-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 14.20 A 7.00 7.00 0 1 1 19.00 14.20 A 7.00 7.00 0 1 1 5.00 14.20 Z',
      fill: 'url(#gicon-flask-round-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 14.20 A 7.00 7.00 0 1 1 19.00 14.20 A 7.00 7.00 0 1 1 5.00 14.20 Z M 5.75 14.20 A 6.25 6.25 0 1 0 18.25 14.20 A 6.25 6.25 0 1 0 5.75 14.20 Z',
      fill: 'url(#gicon-flask-round-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.07 15.66 Q 6.80 14.80 7.70 14.80 L 16.30 14.80 Q 17.20 14.80 16.93 15.66 L 16.54 16.89 Q 16.00 18.60 14.20 19.05 L 13.80 19.15 Q 12.00 19.60 10.20 19.15 L 9.80 19.05 Q 8.00 18.60 7.46 16.89 Z',
      fill: 'url(#gicon-flask-round-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
