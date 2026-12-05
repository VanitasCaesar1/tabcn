import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mails',
  name: 'Mails',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mails-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mails-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 7.20 L 15.40 7.20 A 3.20 3.20 0 0 1 18.60 10.40 L 18.60 17.00 A 3.20 3.20 0 0 1 15.40 20.20 L 5.40 20.20 A 3.20 3.20 0 0 1 2.20 17.00 L 2.20 10.40 A 3.20 3.20 0 0 1 5.40 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mails-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 7.20 L 15.40 7.20 A 3.20 3.20 0 0 1 18.60 10.40 L 18.60 17.00 A 3.20 3.20 0 0 1 15.40 20.20 L 5.40 20.20 A 3.20 3.20 0 0 1 2.20 17.00 L 2.20 10.40 A 3.20 3.20 0 0 1 5.40 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mails-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mails-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mails-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 15.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mails-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.7,
      x2: 0,
      y2: 15.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mails-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 3.20 L 18.60 3.20 A 3.20 3.20 0 0 1 21.80 6.40 L 21.80 12.80 A 3.20 3.20 0 0 1 18.60 16.00 L 8.80 16.00 A 3.20 3.20 0 0 1 5.60 12.80 L 5.60 6.40 A 3.20 3.20 0 0 1 8.80 3.20 Z',
          fill: 'url(#gicon-mails-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mails-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mails-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 3.20 L 18.60 3.20 A 3.20 3.20 0 0 1 21.80 6.40 L 21.80 12.80 A 3.20 3.20 0 0 1 18.60 16.00 L 8.80 16.00 A 3.20 3.20 0 0 1 5.60 12.80 L 5.60 6.40 A 3.20 3.20 0 0 1 8.80 3.20 Z',
              fill: 'url(#gicon-mails-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 7.20 L 15.40 7.20 A 3.20 3.20 0 0 1 18.60 10.40 L 18.60 17.00 A 3.20 3.20 0 0 1 15.40 20.20 L 5.40 20.20 A 3.20 3.20 0 0 1 2.20 17.00 L 2.20 10.40 A 3.20 3.20 0 0 1 5.40 7.20 Z',
      fill: 'url(#gicon-mails-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 7.20 L 15.40 7.20 A 3.20 3.20 0 0 1 18.60 10.40 L 18.60 17.00 A 3.20 3.20 0 0 1 15.40 20.20 L 5.40 20.20 A 3.20 3.20 0 0 1 2.20 17.00 L 2.20 10.40 A 3.20 3.20 0 0 1 5.40 7.20 Z M 5.40 7.95 A 2.45 2.45 0 0 0 2.95 10.40 L 2.95 17.00 A 2.45 2.45 0 0 0 5.40 19.45 L 15.40 19.45 A 2.45 2.45 0 0 0 17.85 17.00 L 17.85 10.40 A 2.45 2.45 0 0 0 15.40 7.95 Z',
      fill: 'url(#gicon-mails-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.32 9.87 L 10.40 13.49 L 15.48 9.87 A 0.90 0.90 0 0 1 16.52 11.33 L 10.40 15.71 L 4.28 11.33 A 0.90 0.90 0 0 1 5.32 9.87 Z',
      fill: 'url(#gicon-mails-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
