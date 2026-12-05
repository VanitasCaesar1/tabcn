import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pentagon',
  name: 'Pentagon',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pentagon-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pentagon-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.62 5.40 Q 12.00 4.40 13.38 5.40 L 18.23 8.93 Q 19.61 9.93 19.08 11.54 L 17.23 17.26 Q 16.70 18.87 15.00 18.87 L 9.00 18.87 Q 7.30 18.87 6.77 17.26 L 4.92 11.54 Q 4.39 9.93 5.77 8.93 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pentagon-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.62 5.40 Q 12.00 4.40 13.38 5.40 L 18.23 8.93 Q 19.61 9.93 19.08 11.54 L 17.23 17.26 Q 16.70 18.87 15.00 18.87 L 9.00 18.87 Q 7.30 18.87 6.77 17.26 L 4.92 11.54 Q 4.39 9.93 5.77 8.93 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pentagon-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pentagon-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 18.87,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pentagon-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.37,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pentagon-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.30 3.93 Q 12.00 2.70 13.70 3.93 L 19.53 8.17 Q 21.23 9.40 20.58 11.40 L 18.35 18.25 Q 17.70 20.25 15.60 20.25 L 8.40 20.25 Q 6.30 20.25 5.65 18.25 L 3.42 11.40 Q 2.77 9.40 4.47 8.17 Z',
          fill: 'url(#gicon-pentagon-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pentagon-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pentagon-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.30 3.93 Q 12.00 2.70 13.70 3.93 L 19.53 8.17 Q 21.23 9.40 20.58 11.40 L 18.35 18.25 Q 17.70 20.25 15.60 20.25 L 8.40 20.25 Q 6.30 20.25 5.65 18.25 L 3.42 11.40 Q 2.77 9.40 4.47 8.17 Z',
              fill: 'url(#gicon-pentagon-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.62 5.40 Q 12.00 4.40 13.38 5.40 L 18.23 8.93 Q 19.61 9.93 19.08 11.54 L 17.23 17.26 Q 16.70 18.87 15.00 18.87 L 9.00 18.87 Q 7.30 18.87 6.77 17.26 L 4.92 11.54 Q 4.39 9.93 5.77 8.93 Z',
      fill: 'url(#gicon-pentagon-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.62 5.40 Q 12.00 4.40 13.38 5.40 L 18.23 8.93 Q 19.61 9.93 19.08 11.54 L 17.23 17.26 Q 16.70 18.87 15.00 18.87 L 9.00 18.87 Q 7.30 18.87 6.77 17.26 L 4.92 11.54 Q 4.39 9.93 5.77 8.93 Z M 6.22 9.52 Q 5.27 10.21 5.64 11.33 L 7.48 17.00 Q 7.84 18.12 9.02 18.12 L 14.98 18.12 Q 16.16 18.12 16.52 17.00 L 18.36 11.33 Q 18.73 10.21 17.78 9.52 L 12.95 6.02 Q 12.00 5.33 11.05 6.02 Z',
      fill: 'url(#gicon-pentagon-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
