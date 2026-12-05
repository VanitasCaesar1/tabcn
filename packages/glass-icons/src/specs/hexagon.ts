import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hexagon',
  name: 'Hexagon',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hexagon-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hexagon-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.61 4.90 Q 12.00 4.10 13.39 4.90 L 17.46 7.25 Q 18.84 8.05 18.84 9.65 L 18.84 14.35 Q 18.84 15.95 17.46 16.75 L 13.39 19.10 Q 12.00 19.90 10.61 19.10 L 6.54 16.75 Q 5.16 15.95 5.16 14.35 L 5.16 9.65 Q 5.16 8.05 6.54 7.25 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hexagon-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.61 4.90 Q 12.00 4.10 13.39 4.90 L 17.46 7.25 Q 18.84 8.05 18.84 9.65 L 18.84 14.35 Q 18.84 15.95 17.46 16.75 L 13.39 19.10 Q 12.00 19.90 10.61 19.10 L 6.54 16.75 Q 5.16 15.95 5.16 14.35 L 5.16 9.65 Q 5.16 8.05 6.54 7.25 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hexagon-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hexagon-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.1,
      x2: 0,
      y2: 19.9,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hexagon-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.1,
      x2: 0,
      y2: 13.9,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hexagon-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.27 3.40 Q 12.00 2.40 13.73 3.40 L 18.58 6.20 Q 20.31 7.20 20.31 9.20 L 20.31 14.80 Q 20.31 16.80 18.58 17.80 L 13.73 20.60 Q 12.00 21.60 10.27 20.60 L 5.42 17.80 Q 3.69 16.80 3.69 14.80 L 3.69 9.20 Q 3.69 7.20 5.42 6.20 Z',
          fill: 'url(#gicon-hexagon-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hexagon-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hexagon-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.27 3.40 Q 12.00 2.40 13.73 3.40 L 18.58 6.20 Q 20.31 7.20 20.31 9.20 L 20.31 14.80 Q 20.31 16.80 18.58 17.80 L 13.73 20.60 Q 12.00 21.60 10.27 20.60 L 5.42 17.80 Q 3.69 16.80 3.69 14.80 L 3.69 9.20 Q 3.69 7.20 5.42 6.20 Z',
              fill: 'url(#gicon-hexagon-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.61 4.90 Q 12.00 4.10 13.39 4.90 L 17.46 7.25 Q 18.84 8.05 18.84 9.65 L 18.84 14.35 Q 18.84 15.95 17.46 16.75 L 13.39 19.10 Q 12.00 19.90 10.61 19.10 L 6.54 16.75 Q 5.16 15.95 5.16 14.35 L 5.16 9.65 Q 5.16 8.05 6.54 7.25 Z',
      fill: 'url(#gicon-hexagon-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.61 4.90 Q 12.00 4.10 13.39 4.90 L 17.46 7.25 Q 18.84 8.05 18.84 9.65 L 18.84 14.35 Q 18.84 15.95 17.46 16.75 L 13.39 19.10 Q 12.00 19.90 10.61 19.10 L 6.54 16.75 Q 5.16 15.95 5.16 14.35 L 5.16 9.65 Q 5.16 8.05 6.54 7.25 Z M 6.84 7.95 Q 5.91 8.48 5.91 9.56 L 5.91 14.44 Q 5.91 15.52 6.84 16.05 L 11.07 18.50 Q 12.00 19.03 12.93 18.50 L 17.16 16.05 Q 18.09 15.52 18.09 14.44 L 18.09 9.56 Q 18.09 8.48 17.16 7.95 L 12.93 5.50 Q 12.00 4.97 11.07 5.50 Z',
      fill: 'url(#gicon-hexagon-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
