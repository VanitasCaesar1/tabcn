import {
  buildZoomStops,
  clampZoom,
  detentNear,
  dialDetents,
  dialToZoom,
  formatZoom,
  maxPinchZoom,
  pillText,
  pinchZoom,
  rubberBand,
  selectedStop,
  type ZoomModel,
  zoomToDial,
} from '../controller/zoom';

const labels = (model: ZoomModel) => buildZoomStops(model).map((s) => s.label);

/**
 * Phones, as VisionCamera 5 describes them. These numbers are assumptions, not captured from
 * hardware (that waits for Phase 0's spike A), chosen from Apple's and Google's public specs:
 *
 * - iOS reports `minZoom` 1 for a virtual device that starts at the ultra-wide, and its
 *   `zoomLensSwitchFactors` are `virtualDeviceSwitchOverVideoZoomFactors`: the raw zoom at which
 *   the next lens takes over. With the ultra-wide at raw 1 and the main lens at 2×, those are
 *   `[2, …]`, and `displayRatio` is 0.5.
 * - Android's zoom is already the display scale: `minZoom` 0.5 on a phone with an ultra-wide, and
 *   the main lens switches in at 1 (`[1]`), a telephoto at its own factor (`[1, 5]`).
 */
const iPhone17Pro: ZoomModel = {
  minZoom: 1,
  maxZoom: 80, // 40× on screen
  zoomLensSwitchFactors: [2, 8], // wide at 1×, 4× telephoto
  displayRatio: 0.5,
};
const iPhone16e: ZoomModel = {
  minZoom: 1,
  maxZoom: 10, // one 48 MP wide lens, zoom is digital only
  zoomLensSwitchFactors: [],
  displayRatio: 1,
};
const iPhone11: ZoomModel = {
  minZoom: 1,
  maxZoom: 10,
  zoomLensSwitchFactors: [2], // dual-wide: ultra-wide, then wide
  displayRatio: 0.5,
};
const pixel9: ZoomModel = {
  minZoom: 0.5,
  maxZoom: 8,
  zoomLensSwitchFactors: [1],
  displayRatio: 1,
};
const pixel9Pro: ZoomModel = {
  minZoom: 0.5,
  maxZoom: 30,
  zoomLensSwitchFactors: [1, 5],
  displayRatio: 1,
};

describe('buildZoomStops', () => {
  it('iPhone 17 Pro (triple): .5, 1, a 2 crop between wide and tele, then 4', () => {
    const stops = buildZoomStops(iPhone17Pro);
    expect(stops.map((s) => s.label)).toEqual(['.5', '1', '2', '4']);
    expect(stops.map((s) => s.zoom)).toEqual([1, 2, 4, 8]);
    expect(stops.map((s) => s.kind)).toEqual(['lens', 'lens', 'crop', 'lens']);
  });

  it('iPhone 16e (one wide lens): 1 and a 2 crop', () => {
    expect(labels(iPhone16e)).toEqual(['1', '2']);
  });

  it('iPhone 11 (dual-wide): .5, 1, and a 2 crop because it zooms past 4×', () => {
    expect(labels(iPhone11)).toEqual(['.5', '1', '2']);
  });

  it('Pixel 9: .5, 1, 2', () => {
    const stops = buildZoomStops(pixel9);
    expect(stops.map((s) => s.label)).toEqual(['.5', '1', '2']);
    expect(stops.map((s) => s.zoom)).toEqual([0.5, 1, 2]);
  });

  it('Pixel 9 Pro (5× telephoto): .5, 1, 2, 5', () => {
    expect(labels(pixel9Pro)).toEqual(['.5', '1', '2', '5']);
  });

  it('adds no crop when the telephoto is closer than 3× to the wide lens', () => {
    // A 2× telephoto (the iPhone 7 Plus and 8 Plus): wide 1, tele 2.
    const model = { minZoom: 1, maxZoom: 10, zoomLensSwitchFactors: [2], displayRatio: 1 };
    expect(labels(model)).toEqual(['1', '2']);
    expect(buildZoomStops(model)[1]?.kind).toBe('lens');
  });

  it('adds no crop when the device barely zooms', () => {
    expect(labels({ ...iPhone16e, maxZoom: 3 })).toEqual(['1']);
  });

  it('drops switch factors beyond maxZoom', () => {
    expect(labels({ ...pixel9Pro, maxZoom: 3 })).toEqual(['.5', '1']);
  });

  it('gives the front camera one stop, 1', () => {
    const stops = buildZoomStops({ ...iPhone16e, position: 'front' });
    expect(stops.map((s) => s.label)).toEqual(['1']);
    expect(stops[0]?.zoom).toBe(1);
  });

  it('uses the engine display ratio for the labels', () => {
    // The guess (0.5) turned out wrong: the live ratio is 1, so raw 1 is "1".
    expect(labels({ ...iPhone11, displayRatio: 1, zoomLensSwitchFactors: [] })).toEqual(['1', '2']);
  });
});

describe('labels', () => {
  it('formats zoom the way the iPhone does', () => {
    expect(formatZoom(0.5)).toBe('.5');
    expect(formatZoom(1)).toBe('1');
    expect(formatZoom(2.04)).toBe('2');
    expect(formatZoom(1.5)).toBe('1.5');
    expect(formatZoom(0.5001)).toBe('.5');
    expect(formatZoom(10)).toBe('10');
  });

  it('adds the × to the selected pill only', () => {
    const [half, one] = buildZoomStops(iPhone17Pro);
    expect(half && pillText(half, false)).toBe('.5');
    expect(one && pillText(one, true)).toBe('1×');
  });

  it('selects the last stop at or below the zoom', () => {
    const stops = buildZoomStops(iPhone17Pro);
    expect(selectedStop(stops, 1)?.label).toBe('.5');
    expect(selectedStop(stops, 3)?.label).toBe('1');
    expect(selectedStop(stops, 4)?.label).toBe('2');
    expect(selectedStop(stops, 70)?.label).toBe('4');
  });
});

describe('dial', () => {
  it('maps zoom to 0..1 on a log scale and back', () => {
    expect(zoomToDial(1, 1, 16)).toBe(0);
    expect(zoomToDial(16, 1, 16)).toBe(1);
    expect(zoomToDial(4, 1, 16)).toBeCloseTo(0.5);
    for (const z of [1, 1.7, 2, 5.5, 16]) {
      expect(dialToZoom(zoomToDial(z, 1, 16), 1, 16)).toBeCloseTo(z);
    }
  });

  it('gives equal travel to .5 to 1 and 1 to 2', () => {
    const half = zoomToDial(1, 0.5, 8) - zoomToDial(0.5, 0.5, 8);
    const one = zoomToDial(2, 0.5, 8) - zoomToDial(1, 0.5, 8);
    expect(half).toBeCloseTo(one);
  });

  it('clamps outside the range', () => {
    expect(zoomToDial(0.1, 1, 16)).toBe(0);
    expect(zoomToDial(99, 1, 16)).toBe(1);
    expect(dialToZoom(-1, 1, 16)).toBe(1);
    expect(dialToZoom(2, 1, 16)).toBe(16);
    expect(zoomToDial(3, 3, 3)).toBe(0);
  });

  it('clicks at each pill value', () => {
    const detents = dialDetents(buildZoomStops(iPhone17Pro));
    expect(detents).toEqual([1, 2, 4, 8]);
    expect(detentNear(2.02, detents)).toBe(2);
    expect(detentNear(2.5, detents)).toBeNull();
    expect(detentNear(7.9, detents)).toBe(8);
  });
});

describe('pinch', () => {
  it('follows the fingers inside the range', () => {
    expect(pinchZoom(2, 1.5, 1, 15)).toBe(3);
    expect(pinchZoom(2, 0.75, 1, 15)).toBe(1.5);
  });

  it('stretches past the ends but never passes the band limit', () => {
    const over = pinchZoom(10, 3, 1, 15);
    expect(over).toBeGreaterThan(15);
    expect(over).toBeLessThan(15 * Math.exp(0.25));
    const under = pinchZoom(2, 0.1, 1, 15);
    expect(under).toBeLessThan(1);
    expect(under).toBeGreaterThan(Math.exp(-0.25));
    // A huge overshoot stays bounded.
    expect(pinchZoom(10, 1000, 1, 15)).toBeLessThan(15 * Math.exp(0.25));
  });

  it('rubber band grows monotonically from zero', () => {
    expect(rubberBand(0)).toBe(0);
    expect(rubberBand(0.1)).toBeLessThan(rubberBand(0.5));
    expect(rubberBand(100)).toBeLessThan(0.25);
  });

  it('the engine gets the clamped value', () => {
    expect(clampZoom(pinchZoom(10, 3, 1, 15), 1, 15)).toBe(15);
    expect(clampZoom(0.2, 1, 15)).toBe(1);
  });

  it('stops at 15× on screen, or the device limit', () => {
    expect(maxPinchZoom(iPhone17Pro)).toBe(30);
    expect(maxPinchZoom({ maxZoom: 10, displayRatio: 1 })).toBe(10);
    expect(maxPinchZoom(pixel9Pro)).toBe(15);
  });
});
