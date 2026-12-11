import { describe, expect, it } from 'vitest';
import { clampProgress, sculptureChoreography, viewportProgress } from '@/motion/system';

describe('bounded cinematic choreography', () => {
  it('clamps direct jumps and preserves the approved resting silhouette in both concepts', () => {
    for (const concept of ['threshold', 'recede'] as const) {
      const resting = sculptureChoreography(-9, false, concept);
      expect(resting.x).toBeCloseTo(0);
      expect(resting.y).toBeCloseTo(0);
      expect(resting.z).toBeCloseTo(0);
      expect(resting.offsetY).toBeCloseTo(0);
      expect(resting.scale).toBe(1);
      expect(sculptureChoreography(99, false, concept)).toEqual(
        sculptureChoreography(1, false, concept),
      );
      for (const progress of [0, 0.25, 0.5, 0.75, 1]) {
        const desktop = sculptureChoreography(progress, false, concept);
        const mobile = sculptureChoreography(progress, true, concept);
        expect(desktop.scale).toBeGreaterThanOrEqual(0.68 - Number.EPSILON);
        expect(mobile.scale).toBeGreaterThanOrEqual(desktop.scale);
        expect(Math.abs(mobile.y)).toBeLessThanOrEqual(Math.abs(desktop.y));
      }
    }
  });
  it('is reversible without replay state and safely bounds section progress', () => {
    expect(clampProgress(-1)).toBe(0);
    expect(viewportProgress(2000, 200, 0, 800)).toBe(0);
    expect(viewportProgress(2000, 200, 3000, 800)).toBe(1);
    const forward = [0, 0.4, 1].map((p) => sculptureChoreography(p, false, 'threshold'));
    const reverse = [1, 0.4, 0].map((p) => sculptureChoreography(p, false, 'threshold'));
    expect(reverse.reverse()).toEqual(forward);
  });
});
