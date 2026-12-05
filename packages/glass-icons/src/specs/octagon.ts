import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'octagon',
  name: 'Octagon',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-octagon-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-octagon-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.76 4.61 Q 15.06 4.61 15.98 5.53 L 18.47 8.02 Q 19.39 8.94 19.39 10.24 L 19.39 13.76 Q 19.39 15.06 18.47 15.98 L 15.98 18.47 Q 15.06 19.39 13.76 19.39 L 10.24 19.39 Q 8.94 19.39 8.02 18.47 L 5.53 15.98 Q 4.61 15.06 4.61 13.76 L 4.61 10.24 Q 4.61 8.94 5.53 8.02 L 8.02 5.53 Q 8.94 4.61 10.24 4.61 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-octagon-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.76 4.61 Q 15.06 4.61 15.98 5.53 L 18.47 8.02 Q 19.39 8.94 19.39 10.24 L 19.39 13.76 Q 19.39 15.06 18.47 15.98 L 15.98 18.47 Q 15.06 19.39 13.76 19.39 L 10.24 19.39 Q 8.94 19.39 8.02 18.47 L 5.53 15.98 Q 4.61 15.06 4.61 13.76 L 4.61 10.24 Q 4.61 8.94 5.53 8.02 L 8.02 5.53 Q 8.94 4.61 10.24 4.61 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-octagon-glass-b0',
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
      id: 'gicon-octagon-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.61,
      x2: 0,
      y2: 19.39,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-octagon-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.61,
      x2: 0,
      y2: 13.77,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-octagon-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.07 3.13 Q 15.67 3.13 16.81 4.26 L 19.74 7.19 Q 20.87 8.33 20.87 9.93 L 20.87 14.07 Q 20.87 15.67 19.74 16.81 L 16.81 19.74 Q 15.67 20.87 14.07 20.87 L 9.93 20.87 Q 8.33 20.87 7.19 19.74 L 4.26 16.81 Q 3.13 15.67 3.13 14.07 L 3.13 9.93 Q 3.13 8.33 4.26 7.19 L 7.19 4.26 Q 8.33 3.13 9.93 3.13 Z',
          fill: 'url(#gicon-octagon-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-octagon-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-octagon-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.07 3.13 Q 15.67 3.13 16.81 4.26 L 19.74 7.19 Q 20.87 8.33 20.87 9.93 L 20.87 14.07 Q 20.87 15.67 19.74 16.81 L 16.81 19.74 Q 15.67 20.87 14.07 20.87 L 9.93 20.87 Q 8.33 20.87 7.19 19.74 L 4.26 16.81 Q 3.13 15.67 3.13 14.07 L 3.13 9.93 Q 3.13 8.33 4.26 7.19 L 7.19 4.26 Q 8.33 3.13 9.93 3.13 Z',
              fill: 'url(#gicon-octagon-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.76 4.61 Q 15.06 4.61 15.98 5.53 L 18.47 8.02 Q 19.39 8.94 19.39 10.24 L 19.39 13.76 Q 19.39 15.06 18.47 15.98 L 15.98 18.47 Q 15.06 19.39 13.76 19.39 L 10.24 19.39 Q 8.94 19.39 8.02 18.47 L 5.53 15.98 Q 4.61 15.06 4.61 13.76 L 4.61 10.24 Q 4.61 8.94 5.53 8.02 L 8.02 5.53 Q 8.94 4.61 10.24 4.61 Z',
      fill: 'url(#gicon-octagon-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.76 4.61 Q 15.06 4.61 15.98 5.53 L 18.47 8.02 Q 19.39 8.94 19.39 10.24 L 19.39 13.76 Q 19.39 15.06 18.47 15.98 L 15.98 18.47 Q 15.06 19.39 13.76 19.39 L 10.24 19.39 Q 8.94 19.39 8.02 18.47 L 5.53 15.98 Q 4.61 15.06 4.61 13.76 L 4.61 10.24 Q 4.61 8.94 5.53 8.02 L 8.02 5.53 Q 8.94 4.61 10.24 4.61 Z M 10.02 5.36 Q 9.25 5.36 8.70 5.91 L 5.91 8.70 Q 5.36 9.25 5.36 10.02 L 5.36 13.98 Q 5.36 14.75 5.91 15.30 L 8.70 18.09 Q 9.25 18.64 10.02 18.64 L 13.98 18.64 Q 14.75 18.64 15.30 18.09 L 18.09 15.30 Q 18.64 14.75 18.64 13.98 L 18.64 10.02 Q 18.64 9.25 18.09 8.70 L 15.30 5.91 Q 14.75 5.36 13.98 5.36 Z',
      fill: 'url(#gicon-octagon-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
