import { describe, it, expect } from 'vitest';
import { calcCrow } from './calcCrow.js';

describe('calcCrow', () => {
  it('returns 0 for the same point', () => {
    expect(calcCrow(0, 0, 0, 0)).toBe(0);
  });

  it('calculates distance between New York and London', () => {
    // New York: 40.7128, -74.0060
    // London: 51.5074, -0.1278
    // Expected: ~5570 km
    const distance = calcCrow(40.7128, -74.006, 51.5074, -0.1278);
    expect(distance).toBeGreaterThan(5500);
    expect(distance).toBeLessThan(5600);
  });

  it('calculates distance between Sydney and Tokyo', () => {
    // Sydney: -33.8688, 151.2093
    // Tokyo: 35.6762, 139.6503
    // Expected: ~7823 km
    const distance = calcCrow(-33.8688, 151.2093, 35.6762, 139.6503);
    expect(distance).toBeGreaterThan(7750);
    expect(distance).toBeLessThan(7900);
  });

  it('is symmetric', () => {
    const d1 = calcCrow(40.7128, -74.006, 51.5074, -0.1278);
    const d2 = calcCrow(51.5074, -0.1278, 40.7128, -74.006);
    expect(d1).toBeCloseTo(d2);
  });
});
