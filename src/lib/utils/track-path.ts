/** Pista do painel. As curvas são amostradas em JS para funcionar igual no servidor e no navegador. */
export const TRACK_VIEWBOX = { width: 350, height: 176 };
export const TRACK_PATH = "M24 146 C70 150 78 96 128 98 S196 146 236 108 S262 38 326 30";

type Point = readonly [number, number];

const CURVES: readonly (readonly [Point, Point, Point, Point])[] = [
  [[24, 146], [70, 150], [78, 96], [128, 98]],
  [[128, 98], [178, 100], [196, 146], [236, 108]],
  [[236, 108], [276, 70], [262, 38], [326, 30]],
];
const STEPS = 60;

function bezier([a, b, c, d]: (typeof CURVES)[number], t: number): Point {
  const u = 1 - t;
  const mix = (axis: 0 | 1) =>
    u ** 3 * a[axis] + 3 * u * u * t * b[axis] + 3 * u * t * t * c[axis] + t ** 3 * d[axis];
  return [mix(0), mix(1)];
}

const table = (() => {
  const points: { x: number; y: number; length: number }[] = [{ x: 24, y: 146, length: 0 }];
  for (const curve of CURVES) {
    for (let step = 1; step <= STEPS; step++) {
      const [x, y] = bezier(curve, step / STEPS);
      const last = points[points.length - 1]!;
      points.push({ x, y, length: last.length + Math.hypot(x - last.x, y - last.y) });
    }
  }
  return points;
})();

const round = (value: number) => Math.round(value * 100) / 100;

export function trackPointAt(percent: number): { x: number; y: number } {
  const total = table[table.length - 1]!.length;
  const target = (Math.min(100, Math.max(0, percent)) / 100) * total;
  const index = Math.max(1, table.findIndex((point) => point.length >= target));
  const from = table[index - 1]!;
  const to = table[index]!;
  const ratio = (target - from.length) / (to.length - from.length);
  return { x: round(from.x + (to.x - from.x) * ratio), y: round(from.y + (to.y - from.y) * ratio) };
}
