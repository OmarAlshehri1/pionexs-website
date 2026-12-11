import { ExtrudeGeometry, Matrix4, Shape, Vector2 } from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

export const symbolBounds = { x: 465.34927, y: 354.07813, width: 149.30214, height: 179.79688 };
export const geometrySettings = { depth: 14, bevel: 0.22, curveSegments: 10, bevelSegments: 3 };

export function symbolShapes(svg: string): Shape[] {
  const parsed = new SVGLoader().parse(svg);
  // SVGLoader resolves nonzero winding and holes; keep every disconnected original outline.
  return parsed.paths.flatMap((path) => SVGLoader.createShapes(path));
}

export function extrudeSymbol(
  shapes: Shape[],
  bevel = geometrySettings.bevel,
  depth = geometrySettings.depth,
) {
  const geometry = new ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel * 1.5,
    bevelSegments: geometrySettings.bevelSegments,
    curveSegments: geometrySettings.curveSegments,
    steps: 1,
  });
  // Original SVG is y-down; invert once, centered on exact reviewed bounds. No path edits.
  geometry.applyMatrix4(new Matrix4().makeScale(0.02, -0.02, 0.02));
  geometry.translate(
    -(symbolBounds.x + symbolBounds.width / 2) * 0.02,
    (symbolBounds.y + symbolBounds.height / 2) * 0.02,
    -depth * 0.01,
  );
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
