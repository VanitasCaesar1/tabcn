import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-up-left',
  name: 'Arrow up left',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-up-left-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-left-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 18.88 18.32 Q 19.91 17.29 18.88 16.27 L 11.31 8.69 Q 10.78 8.16 11.31 7.63 L 12.65 6.28 Q 13.43 5.51 12.33 5.42 L 6.10 4.91 Q 4.80 4.80 4.91 6.10 L 5.42 12.33 Q 5.51 13.43 6.28 12.65 L 7.63 11.31 Q 8.16 10.78 8.69 11.31 L 16.27 18.88 Q 17.29 19.91 18.32 18.88 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-left-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 18.88 18.32 Q 19.91 17.29 18.88 16.27 L 11.31 8.69 Q 10.78 8.16 11.31 7.63 L 12.65 6.28 Q 13.43 5.51 12.33 5.42 L 6.10 4.91 Q 4.80 4.80 4.91 6.10 L 5.42 12.33 Q 5.51 13.43 6.28 12.65 L 7.63 11.31 Q 8.16 10.78 8.69 11.31 L 16.27 18.88 Q 17.29 19.91 18.32 18.88 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-left-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-left-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.91,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-left-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 14.17,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-left-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.88 19.32 Q 20.87 18.33 19.88 17.34 L 12.53 9.98 Q 12.00 9.45 12.53 8.92 L 13.80 7.65 Q 14.54 6.91 13.50 6.82 L 7.45 6.31 Q 6.20 6.20 6.31 7.45 L 6.82 13.50 Q 6.91 14.54 7.65 13.80 L 8.92 12.53 Q 9.45 12.00 9.98 12.53 L 17.34 19.88 Q 18.33 20.87 19.32 19.88 Z',
          fill: 'url(#gicon-arrow-up-left-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-left-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-up-left-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.88 19.32 Q 20.87 18.33 19.88 17.34 L 12.53 9.98 Q 12.00 9.45 12.53 8.92 L 13.80 7.65 Q 14.54 6.91 13.50 6.82 L 7.45 6.31 Q 6.20 6.20 6.31 7.45 L 6.82 13.50 Q 6.91 14.54 7.65 13.80 L 8.92 12.53 Q 9.45 12.00 9.98 12.53 L 17.34 19.88 Q 18.33 20.87 19.32 19.88 Z',
              fill: 'url(#gicon-arrow-up-left-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 18.88 18.32 Q 19.91 17.29 18.88 16.27 L 11.31 8.69 Q 10.78 8.16 11.31 7.63 L 12.65 6.28 Q 13.43 5.51 12.33 5.42 L 6.10 4.91 Q 4.80 4.80 4.91 6.10 L 5.42 12.33 Q 5.51 13.43 6.28 12.65 L 7.63 11.31 Q 8.16 10.78 8.69 11.31 L 16.27 18.88 Q 17.29 19.91 18.32 18.88 Z',
      fill: 'url(#gicon-arrow-up-left-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.88 18.32 Q 19.91 17.29 18.88 16.27 L 11.31 8.69 Q 10.78 8.16 11.31 7.63 L 12.65 6.28 Q 13.43 5.51 12.33 5.42 L 6.10 4.91 Q 4.80 4.80 4.91 6.10 L 5.42 12.33 Q 5.51 13.43 6.28 12.65 L 7.63 11.31 Q 8.16 10.78 8.69 11.31 L 16.27 18.88 Q 17.29 19.91 18.32 18.88 Z M 17.95 18.19 Q 17.29 18.85 16.64 18.19 L 8.41 9.96 Q 8.16 9.71 7.91 9.96 L 6.53 11.34 Q 6.12 11.75 6.08 11.18 L 5.68 6.39 Q 5.62 5.62 6.39 5.68 L 11.18 6.08 Q 11.75 6.12 11.34 6.53 L 9.96 7.91 Q 9.71 8.16 9.96 8.41 L 18.19 16.64 Q 18.85 17.29 18.19 17.95 Z',
      fill: 'url(#gicon-arrow-up-left-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
