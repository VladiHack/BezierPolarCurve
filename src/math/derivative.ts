import type { Point } from "./types";

export function derivativeControlPoints(points: Point[]): Point[] {
  const n = points.length - 1;
  return points.slice(0, -1).map((p, i) => ({
    x: n * (points[i + 1].x - p.x),
    y: n * (points[i + 1].y - p.y),
  }));
}
