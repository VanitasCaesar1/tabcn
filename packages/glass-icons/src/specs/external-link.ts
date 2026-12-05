import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'external-link',
  name: 'External link',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-external-link-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-external-link-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.10 6.20 L 14.10 6.20 A 3.50 3.50 0 0 1 17.60 9.70 L 17.60 17.70 A 3.50 3.50 0 0 1 14.10 21.20 L 6.10 21.20 A 3.50 3.50 0 0 1 2.60 17.70 L 2.60 9.70 A 3.50 3.50 0 0 1 6.10 6.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-external-link-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.10 6.20 L 14.10 6.20 A 3.50 3.50 0 0 1 17.60 9.70 L 17.60 17.70 A 3.50 3.50 0 0 1 14.10 21.20 L 6.10 21.20 A 3.50 3.50 0 0 1 2.60 17.70 L 2.60 9.70 A 3.50 3.50 0 0 1 6.10 6.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-external-link-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.74 13.74 Q 12.45 14.45 13.16 13.74 L 19.34 7.56 Q 19.66 7.24 19.97 7.56 L 20.65 8.23 Q 21.18 8.76 21.23 8.02 L 21.55 3.15 Q 21.60 2.40 20.85 2.45 L 15.98 2.77 Q 15.24 2.82 15.77 3.35 L 16.44 4.03 Q 16.76 4.34 16.44 4.66 L 10.26 10.84 Q 9.55 11.55 10.26 12.26 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-external-link-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-external-link-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-external-link-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 15.5,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-external-link-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-external-link-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-external-link-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 7.90 4.60 L 15.70 4.60 A 3.50 3.50 0 0 1 19.20 8.10 L 19.20 15.90 A 3.50 3.50 0 0 1 15.70 19.40 L 7.90 19.40 A 3.50 3.50 0 0 1 4.40 15.90 L 4.40 8.10 A 3.50 3.50 0 0 1 7.90 4.60 Z',
              fill: 'url(#gicon-external-link-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-external-link-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-external-link-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 7.90 4.60 L 15.70 4.60 A 3.50 3.50 0 0 1 19.20 8.10 L 19.20 15.90 A 3.50 3.50 0 0 1 15.70 19.40 L 7.90 19.40 A 3.50 3.50 0 0 1 4.40 15.90 L 4.40 8.10 A 3.50 3.50 0 0 1 7.90 4.60 Z',
                  fill: 'url(#gicon-external-link-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 6.10 6.20 L 14.10 6.20 A 3.50 3.50 0 0 1 17.60 9.70 L 17.60 17.70 A 3.50 3.50 0 0 1 14.10 21.20 L 6.10 21.20 A 3.50 3.50 0 0 1 2.60 17.70 L 2.60 9.70 A 3.50 3.50 0 0 1 6.10 6.20 Z',
          fill: 'url(#gicon-external-link-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 6.10 6.20 L 14.10 6.20 A 3.50 3.50 0 0 1 17.60 9.70 L 17.60 17.70 A 3.50 3.50 0 0 1 14.10 21.20 L 6.10 21.20 A 3.50 3.50 0 0 1 2.60 17.70 L 2.60 9.70 A 3.50 3.50 0 0 1 6.10 6.20 Z M 6.10 6.95 A 2.75 2.75 0 0 0 3.35 9.70 L 3.35 17.70 A 2.75 2.75 0 0 0 6.10 20.45 L 14.10 20.45 A 2.75 2.75 0 0 0 16.85 17.70 L 16.85 9.70 A 2.75 2.75 0 0 0 14.10 6.95 Z',
          fill: 'url(#gicon-external-link-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.64 12.64 Q 12.35 13.35 13.06 12.64 L 18.70 7.00 Q 19.02 6.68 19.34 7.00 L 20.01 7.67 Q 20.54 8.20 20.61 7.45 L 20.93 3.75 Q 21.00 3.00 20.25 3.07 L 16.55 3.39 Q 15.80 3.46 16.33 3.99 L 17.00 4.66 Q 17.32 4.98 17.00 5.30 L 11.36 10.94 Q 10.65 11.65 11.36 12.36 Z',
      fill: 'url(#gicon-external-link-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
