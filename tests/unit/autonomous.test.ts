import { describe, expect, it } from 'vitest';
import { autonomousPose } from '@/features/brand-3d/autonomous';

describe('bounded autonomous sculpture offsets', () => {
  it('holds a neutral initial pose and stays inside the reserved motion allowance', () => {
    expect(autonomousPose(0)).toEqual({ offsetX: 0, offsetY: 0, x: 0, y: 0, z: 0 });
    for (const direction of ['suspended', 'drift'] as const)
      for (let seconds = 0; seconds < 180; seconds += 0.137) {
        const pose = autonomousPose(seconds, direction);
        expect(Math.abs(pose.offsetX)).toBeLessThanOrEqual(0.06);
        expect(Math.abs(pose.offsetY)).toBeLessThanOrEqual(0.111);
        expect(Math.abs(pose.y)).toBeLessThan(0.09);
        expect(Math.abs(pose.x)).toBeLessThan(0.016);
      }
  });
  it('uses continuous time and smaller, slower mobile motion without random state', () => {
    const a = autonomousPose(4.2),
      b = autonomousPose(4.2001);
    for (const key of Object.keys(a) as (keyof typeof a)[])
      expect(Math.abs(a[key] - b[key])).toBeLessThan(0.0001);
    expect(autonomousPose(4.2)).toEqual(a);
    for (let seconds = 0; seconds < 30; seconds += 0.5)
      expect(Math.abs(autonomousPose(seconds, 'suspended', true).offsetY)).toBeLessThanOrEqual(
        0.051,
      );
  });
});
