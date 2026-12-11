import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  extrudeSymbol,
  symbolBounds,
  symbolShapes,
  topologyReport,
} from '@/features/brand-3d/geometry';
import { dampPose, introductoryPose, sceneQuality } from '@/features/brand-3d/quality';

const source = readFileSync('public/brand/symbol.svg', 'utf8');
describe('original symbol topology', () => {
  it('preserves four disconnected outlines and seven internal voids with opposite winding', () => {
    const shapes = symbolShapes(source);
    const report = topologyReport(shapes);
    expect(shapes).toHaveLength(4);
    expect(report.flatMap((part) => part.holes)).toHaveLength(7);
    for (const part of report)
      for (const hole of part.holes) expect(hole.winding).toBe(-part.winding);
  });
  it('keeps bevel expansion bounded and triangulation finite within budget', () => {
    const geometry = extrudeSymbol(symbolShapes(source));
    const bounds = geometry.boundingBox!;
    expect(bounds.max.x - bounds.min.x).toBeCloseTo(symbolBounds.width * 0.02 + 0.0088, 2);
    const position = geometry.getAttribute('position');
    expect(position.count / 3).toBeLessThanOrEqual(30000);
    expect(Array.from(position.array).every(Number.isFinite)).toBe(true);
    expect(Array.from(geometry.getAttribute('normal').array).every(Number.isFinite)).toBe(true);
    // Outward cap winding must agree with the normal after baking SVG's y reflection.
    const normal = geometry.getAttribute('normal');
    for (const group of geometry.groups.filter((group) => group.materialIndex === 0)) {
      for (let i = group.start; i < group.start + group.count; i += 3) {
        const ax = position.getX(i + 1) - position.getX(i);
        const ay = position.getY(i + 1) - position.getY(i);
        const bx = position.getX(i + 2) - position.getX(i);
        const by = position.getY(i + 2) - position.getY(i);
        expect((ax * by - ay * bx) * normal.getZ(i)).toBeGreaterThanOrEqual(-1e-9);
        expect(Math.abs(normal.getZ(i))).toBeCloseTo(1, 5);
      }
    }
    geometry.dispose();
  });
});
it('keeps static presentation for motion/data/low-memory preferences', () => {
  const base = { reducedMotion: false, saveData: false, mobile: false, pixelRatio: 3 };
  expect(sceneQuality({ ...base, reducedMotion: true })).toBeNull();
  expect(sceneQuality({ ...base, saveData: true })).toBeNull();
  expect(sceneQuality({ ...base, memory: 2 })).toBeNull();
  expect(sceneQuality(base)?.dpr).toBe(1.5);
  expect(sceneQuality({ ...base, mobile: true })?.dpr).toBe(1.15);
});
it('bounds pointer and introductory scroll poses and ignores touch pointer positions', () => {
  expect(introductoryPose(100, -100, 2, false)).toEqual(introductoryPose(1, -1, 1, false));
  expect(introductoryPose(1, 1, 0, true)).toEqual(introductoryPose(-1, -1, 0, true));
  let at30 = 0,
    at60 = 0;
  for (let i = 0; i < 30; i++) at30 = dampPose(at30, 1, 1 / 30);
  for (let i = 0; i < 60; i++) at60 = dampPose(at60, 1, 1 / 60);
  expect(at30).toBeCloseTo(at60, 12);
});

it('reduces mobile geometry complexity while preserving the original front bounds', () => {
  const low = extrudeSymbol(symbolShapes(source), undefined, undefined, true);
  const high = extrudeSymbol(symbolShapes(source));
  expect(low.getAttribute('position').count).toBeLessThan(
    high.getAttribute('position').count * 0.7,
  );
  expect(low.boundingBox!.min.x).toBeCloseTo(high.boundingBox!.min.x, 3);
  expect(low.boundingBox!.max.y).toBeCloseTo(high.boundingBox!.max.y, 3);
  low.dispose();
  high.dispose();
});
