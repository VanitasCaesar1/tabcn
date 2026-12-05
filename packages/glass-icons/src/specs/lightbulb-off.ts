import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'lightbulb-off',
  name: 'Lightbulb off',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-lightbulb-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-lightbulb-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.38 2.96 Q 12.00 2.60 13.62 2.96 L 13.98 3.04 Q 15.60 3.40 16.77 4.66 L 17.03 4.94 Q 18.20 6.20 18.29 8.00 L 18.31 8.40 Q 18.40 10.20 17.37 11.91 L 16.72 13.00 Q 16.00 14.20 15.73 15.55 L 15.62 16.12 Q 15.40 17.20 14.30 17.20 L 9.70 17.20 Q 8.60 17.20 8.38 16.12 L 8.27 15.55 Q 8.00 14.20 7.28 13.00 L 6.63 11.91 Q 5.60 10.20 5.69 8.40 L 5.71 8.00 Q 5.80 6.20 6.97 4.94 L 7.23 4.66 Q 8.40 3.40 10.02 3.04 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-lightbulb-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.38 2.96 Q 12.00 2.60 13.62 2.96 L 13.98 3.04 Q 15.60 3.40 16.77 4.66 L 17.03 4.94 Q 18.20 6.20 18.29 8.00 L 18.31 8.40 Q 18.40 10.20 17.37 11.91 L 16.72 13.00 Q 16.00 14.20 15.73 15.55 L 15.62 16.12 Q 15.40 17.20 14.30 17.20 L 9.70 17.20 Q 8.60 17.20 8.38 16.12 L 8.27 15.55 Q 8.00 14.20 7.28 13.00 L 6.63 11.91 Q 5.60 10.20 5.69 8.40 L 5.71 8.00 Q 5.80 6.20 6.97 4.94 L 7.23 4.66 Q 8.40 3.40 10.02 3.04 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-lightbulb-off-glass-cut',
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
      id: 'gicon-lightbulb-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.3,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lightbulb-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lightbulb-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 11.65,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lightbulb-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 17.6,
      x2: 0,
      y2: 18.9,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lightbulb-off-glass-fa0',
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
      mask: 'url(#gicon-lightbulb-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-lightbulb-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 10.60 16.80 L 13.40 16.80 A 1.60 1.60 0 0 1 15.00 18.40 L 15.00 19.60 A 1.60 1.60 0 0 1 13.40 21.20 L 10.60 21.20 A 1.60 1.60 0 0 1 9.00 19.60 L 9.00 18.40 A 1.60 1.60 0 0 1 10.60 16.80 Z M 10.98 3.66 Q 12.60 3.30 14.22 3.66 L 14.58 3.74 Q 16.20 4.10 17.37 5.36 L 17.63 5.64 Q 18.80 6.90 18.89 8.70 L 18.91 9.10 Q 19.00 10.90 17.97 12.61 L 17.32 13.70 Q 16.60 14.90 16.33 16.25 L 16.22 16.82 Q 16.00 17.90 14.90 17.90 L 10.30 17.90 Q 9.20 17.90 8.98 16.82 L 8.87 16.25 Q 8.60 14.90 7.88 13.70 L 7.23 12.61 Q 6.20 10.90 6.29 9.10 L 6.31 8.70 Q 6.40 6.90 7.57 5.64 L 7.83 5.36 Q 9.00 4.10 10.62 3.74 Z',
              fill: 'url(#gicon-lightbulb-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-lightbulb-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-lightbulb-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 10.60 16.80 L 13.40 16.80 A 1.60 1.60 0 0 1 15.00 18.40 L 15.00 19.60 A 1.60 1.60 0 0 1 13.40 21.20 L 10.60 21.20 A 1.60 1.60 0 0 1 9.00 19.60 L 9.00 18.40 A 1.60 1.60 0 0 1 10.60 16.80 Z M 10.98 3.66 Q 12.60 3.30 14.22 3.66 L 14.58 3.74 Q 16.20 4.10 17.37 5.36 L 17.63 5.64 Q 18.80 6.90 18.89 8.70 L 18.91 9.10 Q 19.00 10.90 17.97 12.61 L 17.32 13.70 Q 16.60 14.90 16.33 16.25 L 16.22 16.82 Q 16.00 17.90 14.90 17.90 L 10.30 17.90 Q 9.20 17.90 8.98 16.82 L 8.87 16.25 Q 8.60 14.90 7.88 13.70 L 7.23 12.61 Q 6.20 10.90 6.29 9.10 L 6.31 8.70 Q 6.40 6.90 7.57 5.64 L 7.83 5.36 Q 9.00 4.10 10.62 3.74 Z',
                  fill: 'url(#gicon-lightbulb-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 10.38 2.96 Q 12.00 2.60 13.62 2.96 L 13.98 3.04 Q 15.60 3.40 16.77 4.66 L 17.03 4.94 Q 18.20 6.20 18.29 8.00 L 18.31 8.40 Q 18.40 10.20 17.37 11.91 L 16.72 13.00 Q 16.00 14.20 15.73 15.55 L 15.62 16.12 Q 15.40 17.20 14.30 17.20 L 9.70 17.20 Q 8.60 17.20 8.38 16.12 L 8.27 15.55 Q 8.00 14.20 7.28 13.00 L 6.63 11.91 Q 5.60 10.20 5.69 8.40 L 5.71 8.00 Q 5.80 6.20 6.97 4.94 L 7.23 4.66 Q 8.40 3.40 10.02 3.04 Z',
          fill: 'url(#gicon-lightbulb-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 10.38 2.96 Q 12.00 2.60 13.62 2.96 L 13.98 3.04 Q 15.60 3.40 16.77 4.66 L 17.03 4.94 Q 18.20 6.20 18.29 8.00 L 18.31 8.40 Q 18.40 10.20 17.37 11.91 L 16.72 13.00 Q 16.00 14.20 15.73 15.55 L 15.62 16.12 Q 15.40 17.20 14.30 17.20 L 9.70 17.20 Q 8.60 17.20 8.38 16.12 L 8.27 15.55 Q 8.00 14.20 7.28 13.00 L 6.63 11.91 Q 5.60 10.20 5.69 8.40 L 5.71 8.00 Q 5.80 6.20 6.97 4.94 L 7.23 4.66 Q 8.40 3.40 10.02 3.04 Z M 10.23 3.76 Q 8.79 4.08 7.78 5.17 L 7.55 5.42 Q 6.54 6.51 6.46 8.08 L 6.43 8.54 Q 6.36 10.01 7.12 11.27 L 8.26 13.18 Q 8.71 13.93 8.88 14.78 L 9.10 15.89 Q 9.21 16.45 9.79 16.45 L 14.21 16.45 Q 14.79 16.45 14.90 15.89 L 15.12 14.78 Q 15.29 13.93 15.74 13.18 L 16.88 11.27 Q 17.64 10.01 17.57 8.54 L 17.54 8.08 Q 17.46 6.51 16.45 5.42 L 16.22 5.17 Q 15.21 4.08 13.77 3.76 L 13.44 3.69 Q 12.00 3.37 10.56 3.69 Z',
          fill: 'url(#gicon-lightbulb-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 10.25 17.60 L 13.75 17.60 A 0.65 0.65 0 0 1 14.40 18.25 L 14.40 18.25 A 0.65 0.65 0 0 1 13.75 18.90 L 10.25 18.90 A 0.65 0.65 0 0 1 9.60 18.25 L 9.60 18.25 A 0.65 0.65 0 0 1 10.25 17.60 Z',
          fill: 'url(#gicon-lightbulb-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.49 2.91 L 20.89 19.31 A 0.98 0.98 0 0 1 19.51 20.69 L 3.11 4.29 A 0.98 0.98 0 0 1 4.49 2.91 Z',
      fill: 'url(#gicon-lightbulb-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
