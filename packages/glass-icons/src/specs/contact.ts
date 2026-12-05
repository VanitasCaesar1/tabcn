import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'contact',
  name: 'Contact',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-contact-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-contact-glass-out',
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
      id: 'gicon-contact-glass-in',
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
      id: 'gicon-contact-glass-b0',
      role: 'base',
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
      id: 'gicon-contact-glass-g0',
      role: 'glass',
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
      id: 'gicon-contact-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.51,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contact-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.1,
      x2: 0,
      y2: 19.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-contact-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.40 1.80 L 8.60 1.80 A 1.00 1.00 0 0 1 9.60 2.80 L 9.60 4.20 A 1.00 1.00 0 0 1 8.60 5.20 L 8.40 5.20 A 1.00 1.00 0 0 1 7.40 4.20 L 7.40 2.80 A 1.00 1.00 0 0 1 8.40 1.80 Z M 15.40 1.80 L 15.60 1.80 A 1.00 1.00 0 0 1 16.60 2.80 L 16.60 4.20 A 1.00 1.00 0 0 1 15.60 5.20 L 15.40 5.20 A 1.00 1.00 0 0 1 14.40 4.20 L 14.40 2.80 A 1.00 1.00 0 0 1 15.40 1.80 Z M 7.60 4.20 L 17.60 4.20 A 3.20 3.20 0 0 1 20.80 7.40 L 20.80 18.60 A 3.20 3.20 0 0 1 17.60 21.80 L 7.60 21.80 A 3.20 3.20 0 0 1 4.40 18.60 L 4.40 7.40 A 3.20 3.20 0 0 1 7.60 4.20 Z',
          fill: 'url(#gicon-contact-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-contact-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-contact-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.40 1.80 L 8.60 1.80 A 1.00 1.00 0 0 1 9.60 2.80 L 9.60 4.20 A 1.00 1.00 0 0 1 8.60 5.20 L 8.40 5.20 A 1.00 1.00 0 0 1 7.40 4.20 L 7.40 2.80 A 1.00 1.00 0 0 1 8.40 1.80 Z M 15.40 1.80 L 15.60 1.80 A 1.00 1.00 0 0 1 16.60 2.80 L 16.60 4.20 A 1.00 1.00 0 0 1 15.60 5.20 L 15.40 5.20 A 1.00 1.00 0 0 1 14.40 4.20 L 14.40 2.80 A 1.00 1.00 0 0 1 15.40 1.80 Z M 7.60 4.20 L 17.60 4.20 A 3.20 3.20 0 0 1 20.80 7.40 L 20.80 18.60 A 3.20 3.20 0 0 1 17.60 21.80 L 7.60 21.80 A 3.20 3.20 0 0 1 4.40 18.60 L 4.40 7.40 A 3.20 3.20 0 0 1 7.60 4.20 Z',
              fill: 'url(#gicon-contact-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.00 3.60 L 17.00 3.60 A 3.20 3.20 0 0 1 20.20 6.80 L 20.20 18.00 A 3.20 3.20 0 0 1 17.00 21.20 L 7.00 21.20 A 3.20 3.20 0 0 1 3.80 18.00 L 3.80 6.80 A 3.20 3.20 0 0 1 7.00 3.60 Z',
      fill: 'url(#gicon-contact-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 3.60 L 17.00 3.60 A 3.20 3.20 0 0 1 20.20 6.80 L 20.20 18.00 A 3.20 3.20 0 0 1 17.00 21.20 L 7.00 21.20 A 3.20 3.20 0 0 1 3.80 18.00 L 3.80 6.80 A 3.20 3.20 0 0 1 7.00 3.60 Z M 7.00 4.35 A 2.45 2.45 0 0 0 4.55 6.80 L 4.55 18.00 A 2.45 2.45 0 0 0 7.00 20.45 L 17.00 20.45 A 2.45 2.45 0 0 0 19.45 18.00 L 19.45 6.80 A 2.45 2.45 0 0 0 17.00 4.35 Z',
      fill: 'url(#gicon-contact-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.50 9.60 A 2.50 2.50 0 1 1 14.50 9.60 A 2.50 2.50 0 1 1 9.50 9.60 Z M 8.30 17.00 Q 7.20 17.00 7.60 15.97 L 8.02 14.89 Q 8.60 13.40 10.20 13.40 L 13.80 13.40 Q 15.40 13.40 15.98 14.89 L 16.40 15.97 Q 16.80 17.00 15.70 17.00 Z M 8.65 18.40 L 15.35 18.40 A 0.65 0.65 0 0 1 16.00 19.05 L 16.00 19.10 A 0.65 0.65 0 0 1 15.35 19.75 L 8.65 19.75 A 0.65 0.65 0 0 1 8.00 19.10 L 8.00 19.05 A 0.65 0.65 0 0 1 8.65 18.40 Z',
      fill: 'url(#gicon-contact-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
