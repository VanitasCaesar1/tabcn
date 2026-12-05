import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'remove-formatting',
  name: 'Remove formatting',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-remove-formatting-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-remove-formatting-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.17 5.47 Q 6.40 4.60 7.30 4.60 L 18.70 4.60 Q 19.60 4.60 19.37 5.47 L 19.03 6.73 Q 18.80 7.60 17.90 7.60 L 15.30 7.60 Q 14.40 7.60 14.16 8.47 L 11.44 18.33 Q 11.20 19.20 10.30 19.20 L 9.10 19.20 Q 8.20 19.20 8.44 18.33 L 11.16 8.47 Q 11.40 7.60 10.50 7.60 L 6.50 7.60 Q 5.60 7.60 5.83 6.73 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-remove-formatting-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.17 5.47 Q 6.40 4.60 7.30 4.60 L 18.70 4.60 Q 19.60 4.60 19.37 5.47 L 19.03 6.73 Q 18.80 7.60 17.90 7.60 L 15.30 7.60 Q 14.40 7.60 14.16 8.47 L 11.44 18.33 Q 11.20 19.20 10.30 19.20 L 9.10 19.20 Q 8.20 19.20 8.44 18.33 L 11.16 8.47 Q 11.40 7.60 10.50 7.60 L 6.50 7.60 Q 5.60 7.60 5.83 6.73 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-remove-formatting-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.89 4.51 L 19.49 22.11 A 1.85 1.85 0 0 0 22.11 19.49 L 4.51 1.89 A 1.85 1.85 0 0 0 1.89 4.51 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-remove-formatting-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-remove-formatting-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-remove-formatting-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 13.65,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-remove-formatting-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-remove-formatting-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-remove-formatting-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 6.92 6.27 Q 7.15 5.40 8.05 5.40 L 19.45 5.40 Q 20.35 5.40 20.12 6.27 L 19.78 7.53 Q 19.55 8.40 18.65 8.40 L 16.05 8.40 Q 15.15 8.40 14.91 9.27 L 12.19 19.13 Q 11.95 20.00 11.05 20.00 L 9.85 20.00 Q 8.95 20.00 9.19 19.13 L 11.91 9.27 Q 12.15 8.40 11.25 8.40 L 7.25 8.40 Q 6.35 8.40 6.58 7.53 Z',
              fill: 'url(#gicon-remove-formatting-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-remove-formatting-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-remove-formatting-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 6.92 6.27 Q 7.15 5.40 8.05 5.40 L 19.45 5.40 Q 20.35 5.40 20.12 6.27 L 19.78 7.53 Q 19.55 8.40 18.65 8.40 L 16.05 8.40 Q 15.15 8.40 14.91 9.27 L 12.19 19.13 Q 11.95 20.00 11.05 20.00 L 9.85 20.00 Q 8.95 20.00 9.19 19.13 L 11.91 9.27 Q 12.15 8.40 11.25 8.40 L 7.25 8.40 Q 6.35 8.40 6.58 7.53 Z',
                  fill: 'url(#gicon-remove-formatting-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 6.17 5.47 Q 6.40 4.60 7.30 4.60 L 18.70 4.60 Q 19.60 4.60 19.37 5.47 L 19.03 6.73 Q 18.80 7.60 17.90 7.60 L 15.30 7.60 Q 14.40 7.60 14.16 8.47 L 11.44 18.33 Q 11.20 19.20 10.30 19.20 L 9.10 19.20 Q 8.20 19.20 8.44 18.33 L 11.16 8.47 Q 11.40 7.60 10.50 7.60 L 6.50 7.60 Q 5.60 7.60 5.83 6.73 Z',
          fill: 'url(#gicon-remove-formatting-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 6.17 5.47 Q 6.40 4.60 7.30 4.60 L 18.70 4.60 Q 19.60 4.60 19.37 5.47 L 19.03 6.73 Q 18.80 7.60 17.90 7.60 L 15.30 7.60 Q 14.40 7.60 14.16 8.47 L 11.44 18.33 Q 11.20 19.20 10.30 19.20 L 9.10 19.20 Q 8.20 19.20 8.44 18.33 L 11.16 8.47 Q 11.40 7.60 10.50 7.60 L 6.50 7.60 Q 5.60 7.60 5.83 6.73 Z M 6.67 6.49 Q 6.58 6.85 6.95 6.85 L 12.01 6.85 Q 12.38 6.85 12.29 7.21 L 9.28 18.09 Q 9.18 18.45 9.56 18.45 L 10.25 18.45 Q 10.63 18.45 10.73 18.09 L 13.73 7.21 Q 13.83 6.85 14.20 6.85 L 17.85 6.85 Q 18.22 6.85 18.32 6.49 L 18.53 5.71 Q 18.62 5.35 18.25 5.35 L 7.35 5.35 Q 6.98 5.35 6.88 5.71 Z',
          fill: 'url(#gicon-remove-formatting-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.09 4.51 L 19.49 20.91 A 1.00 1.00 0 0 0 20.91 19.49 L 4.51 3.09 A 1.00 1.00 0 0 0 3.09 4.51 Z',
      fill: 'url(#gicon-remove-formatting-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
