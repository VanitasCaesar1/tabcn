import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'globe',
  name: 'Globe',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-globe-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-globe-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'rect',
          x: -12,
          y: -12,
          width: 48,
          height: 48,
          fill: '#fff',
        },
        {
          tag: 'path',
          d: 'M 2.65 11.60 A 9.00 9.00 0 1 1 20.65 11.60 A 9.00 9.00 0 1 1 2.65 11.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-globe-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.65 11.60 A 9.00 9.00 0 1 1 20.65 11.60 A 9.00 9.00 0 1 1 2.65 11.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-globe-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.4,
      stops: [
        {
          stopColor: '#6c6c72',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#2d2d32',
          stopOpacity: 1,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-globe-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.6,
      stops: [
        {
          stopColor: '#e3e3e5',
          stopOpacity: 0.62,
        },
        {
          offset: '1',
          stopColor: '#bbbbc0',
          stopOpacity: 0.62,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-globe-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 13.76,
      stops: [
        {
          stopColor: '#fff',
        },
        {
          offset: '1',
          stopColor: '#fff',
          stopOpacity: 0,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-globe-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.95,
      x2: 0,
      y2: 19.25,
      stops: [
        {
          stopColor: '#5b5b5e',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#161617',
          stopOpacity: 1,
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-globe-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.35 12.40 A 9.00 9.00 0 1 1 21.35 12.40 A 9.00 9.00 0 1 1 3.35 12.40 Z',
          fill: 'url(#gicon-globe-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-globe-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-globe-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.35 12.40 A 9.00 9.00 0 1 1 21.35 12.40 A 9.00 9.00 0 1 1 3.35 12.40 Z',
              fill: 'url(#gicon-globe-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.65 11.60 A 9.00 9.00 0 1 1 20.65 11.60 A 9.00 9.00 0 1 1 2.65 11.60 Z',
      fill: 'url(#gicon-globe-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.65 11.60 A 9.00 9.00 0 1 1 20.65 11.60 A 9.00 9.00 0 1 1 2.65 11.60 Z M 3.40 11.60 A 8.25 8.25 0 1 0 19.90 11.60 A 8.25 8.25 0 1 0 3.40 11.60 Z',
      fill: 'url(#gicon-globe-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.00 11.60 A 7.65 7.65 0 1 1 19.30 11.60 A 7.65 7.65 0 1 1 4.00 11.60 Z M 5.25 11.60 A 6.40 6.40 0 1 0 18.05 11.60 A 6.40 6.40 0 1 0 5.25 11.60 Z M 7.70 11.60 A 3.95 7.40 0 1 1 15.60 11.60 A 3.95 7.40 0 1 1 7.70 11.60 Z M 8.70 11.60 A 2.95 6.40 0 1 0 14.60 11.60 A 2.95 6.40 0 1 0 8.70 11.60 Z M 11.15 4.60 L 12.15 4.60 L 12.15 18.60 L 11.15 18.60 Z M 4.65 11.10 L 18.65 11.10 L 18.65 12.10 L 4.65 12.10 Z M 5.70 7.65 L 17.60 7.65 L 17.60 8.65 L 5.70 8.65 Z M 5.70 14.55 L 17.60 14.55 L 17.60 15.55 L 5.70 15.55 Z',
      fill: 'url(#gicon-globe-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
