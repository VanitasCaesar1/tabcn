import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'notebook',
  name: 'Notebook',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-notebook-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-notebook-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.80 3.20 L 16.60 3.20 A 3.00 3.00 0 0 1 19.60 6.20 L 19.60 18.60 A 3.00 3.00 0 0 1 16.60 21.60 L 7.80 21.60 A 3.00 3.00 0 0 1 4.80 18.60 L 4.80 6.20 A 3.00 3.00 0 0 1 7.80 3.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-notebook-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.80 3.20 L 16.60 3.20 A 3.00 3.00 0 0 1 19.60 6.20 L 19.60 18.60 A 3.00 3.00 0 0 1 16.60 21.60 L 7.80 21.60 A 3.00 3.00 0 0 1 4.80 18.60 L 4.80 6.20 A 3.00 3.00 0 0 1 7.80 3.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-notebook-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-notebook-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-notebook-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 14.61,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-notebook-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 13,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-notebook-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 5.20 L 5.80 5.20 A 1.00 1.00 0 0 1 6.80 6.20 L 6.80 6.20 A 1.00 1.00 0 0 1 5.80 7.20 L 3.40 7.20 A 1.00 1.00 0 0 1 2.40 6.20 L 2.40 6.20 A 1.00 1.00 0 0 1 3.40 5.20 Z M 3.40 9.20 L 5.80 9.20 A 1.00 1.00 0 0 1 6.80 10.20 L 6.80 10.20 A 1.00 1.00 0 0 1 5.80 11.20 L 3.40 11.20 A 1.00 1.00 0 0 1 2.40 10.20 L 2.40 10.20 A 1.00 1.00 0 0 1 3.40 9.20 Z M 3.40 13.20 L 5.80 13.20 A 1.00 1.00 0 0 1 6.80 14.20 L 6.80 14.20 A 1.00 1.00 0 0 1 5.80 15.20 L 3.40 15.20 A 1.00 1.00 0 0 1 2.40 14.20 L 2.40 14.20 A 1.00 1.00 0 0 1 3.40 13.20 Z M 3.40 17.20 L 5.80 17.20 A 1.00 1.00 0 0 1 6.80 18.20 L 6.80 18.20 A 1.00 1.00 0 0 1 5.80 19.20 L 3.40 19.20 A 1.00 1.00 0 0 1 2.40 18.20 L 2.40 18.20 A 1.00 1.00 0 0 1 3.40 17.20 Z M 9.80 2.20 L 17.80 2.20 A 3.00 3.00 0 0 1 20.80 5.20 L 20.80 18.00 A 3.00 3.00 0 0 1 17.80 21.00 L 9.80 21.00 A 3.00 3.00 0 0 1 6.80 18.00 L 6.80 5.20 A 3.00 3.00 0 0 1 9.80 2.20 Z',
          fill: 'url(#gicon-notebook-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-notebook-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-notebook-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 5.20 L 5.80 5.20 A 1.00 1.00 0 0 1 6.80 6.20 L 6.80 6.20 A 1.00 1.00 0 0 1 5.80 7.20 L 3.40 7.20 A 1.00 1.00 0 0 1 2.40 6.20 L 2.40 6.20 A 1.00 1.00 0 0 1 3.40 5.20 Z M 3.40 9.20 L 5.80 9.20 A 1.00 1.00 0 0 1 6.80 10.20 L 6.80 10.20 A 1.00 1.00 0 0 1 5.80 11.20 L 3.40 11.20 A 1.00 1.00 0 0 1 2.40 10.20 L 2.40 10.20 A 1.00 1.00 0 0 1 3.40 9.20 Z M 3.40 13.20 L 5.80 13.20 A 1.00 1.00 0 0 1 6.80 14.20 L 6.80 14.20 A 1.00 1.00 0 0 1 5.80 15.20 L 3.40 15.20 A 1.00 1.00 0 0 1 2.40 14.20 L 2.40 14.20 A 1.00 1.00 0 0 1 3.40 13.20 Z M 3.40 17.20 L 5.80 17.20 A 1.00 1.00 0 0 1 6.80 18.20 L 6.80 18.20 A 1.00 1.00 0 0 1 5.80 19.20 L 3.40 19.20 A 1.00 1.00 0 0 1 2.40 18.20 L 2.40 18.20 A 1.00 1.00 0 0 1 3.40 17.20 Z M 9.80 2.20 L 17.80 2.20 A 3.00 3.00 0 0 1 20.80 5.20 L 20.80 18.00 A 3.00 3.00 0 0 1 17.80 21.00 L 9.80 21.00 A 3.00 3.00 0 0 1 6.80 18.00 L 6.80 5.20 A 3.00 3.00 0 0 1 9.80 2.20 Z',
              fill: 'url(#gicon-notebook-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.80 3.20 L 16.60 3.20 A 3.00 3.00 0 0 1 19.60 6.20 L 19.60 18.60 A 3.00 3.00 0 0 1 16.60 21.60 L 7.80 21.60 A 3.00 3.00 0 0 1 4.80 18.60 L 4.80 6.20 A 3.00 3.00 0 0 1 7.80 3.20 Z',
      fill: 'url(#gicon-notebook-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.80 3.20 L 16.60 3.20 A 3.00 3.00 0 0 1 19.60 6.20 L 19.60 18.60 A 3.00 3.00 0 0 1 16.60 21.60 L 7.80 21.60 A 3.00 3.00 0 0 1 4.80 18.60 L 4.80 6.20 A 3.00 3.00 0 0 1 7.80 3.20 Z M 7.80 3.95 A 2.25 2.25 0 0 0 5.55 6.20 L 5.55 18.60 A 2.25 2.25 0 0 0 7.80 20.85 L 16.60 20.85 A 2.25 2.25 0 0 0 18.85 18.60 L 18.85 6.20 A 2.25 2.25 0 0 0 16.60 3.95 Z',
      fill: 'url(#gicon-notebook-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.40 8.00 L 15.40 8.00 A 0.80 0.80 0 0 1 16.20 8.80 L 16.20 8.80 A 0.80 0.80 0 0 1 15.40 9.60 L 9.40 9.60 A 0.80 0.80 0 0 1 8.60 8.80 L 8.60 8.80 A 0.80 0.80 0 0 1 9.40 8.00 Z M 9.40 11.40 L 15.40 11.40 A 0.80 0.80 0 0 1 16.20 12.20 L 16.20 12.20 A 0.80 0.80 0 0 1 15.40 13.00 L 9.40 13.00 A 0.80 0.80 0 0 1 8.60 12.20 L 8.60 12.20 A 0.80 0.80 0 0 1 9.40 11.40 Z',
      fill: 'url(#gicon-notebook-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
