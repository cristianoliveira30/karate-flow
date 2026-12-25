// What the kata player and the small embusen drawings need from a sequence. Build, browser and kata-path.test.ts share it.
import { DIRS, bounds, type Dir } from './embusen.ts';

type Pt = [number, number]; // steps: [right, forward]
type Foot = { x: number; y: number; ang: number; ponta: boolean };
export type Move = { pos: Pt; dir: Dir };

/** SVG units per step. A long stance is one step long and two shoulders deep, so the planted foot really stays put. */
export const STEP = 100;
const SHOULDER = STEP / 2;

const ahead = (d: Dir): Pt => [Math.sin((DIRS[d] * Math.PI) / 180), Math.cos((DIRS[d] * Math.PI) / 180)];
const cross = (a: Pt, b: Pt) => a[0] * b[1] - a[1] * b[0];
const round = (n: number) => Math.round(n * 100) / 100 || 0;

/**
 * The line walked in each movement, from the start (0,0) facing n. When a turn also changes lines, the body cuts the
 * corner but the embusen doesn't: the leg goes through the point where the old line meets the new one. Only when the
 * step ends going forward: stepping aside or back while facing elsewhere (Saifa) is a straight diagonal.
 */
export function legs(seq: Move[]): Pt[][] {
  let from: Move = { pos: [0, 0], dir: 'n' };
  return seq.map((to) => {
    const [p, q, u, v] = [from.pos, to.pos, ahead(from.dir), ahead(to.dir)];
    from = to;
    if (p[0] === q[0] && p[1] === q[1]) return [];
    const k = cross(u, v);
    if (Math.abs(k) < 1e-6) return [p, q];
    const t = cross([q[0] - p[0], q[1] - p[1]], v) / k;
    const c: Pt = [round(p[0] + t * u[0]), round(p[1] + t * u[1])];
    const between = (i: 0 | 1) => c[i] >= Math.min(p[i], q[i]) - 0.05 && c[i] <= Math.max(p[i], q[i]) + 0.05;
    const apart = (a: Pt) => Math.hypot(a[0] - c[0], a[1] - c[1]) > 0.1;
    const forward = (q[0] - c[0]) * v[0] + (q[1] - c[1]) * v[1] > 0;
    return between(0) && between(1) && apart(p) && apart(q) && forward ? [p, c, q] : [p, q];
  });
}

/**
 * The sequence on the embusen itself. `pos` says where the body really ends up, and since one foot always stays put that
 * wanders up to a foot's length off the line; the drawing on the floor doesn't. So parallel lines this close become one.
 */
export function tidy<T extends Move>(seq: T[]): T[] {
  const NEAR = 0.3;
  const lines = ([0, 1] as const).map((axis) => {
    const at = seq.flatMap((m, i) => {
      const from = seq[i - 1]?.pos ?? [0, 0];
      const along = Math.abs(m.pos[1 - axis] - from[1 - axis]), aside = Math.abs(m.pos[axis] - from[axis]);
      return along >= 0.5 && aside <= NEAR ? [m.pos[axis]] : [];
    }).sort((a, b) => a - b);
    const groups: number[][] = [];
    for (const v of at) (groups.length && v - groups.at(-1)![0] <= NEAR + 0.01 ? groups.at(-1)! : groups[groups.push([]) - 1]).push(v);
    return groups.map((g) => { const mean = (g[0] + g.at(-1)!) / 2; return Math.abs(mean) <= NEAR ? 0 : round(mean); });
  });
  const snap = (v: number, axis: 0 | 1) => {
    const near = lines[axis].filter((l) => Math.abs(l - v) <= NEAR + 0.01).sort((a, b) => Math.abs(a - v) - Math.abs(b - v));
    return near[0] ?? v;
  };
  return seq.map((m) => (DIRS[m.dir] % 90 ? m : { ...m, pos: [snap(m.pos[0], 0), snap(m.pos[1], 1)] })); // the diagonals are short: they stay
}

/** Drawing area with a margin around every position; `at` turns steps into SVG units (forward = up). */
export function plan(seq: Move[], margin: number, min = 0) {
  const b = bounds(seq);
  const w = Math.max(b.maxX - b.minX + 2 * margin, min), h = Math.max(b.maxY - b.minY + 2 * margin, min);
  const cx = (b.minX + b.maxX) / 2, cy = (b.minY + b.maxY) / 2;
  const at = ([x, y]: Pt): Pt => [round((x - cx + w / 2) * STEP), round((cy - y + h / 2) * STEP)];
  return { w: round(w * STEP), h: round(h * STEP), at, d: (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${at(p).join(' ')}`).join('') };
}

/** Both feet around the body's centre, facing up, in SVG units. The data has the left foot in front; `lado: dir` mirrors it. */
export function stanceFeet(pes: { esq: Foot; dir: Foot }, peso: number, lado: 'esq' | 'dir') {
  const m = lado === 'dir' ? -1 : 1;
  const mx = (pes.esq.x + pes.dir.x) / 2, my = (pes.esq.y + pes.dir.y) / 2;
  const put = (f: Foot, w: number) => ({ x: round((f.x - mx) * m * SHOULDER), y: round((my - f.y) * SHOULDER), a: f.ang * m || 0, w, tip: f.ponta });
  const front = put(pes.esq, peso), back = put(pes.dir, 100 - peso);
  return m === 1 ? { l: front, r: back } : { l: back, r: front };
}

/** Which action of its count each movement is: counts 1, 2, 2, 3 -> [1/1, 1/2, 2/2, 1/1]. */
export const parts = (seq: { n: number }[]) =>
  seq.map((m, i) => ({ part: seq.slice(0, i + 1).filter((o) => o.n === m.n).length, of: seq.filter((o) => o.n === m.n).length }));

/** The movements that mark the drawing on the floor: the kiai, then the ends and corners of the line, far enough apart to be read. */
export function stations(seq: (Move & { kiai?: boolean })[]): number[] {
  const at = (i: number): Pt => (i < 0 ? [0, 0] : seq[i].pos);
  const walked = seq.map((_, i) => i).filter((i) => Math.hypot(at(i)[0] - at(i - 1)[0], at(i)[1] - at(i - 1)[1]) > 0.2);
  const corner = (i: number) => {
    const next = walked[walked.indexOf(i) + 1];
    if (next === undefined) return true;
    const u: Pt = [at(i)[0] - at(i - 1)[0], at(i)[1] - at(i - 1)[1]], v: Pt = [at(next)[0] - at(next - 1)[0], at(next)[1] - at(next - 1)[1]];
    return (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v) < 0.9;
  };
  const out: number[] = [];
  for (const i of [...seq.flatMap((m, i) => (m.kiai ? [i] : [])), ...walked.filter(corner)])
    // the body stands on the start: only a kiai may come close to it
    if (Math.hypot(...at(i)) > (seq[i].kiai ? 0.35 : 0.55) && out.map(at).every(([x, y]) => Math.hypot(x - at(i)[0], y - at(i)[1]) > 0.45)) out.push(i);
  return out.sort((a, b) => a - b);
}
