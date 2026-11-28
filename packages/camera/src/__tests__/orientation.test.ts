import { nextRotation, orientationFromGravity, uiRotationFor } from '../controller/orientation';

describe('orientation', () => {
  it('reads the way the phone is held (Android gravity convention)', () => {
    expect(orientationFromGravity({ x: 0, y: 9.8 })).toBe('up');
    expect(orientationFromGravity({ x: 0, y: -9.8 })).toBe('down');
    expect(orientationFromGravity({ x: 9.8, y: 0 })).toBe('left');
    expect(orientationFromGravity({ x: -9.8, y: 0 })).toBe('right');
  });

  it('keeps the current answer when flat or near a diagonal', () => {
    expect(orientationFromGravity({ x: 1, y: 1 }, 'left')).toBe('left');
    expect(orientationFromGravity({ x: 6.9, y: 7 }, 'up')).toBe('up');
    expect(orientationFromGravity({ x: 6.9, y: 7 }, 'left')).toBe('left');
    expect(orientationFromGravity({ x: 5, y: 9 }, 'left')).toBe('up');
  });

  it('turns glyphs to stay upright', () => {
    expect(uiRotationFor('up')).toBe(0);
    expect(uiRotationFor('left')).toBe(90);
    expect(uiRotationFor('right')).toBe(-90);
    expect(uiRotationFor('down')).toBe(180);
  });

  it('turns the short way', () => {
    expect(nextRotation(0, 90)).toBe(90);
    expect(nextRotation(180, -90)).toBe(270);
    expect(nextRotation(90, 0)).toBe(0);
    expect(nextRotation(-90, 180)).toBe(-180);
    expect(nextRotation(350, 0)).toBe(360);
  });
});
