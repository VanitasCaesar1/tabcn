import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'zap-off',
  name: 'Zap off',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-zap-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-zap-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.43 3.59 Q 13.60 2.40 12.84 3.33 L 5.88 11.91 Q 5.00 13.00 6.40 13.00 L 10.70 13.00 Q 11.60 13.00 11.48 13.89 L 10.57 20.41 Q 10.40 21.60 11.16 20.67 L 18.12 12.09 Q 19.00 11.00 17.60 11.00 L 13.30 11.00 Q 12.40 11.00 12.52 10.11 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-zap-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.43 3.59 Q 13.60 2.40 12.84 3.33 L 5.88 11.91 Q 5.00 13.00 6.40 13.00 L 10.70 13.00 Q 11.60 13.00 11.48 13.89 L 10.57 20.41 Q 10.40 21.60 11.16 20.67 L 18.12 12.09 Q 19.00 11.00 17.60 11.00 L 13.30 11.00 Q 12.40 11.00 12.52 10.11 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-zap-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.61 1.59 L 22.21 19.19 A 2.00 2.00 0 0 1 19.39 22.01 L 1.79 4.41 A 2.00 2.00 0 0 1 4.61 1.59 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zap-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.1,
      x2: 0,
      y2: 22.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zap-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zap-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 14.3,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-zap-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-zap-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-zap-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 14.03 4.29 Q 14.20 3.10 13.44 4.03 L 6.48 12.61 Q 5.60 13.70 7.00 13.70 L 11.30 13.70 Q 12.20 13.70 12.08 14.59 L 11.17 21.11 Q 11.00 22.30 11.76 21.37 L 18.72 12.79 Q 19.60 11.70 18.20 11.70 L 13.90 11.70 Q 13.00 11.70 13.12 10.81 Z',
              fill: 'url(#gicon-zap-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-zap-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-zap-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 14.03 4.29 Q 14.20 3.10 13.44 4.03 L 6.48 12.61 Q 5.60 13.70 7.00 13.70 L 11.30 13.70 Q 12.20 13.70 12.08 14.59 L 11.17 21.11 Q 11.00 22.30 11.76 21.37 L 18.72 12.79 Q 19.60 11.70 18.20 11.70 L 13.90 11.70 Q 13.00 11.70 13.12 10.81 Z',
                  fill: 'url(#gicon-zap-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 13.43 3.59 Q 13.60 2.40 12.84 3.33 L 5.88 11.91 Q 5.00 13.00 6.40 13.00 L 10.70 13.00 Q 11.60 13.00 11.48 13.89 L 10.57 20.41 Q 10.40 21.60 11.16 20.67 L 18.12 12.09 Q 19.00 11.00 17.60 11.00 L 13.30 11.00 Q 12.40 11.00 12.52 10.11 Z',
          fill: 'url(#gicon-zap-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 13.43 3.59 Q 13.60 2.40 12.84 3.33 L 5.88 11.91 Q 5.00 13.00 6.40 13.00 L 10.70 13.00 Q 11.60 13.00 11.48 13.89 L 10.57 20.41 Q 10.40 21.60 11.16 20.67 L 18.12 12.09 Q 19.00 11.00 17.60 11.00 L 13.30 11.00 Q 12.40 11.00 12.52 10.11 Z M 11.60 11.38 Q 11.54 11.75 11.91 11.75 L 16.55 11.75 Q 17.43 11.75 16.88 12.44 L 11.78 18.87 Q 11.36 19.40 11.46 18.73 L 12.40 12.62 Q 12.46 12.25 12.09 12.25 L 7.45 12.25 Q 6.57 12.25 7.12 11.56 L 12.22 5.13 Q 12.64 4.60 12.54 5.27 Z',
          fill: 'url(#gicon-zap-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.49 2.91 L 20.89 19.31 A 0.98 0.98 0 0 1 19.51 20.69 L 3.11 4.29 A 0.98 0.98 0 0 1 4.49 2.91 Z',
      fill: 'url(#gicon-zap-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
