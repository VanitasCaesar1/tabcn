import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'skip-forward',
  name: 'Skip forward',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-skip-forward-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-skip-forward-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 6.70 Q 4.40 4.60 6.23 5.64 L 15.57 10.96 Q 17.40 12.00 15.57 13.04 L 6.23 18.36 Q 4.40 19.40 4.40 17.30 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-skip-forward-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 6.70 Q 4.40 4.60 6.23 5.64 L 15.57 10.96 Q 17.40 12.00 15.57 13.04 L 6.23 18.36 Q 4.40 19.40 4.40 17.30 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skip-forward-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 19.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skip-forward-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skip-forward-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 13.78,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-skip-forward-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.20 4.50 L 19.20 4.50 A 1.60 1.60 0 0 1 20.80 6.10 L 20.80 17.90 A 1.60 1.60 0 0 1 19.20 19.50 L 19.20 19.50 A 1.60 1.60 0 0 1 17.60 17.90 L 17.60 6.10 A 1.60 1.60 0 0 1 19.20 4.50 Z M 2.80 8.00 Q 2.80 6.20 4.36 7.10 L 11.24 11.10 Q 12.80 12.00 11.24 12.90 L 4.36 16.90 Q 2.80 17.80 2.80 16.00 Z',
          fill: 'url(#gicon-skip-forward-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-skip-forward-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-skip-forward-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.20 4.50 L 19.20 4.50 A 1.60 1.60 0 0 1 20.80 6.10 L 20.80 17.90 A 1.60 1.60 0 0 1 19.20 19.50 L 19.20 19.50 A 1.60 1.60 0 0 1 17.60 17.90 L 17.60 6.10 A 1.60 1.60 0 0 1 19.20 4.50 Z M 2.80 8.00 Q 2.80 6.20 4.36 7.10 L 11.24 11.10 Q 12.80 12.00 11.24 12.90 L 4.36 16.90 Q 2.80 17.80 2.80 16.00 Z',
              fill: 'url(#gicon-skip-forward-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 6.70 Q 4.40 4.60 6.23 5.64 L 15.57 10.96 Q 17.40 12.00 15.57 13.04 L 6.23 18.36 Q 4.40 19.40 4.40 17.30 Z',
      fill: 'url(#gicon-skip-forward-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 6.70 Q 4.40 4.60 6.23 5.64 L 15.57 10.96 Q 17.40 12.00 15.57 13.04 L 6.23 18.36 Q 4.40 19.40 4.40 17.30 Z M 5.15 16.54 Q 5.15 18.11 6.52 17.33 L 14.52 12.78 Q 15.88 12.00 14.52 11.22 L 6.52 6.67 Q 5.15 5.89 5.15 7.46 Z',
      fill: 'url(#gicon-skip-forward-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
