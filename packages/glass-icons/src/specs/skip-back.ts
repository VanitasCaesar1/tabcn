import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'skip-back',
  name: 'Skip back',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-skip-back-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-skip-back-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 17.77 5.64 Q 19.60 4.60 19.60 6.70 L 19.60 17.30 Q 19.60 19.40 17.77 18.36 L 8.43 13.04 Q 6.60 12.00 8.43 10.96 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-skip-back-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 17.77 5.64 Q 19.60 4.60 19.60 6.70 L 19.60 17.30 Q 19.60 19.40 17.77 18.36 L 8.43 13.04 Q 6.60 12.00 8.43 10.96 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-skip-back-glass-b0',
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
      id: 'gicon-skip-back-glass-g0',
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
      id: 'gicon-skip-back-glass-r0',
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
      mask: 'url(#gicon-skip-back-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.80 4.50 L 4.80 4.50 A 1.60 1.60 0 0 1 6.40 6.10 L 6.40 17.90 A 1.60 1.60 0 0 1 4.80 19.50 L 4.80 19.50 A 1.60 1.60 0 0 1 3.20 17.90 L 3.20 6.10 A 1.60 1.60 0 0 1 4.80 4.50 Z M 19.64 7.10 Q 21.20 6.20 21.20 8.00 L 21.20 16.00 Q 21.20 17.80 19.64 16.90 L 12.76 12.90 Q 11.20 12.00 12.76 11.10 Z',
          fill: 'url(#gicon-skip-back-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-skip-back-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-skip-back-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.80 4.50 L 4.80 4.50 A 1.60 1.60 0 0 1 6.40 6.10 L 6.40 17.90 A 1.60 1.60 0 0 1 4.80 19.50 L 4.80 19.50 A 1.60 1.60 0 0 1 3.20 17.90 L 3.20 6.10 A 1.60 1.60 0 0 1 4.80 4.50 Z M 19.64 7.10 Q 21.20 6.20 21.20 8.00 L 21.20 16.00 Q 21.20 17.80 19.64 16.90 L 12.76 12.90 Q 11.20 12.00 12.76 11.10 Z',
              fill: 'url(#gicon-skip-back-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 17.77 5.64 Q 19.60 4.60 19.60 6.70 L 19.60 17.30 Q 19.60 19.40 17.77 18.36 L 8.43 13.04 Q 6.60 12.00 8.43 10.96 Z',
      fill: 'url(#gicon-skip-back-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.77 5.64 Q 19.60 4.60 19.60 6.70 L 19.60 17.30 Q 19.60 19.40 17.77 18.36 L 8.43 13.04 Q 6.60 12.00 8.43 10.96 Z M 9.48 11.22 Q 8.12 12.00 9.48 12.78 L 17.48 17.33 Q 18.85 18.11 18.85 16.54 L 18.85 7.46 Q 18.85 5.89 17.48 6.67 Z',
      fill: 'url(#gicon-skip-back-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
