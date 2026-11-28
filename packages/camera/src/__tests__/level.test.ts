import { isLevel, rollFromGravity } from '../controller/level';

describe('rollFromGravity', () => {
  it('is 0 held upright', () => {
    expect(rollFromGravity(0, 1)).toBeCloseTo(0);
  });

  it('turns with the phone and wraps every quarter turn', () => {
    expect(rollFromGravity(-0.5, 0.866)).toBeCloseTo(30, 0);
    expect(rollFromGravity(1, 0)).toBeCloseTo(0);
    expect(rollFromGravity(-0.1, 1)).toBeGreaterThan(0);
  });
});

describe('isLevel', () => {
  it('snaps within one degree', () => {
    expect(isLevel(0.9)).toBe(true);
    expect(isLevel(-1.4)).toBe(false);
  });
});
