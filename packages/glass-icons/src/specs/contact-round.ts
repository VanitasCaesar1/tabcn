import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'contact-round',
  name: 'Contact round',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-contact-round-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-contact-round-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.00 3.60 L 17.00 3.60 A 3.20 3.20 0 0 1 20.20 6.80 L 20.20 18.00 A 3.20 3.20 0 0 1 17.00 21.20 L 7.00 21.20 A 3.20 3.20 0 0 1 3.80 18.00 L 3.80 6.80 A 3.20 3.20 0 0 1 7.00 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-contact-round-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.00 3.60 L 17.00 3.60 A 3.20 3.20 0 0 1 20.20 6.80 L 20.20 18.00 A 3.20 3.20 0 0 1 17.00 21.20 L 7.00 21.20 A 3.20 3.20 0 0 1 3.80 18.00 L 3.80 6.80 A 3.20 3.20 0 0 1 7.00 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contact-round-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contact-round-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contact-round-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.51,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contact-round-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contact-round-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.65,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-contact-round-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.40 1.80 L 8.60 1.80 A 1.00 1.00 0 0 1 9.60 2.80 L 9.60 4.20 A 1.00 1.00 0 0 1 8.60 5.20 L 8.40 5.20 A 1.00 1.00 0 0 1 7.40 4.20 L 7.40 2.80 A 1.00 1.00 0 0 1 8.40 1.80 Z M 15.40 1.80 L 15.60 1.80 A 1.00 1.00 0 0 1 16.60 2.80 L 16.60 4.20 A 1.00 1.00 0 0 1 15.60 5.20 L 15.40 5.20 A 1.00 1.00 0 0 1 14.40 4.20 L 14.40 2.80 A 1.00 1.00 0 0 1 15.40 1.80 Z M 7.60 4.20 L 17.60 4.20 A 3.20 3.20 0 0 1 20.80 7.40 L 20.80 18.60 A 3.20 3.20 0 0 1 17.60 21.80 L 7.60 21.80 A 3.20 3.20 0 0 1 4.40 18.60 L 4.40 7.40 A 3.20 3.20 0 0 1 7.60 4.20 Z',
          fill: 'url(#gicon-contact-round-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-contact-round-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-contact-round-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.40 1.80 L 8.60 1.80 A 1.00 1.00 0 0 1 9.60 2.80 L 9.60 4.20 A 1.00 1.00 0 0 1 8.60 5.20 L 8.40 5.20 A 1.00 1.00 0 0 1 7.40 4.20 L 7.40 2.80 A 1.00 1.00 0 0 1 8.40 1.80 Z M 15.40 1.80 L 15.60 1.80 A 1.00 1.00 0 0 1 16.60 2.80 L 16.60 4.20 A 1.00 1.00 0 0 1 15.60 5.20 L 15.40 5.20 A 1.00 1.00 0 0 1 14.40 4.20 L 14.40 2.80 A 1.00 1.00 0 0 1 15.40 1.80 Z M 7.60 4.20 L 17.60 4.20 A 3.20 3.20 0 0 1 20.80 7.40 L 20.80 18.60 A 3.20 3.20 0 0 1 17.60 21.80 L 7.60 21.80 A 3.20 3.20 0 0 1 4.40 18.60 L 4.40 7.40 A 3.20 3.20 0 0 1 7.60 4.20 Z',
              fill: 'url(#gicon-contact-round-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.00 3.60 L 17.00 3.60 A 3.20 3.20 0 0 1 20.20 6.80 L 20.20 18.00 A 3.20 3.20 0 0 1 17.00 21.20 L 7.00 21.20 A 3.20 3.20 0 0 1 3.80 18.00 L 3.80 6.80 A 3.20 3.20 0 0 1 7.00 3.60 Z',
      fill: 'url(#gicon-contact-round-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 3.60 L 17.00 3.60 A 3.20 3.20 0 0 1 20.20 6.80 L 20.20 18.00 A 3.20 3.20 0 0 1 17.00 21.20 L 7.00 21.20 A 3.20 3.20 0 0 1 3.80 18.00 L 3.80 6.80 A 3.20 3.20 0 0 1 7.00 3.60 Z M 7.00 4.35 A 2.45 2.45 0 0 0 4.55 6.80 L 4.55 18.00 A 2.45 2.45 0 0 0 7.00 20.45 L 17.00 20.45 A 2.45 2.45 0 0 0 19.45 18.00 L 19.45 6.80 A 2.45 2.45 0 0 0 17.00 4.35 Z',
      fill: 'url(#gicon-contact-round-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 12.40 A 5.40 5.40 0 1 1 17.40 12.40 A 5.40 5.40 0 1 1 6.60 12.40 Z',
      fill: 'url(#gicon-contact-round-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.05 10.60 A 1.95 1.95 0 1 1 13.95 10.60 A 1.95 1.95 0 1 1 10.05 10.60 Z M 9.60 15.80 Q 8.40 15.80 8.90 14.71 L 9.06 14.37 Q 9.60 13.20 11.00 13.20 L 13.00 13.20 Q 14.40 13.20 14.94 14.37 L 15.10 14.71 Q 15.60 15.80 14.40 15.80 Z',
      fill: 'url(#gicon-contact-round-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
