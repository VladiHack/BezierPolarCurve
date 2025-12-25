import type { Point } from "./types";

export function polarPoint(
  b: Point,
  db: Point,
  t: number,
  t1: number,
  degree: number
): Point {
  return {
    x: b.x + ((t1 - t) / degree) * db.x,
    y: b.y + ((t1 - t) / degree) * db.y,
  };
}
