import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'film',
  name: 'Film',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-film-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-film-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.60 3.00 L 15.40 3.00 A 2.40 2.40 0 0 1 17.80 5.40 L 17.80 18.60 A 2.40 2.40 0 0 1 15.40 21.00 L 8.60 21.00 A 2.40 2.40 0 0 1 6.20 18.60 L 6.20 5.40 A 2.40 2.40 0 0 1 8.60 3.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-film-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.60 3.00 L 15.40 3.00 A 2.40 2.40 0 0 1 17.80 5.40 L 17.80 18.60 A 2.40 2.40 0 0 1 15.40 21.00 L 8.60 21.00 A 2.40 2.40 0 0 1 6.20 18.60 L 6.20 5.40 A 2.40 2.40 0 0 1 8.60 3.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-film-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-film-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-film-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-film-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 18.5,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-film-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.70 3.00 L 18.30 3.00 A 3.20 3.20 0 0 1 21.50 6.20 L 21.50 17.80 A 3.20 3.20 0 0 1 18.30 21.00 L 5.70 21.00 A 3.20 3.20 0 0 1 2.50 17.80 L 2.50 6.20 A 3.20 3.20 0 0 1 5.70 3.00 Z',
          fill: 'url(#gicon-film-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-film-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-film-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.70 3.00 L 18.30 3.00 A 3.20 3.20 0 0 1 21.50 6.20 L 21.50 17.80 A 3.20 3.20 0 0 1 18.30 21.00 L 5.70 21.00 A 3.20 3.20 0 0 1 2.50 17.80 L 2.50 6.20 A 3.20 3.20 0 0 1 5.70 3.00 Z',
              fill: 'url(#gicon-film-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.60 3.00 L 15.40 3.00 A 2.40 2.40 0 0 1 17.80 5.40 L 17.80 18.60 A 2.40 2.40 0 0 1 15.40 21.00 L 8.60 21.00 A 2.40 2.40 0 0 1 6.20 18.60 L 6.20 5.40 A 2.40 2.40 0 0 1 8.60 3.00 Z',
      fill: 'url(#gicon-film-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.60 3.00 L 15.40 3.00 A 2.40 2.40 0 0 1 17.80 5.40 L 17.80 18.60 A 2.40 2.40 0 0 1 15.40 21.00 L 8.60 21.00 A 2.40 2.40 0 0 1 6.20 18.60 L 6.20 5.40 A 2.40 2.40 0 0 1 8.60 3.00 Z M 8.60 3.75 A 1.65 1.65 0 0 0 6.95 5.40 L 6.95 18.60 A 1.65 1.65 0 0 0 8.60 20.25 L 15.40 20.25 A 1.65 1.65 0 0 0 17.05 18.60 L 17.05 5.40 A 1.65 1.65 0 0 0 15.40 3.75 Z',
      fill: 'url(#gicon-film-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.35 5.50 L 4.45 5.50 A 0.75 0.75 0 0 1 5.20 6.25 L 5.20 6.95 A 0.75 0.75 0 0 1 4.45 7.70 L 4.35 7.70 A 0.75 0.75 0 0 1 3.60 6.95 L 3.60 6.25 A 0.75 0.75 0 0 1 4.35 5.50 Z M 4.35 10.90 L 4.45 10.90 A 0.75 0.75 0 0 1 5.20 11.65 L 5.20 12.35 A 0.75 0.75 0 0 1 4.45 13.10 L 4.35 13.10 A 0.75 0.75 0 0 1 3.60 12.35 L 3.60 11.65 A 0.75 0.75 0 0 1 4.35 10.90 Z M 4.35 16.30 L 4.45 16.30 A 0.75 0.75 0 0 1 5.20 17.05 L 5.20 17.75 A 0.75 0.75 0 0 1 4.45 18.50 L 4.35 18.50 A 0.75 0.75 0 0 1 3.60 17.75 L 3.60 17.05 A 0.75 0.75 0 0 1 4.35 16.30 Z M 19.55 5.50 L 19.65 5.50 A 0.75 0.75 0 0 1 20.40 6.25 L 20.40 6.95 A 0.75 0.75 0 0 1 19.65 7.70 L 19.55 7.70 A 0.75 0.75 0 0 1 18.80 6.95 L 18.80 6.25 A 0.75 0.75 0 0 1 19.55 5.50 Z M 19.55 10.90 L 19.65 10.90 A 0.75 0.75 0 0 1 20.40 11.65 L 20.40 12.35 A 0.75 0.75 0 0 1 19.65 13.10 L 19.55 13.10 A 0.75 0.75 0 0 1 18.80 12.35 L 18.80 11.65 A 0.75 0.75 0 0 1 19.55 10.90 Z M 19.55 16.30 L 19.65 16.30 A 0.75 0.75 0 0 1 20.40 17.05 L 20.40 17.75 A 0.75 0.75 0 0 1 19.65 18.50 L 19.55 18.50 A 0.75 0.75 0 0 1 18.80 17.75 L 18.80 17.05 A 0.75 0.75 0 0 1 19.55 16.30 Z',
      fill: 'url(#gicon-film-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
