import type { Point } from "./types";

export function deCasteljau(points: Point[], t: number): Point {
  let level = points.map(p => ({ ...p }));

  while (level.length > 1) {
    level = level.slice(0, -1).map((p, i) => ({
      x: (1 - t) * p.x + t * level[i + 1].x,
      y: (1 - t) * p.y + t * level[i + 1].y,
    }));
  }

  return level[0];
}
