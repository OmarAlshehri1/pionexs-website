import { ExtrudeGeometry, Float32BufferAttribute, Matrix4, Shape, Vector2 } from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

export const symbolBounds = { x: 465.34927, y: 354.07813, width: 149.30214, height: 179.79688 };
export const geometrySettings = { depth: 14, bevel: 0.22, curveSegments: 16, bevelSegments: 3 };

export function symbolShapes(svg: string): Shape[] {
  const parsed = new SVGLoader().parse(svg);
  // SVGLoader resolves nonzero winding and holes; keep every disconnected original outline.
  return parsed.paths.flatMap((path) => path.toShapes());
}

export function extrudeSymbol(
  shapes: Shape[],
  bevel = geometrySettings.bevel,
  depth = geometrySettings.depth,
  lowDetail = false,
) {
  const geometry = new ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel * 1.5,
    bevelSegments: lowDetail ? 2 : geometrySettings.bevelSegments,
    curveSegments: lowDetail ? 10 : geometrySettings.curveSegments,
    steps: 1,
  });
  // Original SVG is y-down; invert once, centered on exact reviewed bounds. No path edits.
  geometry.applyMatrix4(new Matrix4().makeScale(0.02, -0.02, 0.02));
  geometry.translate(
    -(symbolBounds.x + symbolBounds.width / 2) * 0.02,
    (symbolBounds.y + symbolBounds.height / 2) * 0.02,
    -depth * 0.01,
  );
  // Baking a reflection into vertices reverses triangle winding. Reverse every triangle
  // (all attributes together) so front caps remain outward-facing after the SVG y flip.
  for (const attribute of Object.values(geometry.attributes)) {
    for (let vertex = 0; vertex < attribute.count; vertex += 3) {
      for (let component = 0; component < attribute.itemSize; component++) {
        const a = (vertex + 1) * attribute.itemSize + component;
        const b = (vertex + 2) * attribute.itemSize + component;
        const value = attribute.array[a]!;
        attribute.array[a] = attribute.array[b]!;
        attribute.array[b] = value;
      }
    }
  }
  // Drop only zero-area triangulation artifacts, without simplifying any source outline.
  const position = geometry.getAttribute('position');
  const kept: number[] = [];
  const groups = geometry.groups.map((group) => ({ ...group }));
  geometry.clearGroups();
  for (const group of groups) {
    const start = kept.length;
    for (let i = group.start; i < group.start + group.count; i += 3) {
      const ax = position.getX(i + 1) - position.getX(i),
        ay = position.getY(i + 1) - position.getY(i),
        az = position.getZ(i + 1) - position.getZ(i);
      const bx = position.getX(i + 2) - position.getX(i),
        by = position.getY(i + 2) - position.getY(i),
        bz = position.getZ(i + 2) - position.getZ(i);
      if (Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx) > 1e-10)
        kept.push(i, i + 1, i + 2);
    }
    geometry.addGroup(start, kept.length - start, group.materialIndex);
  }
  for (const [name, attribute] of Object.entries(geometry.attributes)) {
    const values = new Float32Array(kept.length * attribute.itemSize);
    for (let i = 0; i < kept.length; i++) {
      const start = kept[i]! * attribute.itemSize;
      values.set(
        attribute.array.subarray(start, start + attribute.itemSize),
        i * attribute.itemSize,
      );
    }
    geometry.setAttribute(
      name,
      new Float32BufferAttribute(values, attribute.itemSize, attribute.normalized),
    );
  }
  // SVGLoader extrusion UVs retain source coordinates. Normalize them so the local
  // micrograin actually covers the cap instead of sampling one clamped texture edge.
  const uv = geometry.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(
      i,
      (uv.getX(i) - symbolBounds.x) / symbolBounds.width,
      (uv.getY(i) - symbolBounds.y) / symbolBounds.height,
    );
  }
  // Smooth curved walls/bevels, but keep architectural front/back faces exactly planar.
  // Smoothing caps across a thin outline creates false pillow-like diagonal highlights.
  const capNormals = geometry.getAttribute('normal').array.slice();
  toCreasedNormals(geometry, Math.PI / 3);
  const normals = geometry.getAttribute('normal');
  for (const group of geometry.groups) {
    if (group.materialIndex !== 0) continue;
    for (let i = group.start * 3; i < (group.start + group.count) * 3; i++) {
      normals.array[i] = capNormals[i]!;
    }
  }
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

export function topologyReport(shapes: Shape[]) {
  return shapes.map((shape) => {
    const contour = shape.extractPoints(geometrySettings.curveSegments);
    const signedArea = (points: Vector2[]) =>
      points.reduce((area, p, index) => {
        const next = points[(index + 1) % points.length]!;
        return area + p.x * next.y - next.x * p.y;
      }, 0) / 2;
    return {
      outline: contour.shape.length,
      winding: Math.sign(signedArea(contour.shape)),
      holes: contour.holes.map((hole) => ({
        points: hole.length,
        winding: Math.sign(signedArea(hole)),
      })),
    };
  });
}
