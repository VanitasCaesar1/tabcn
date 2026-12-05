import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'combine',
  name: 'Combine',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-combine-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-combine-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.80 11.40 L 18.40 11.40 A 2.40 2.40 0 0 1 20.80 13.80 L 20.80 18.40 A 2.40 2.40 0 0 1 18.40 20.80 L 13.80 20.80 A 2.40 2.40 0 0 1 11.40 18.40 L 11.40 13.80 A 2.40 2.40 0 0 1 13.80 11.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-combine-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.80 11.40 L 18.40 11.40 A 2.40 2.40 0 0 1 20.80 13.80 L 20.80 18.40 A 2.40 2.40 0 0 1 18.40 20.80 L 13.80 20.80 A 2.40 2.40 0 0 1 11.40 18.40 L 11.40 13.80 A 2.40 2.40 0 0 1 13.80 11.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-combine-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-combine-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-combine-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 17.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-combine-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.80 2.60 L 9.00 2.60 A 2.20 2.20 0 0 1 11.20 4.80 L 11.20 9.00 A 2.20 2.20 0 0 1 9.00 11.20 L 4.80 11.20 A 2.20 2.20 0 0 1 2.60 9.00 L 2.60 4.80 A 2.20 2.20 0 0 1 4.80 2.60 Z M 13.73 5.87 Q 13.13 6.47 13.73 7.08 L 15.97 9.32 Q 16.29 9.63 15.97 9.95 L 15.73 10.20 Q 15.26 10.66 16.01 10.69 L 18.05 10.77 Q 18.80 10.80 18.77 10.05 L 18.69 8.01 Q 18.66 7.26 18.20 7.73 L 17.95 7.97 Q 17.63 8.29 17.32 7.97 L 15.08 5.73 Q 14.47 5.13 13.87 5.73 Z M 14.60 12.20 L 19.20 12.20 A 2.40 2.40 0 0 1 21.60 14.60 L 21.60 19.20 A 2.40 2.40 0 0 1 19.20 21.60 L 14.60 21.60 A 2.40 2.40 0 0 1 12.20 19.20 L 12.20 14.60 A 2.40 2.40 0 0 1 14.60 12.20 Z',
          fill: 'url(#gicon-combine-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-combine-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-combine-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.80 2.60 L 9.00 2.60 A 2.20 2.20 0 0 1 11.20 4.80 L 11.20 9.00 A 2.20 2.20 0 0 1 9.00 11.20 L 4.80 11.20 A 2.20 2.20 0 0 1 2.60 9.00 L 2.60 4.80 A 2.20 2.20 0 0 1 4.80 2.60 Z M 13.73 5.87 Q 13.13 6.47 13.73 7.08 L 15.97 9.32 Q 16.29 9.63 15.97 9.95 L 15.73 10.20 Q 15.26 10.66 16.01 10.69 L 18.05 10.77 Q 18.80 10.80 18.77 10.05 L 18.69 8.01 Q 18.66 7.26 18.20 7.73 L 17.95 7.97 Q 17.63 8.29 17.32 7.97 L 15.08 5.73 Q 14.47 5.13 13.87 5.73 Z M 14.60 12.20 L 19.20 12.20 A 2.40 2.40 0 0 1 21.60 14.60 L 21.60 19.20 A 2.40 2.40 0 0 1 19.20 21.60 L 14.60 21.60 A 2.40 2.40 0 0 1 12.20 19.20 L 12.20 14.60 A 2.40 2.40 0 0 1 14.60 12.20 Z',
              fill: 'url(#gicon-combine-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.80 11.40 L 18.40 11.40 A 2.40 2.40 0 0 1 20.80 13.80 L 20.80 18.40 A 2.40 2.40 0 0 1 18.40 20.80 L 13.80 20.80 A 2.40 2.40 0 0 1 11.40 18.40 L 11.40 13.80 A 2.40 2.40 0 0 1 13.80 11.40 Z',
      fill: 'url(#gicon-combine-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.80 11.40 L 18.40 11.40 A 2.40 2.40 0 0 1 20.80 13.80 L 20.80 18.40 A 2.40 2.40 0 0 1 18.40 20.80 L 13.80 20.80 A 2.40 2.40 0 0 1 11.40 18.40 L 11.40 13.80 A 2.40 2.40 0 0 1 13.80 11.40 Z M 13.80 12.15 A 1.65 1.65 0 0 0 12.15 13.80 L 12.15 18.40 A 1.65 1.65 0 0 0 13.80 20.05 L 18.40 20.05 A 1.65 1.65 0 0 0 20.05 18.40 L 20.05 13.80 A 1.65 1.65 0 0 0 18.40 12.15 Z',
      fill: 'url(#gicon-combine-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
