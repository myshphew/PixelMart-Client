type Point = { x: number; y: number };

/** The distance in pixels at which a pupil goes as far as it can. */
const FULL_REACH_AT = 160;

/** Where a pupil goes to look at a point, from the middle of its eye. */
export function getGaze(eye: Point, target: Point, reach: number): Point {
  const x = target.x - eye.x;
  const y = target.y - eye.y;
  const scale = reach / Math.max(Math.hypot(x, y), FULL_REACH_AT);
  return { x: x * scale, y: y * scale };
}
