import { test } from 'node:test';
import assert from 'node:assert/strict';
import { choreo, frame, halfway, pivotOf, type Foot, type Input, type Step } from './motion.ts';

const foot = (x: number, y: number, ang: number) => ({ x, y, ang, ponta: false });
const hachiji = { pes: { esq: foot(-0.5, 0, -30), dir: foot(0.5, 0, 30) }, peso: 50 };
const zenkutsu = { pes: { esq: foot(-0.5, 2, 5), dir: foot(0.5, 0, 30) }, peso: 60 };
const crane = { pes: { esq: { ...foot(0.05, 0.15, 0), ponta: true }, dir: foot(0.1, 0, 0) }, peso: 0 };
const still = { twist: 0, look: 0 };
const mv = (dir: Input['dir'], pos: [number, number], lado: 'esq' | 'dir', more: Partial<Input> = {}): Input => ({ ...zenkutsu, dir, pos, lado, limbs: still, ...more });
// Heian Shodan, movements 1 to 3, 5, 6; then 9, 10 further on
const start = [mv('o', [-0.5, 0], 'esq'), mv('o', [-1.5, 0], 'dir'), mv('l', [-0.5, 0], 'dir', { giro: 180 }), mv('l', [0.5, 0], 'esq'), mv('n', [0, 0.5], 'esq')];
const gap = (a: Foot, b: Foot) => Math.hypot(a.x - b.x, a.y - b.y);
const track = (steps: Step[], i: number, f: 'l' | 'r') => Array.from({ length: 41 }, (_, k) => frame(steps, i, k / 40)[f]);

test('pivot: the foot that moves least stays exactly where it is, at every instant', () => {
  const steps = choreo(hachiji, start);
  assert.deepEqual(steps.map((s) => s.move), ['', 'l', 'r', 'r', 'l', 'l']);
  steps.slice(1).forEach((s, i) => {
    const pivot = s.move === 'l' ? 'r' : 'l';
    for (const f of track(steps, i + 1, pivot)) assert.deepEqual([f.x, f.y], [s[pivot].x, s[pivot].y]);
  });
});
test('pivot: a foot in the air or kicking never is; when both would do, the back one', () => {
  const at = (l: number, r: number, w = 50) => ({ l: { x: 0, y: l, a: 0, w, tip: false }, r: { x: 50, y: r, a: 0, w: 100 - w, tip: false } });
  assert.equal(pivotOf(at(0, 100), at(10, 0), 'r'), 'l');
  assert.equal(pivotOf(at(0, 100, 0), at(10, 60), 'l'), 'r');
  assert.equal(pivotOf(at(0, 100), at(10, 60), 'l', 'l'), 'r');
  assert.equal(pivotOf(at(0, 100), at(25, 125), 'l'), 'r');
  assert.equal(pivotOf(at(0, 100), at(80, 200), 'l'), undefined);
});
test('the line and the stances hold although the pivots do', () => {
  const steps = choreo(hachiji, start);
  assert.ok(Math.abs(steps[0].l.x + 25) < 6 && Math.abs(steps[0].r.x - 25) < 6, 'yoi is on the start');
  start.forEach((m, i) => {
    const s = steps[i + 1];
    assert.ok(Math.hypot((s.l.x + s.r.x) / 2 - m.pos[0] * 100, (s.l.y + s.r.y) / 2 + m.pos[1] * 100) < 55, `movement ${i + 1} left the line`);
    assert.ok(Math.abs(gap(s.l, s.r) - 112) < 20, `movement ${i + 1}: stance`);
  });
});
test('a step passes close to the standing foot, on its own side', () => {
  const [x, y] = halfway('r', [25, 100], [25, -100], [-25, 0], 0, 0);
  assert.ok(x > -5 && x < 5 && Math.abs(y) < 1);
  const [lx] = halfway('l', [-25, 100], [-25, -100], [25, 0], 0, 0);
  assert.ok(lx < 5 && lx > -5);
});
test('a turn swings the foot round the pivot on the side giro says', () => {
  // 180° from west to east, right foot in front, pivot on the left one: clockwise goes past the north
  assert.ok(halfway('r', [-100, -25], [100, 25], [0, 0], 270, 180)[1] < 0);
  assert.ok(halfway('r', [-100, -25], [100, 25], [0, 0], 270, -180)[1] > 0);
  // Heian Shodan 10: 270° left, the back foot goes round behind; the short way would take it past the front
  const [behind, before] = [-270, 90].map((by) => halfway('l', [-50, 100], [100, -50], [0, 0], 0, by));
  assert.ok(behind[0] + behind[1] > 0 && before[0] + before[1] < 0);
});
test('giro decides how far the body turns, and the angles never jump', () => {
  const steps = choreo(hachiji, [mv('n', [0, 0.5], 'dir'), mv('l', [0.5, 1], 'esq', { giro: -270 })]);
  assert.equal(steps[2].h, -270);
  assert.ok(frame(steps, 2, 0.4).hips < -45);
});
test('no pivot: a jump moves both feet together, a slide one after the other', () => {
  const far = [mv('n', [0, 0.5], 'esq'), mv('n', [0, 2.5], 'dir', { jump: true })];
  assert.equal(choreo(hachiji, far)[2].move, 'both');
  const slide = choreo(hachiji, [mv('n', [0, 0.5], 'esq'), mv('n', [0, 1], 'esq')]);
  assert.deepEqual([slide[2].move, slide[2].lead], ['both', 'l']);
  assert.ok(Math.abs(gap(slide[2].l, slide[1].l) - 50) < 15);
});
test('one leg: the standing foot is the pivot, before and after a kick; a kick that lands comes back to its stance', () => {
  const kick = { ...still, kick: { side: 'r' as const, at: [8, -104] as [number, number] } };
  const steps = choreo(hachiji, [mv('n', [0, 0.5], 'esq'), mv('n', [-0.25, 1], 'dir', { ...crane, limbs: kick }), mv('n', [0, 1.5], 'dir'), mv('n', [0, 2.5], 'esq', { limbs: { ...still, kick: { side: 'l', at: [-8, -104] } } })]);
  assert.deepEqual(steps.map((s) => s.move).slice(2), ['r', 'r', 'l']);
  assert.ok(steps[2].l.y - steps[2].r.y > 100 && steps[2].r.out);
  const last = track(steps, 4, 'l');
  assert.ok(Math.max(...last.map((f) => f.up)) === 1 && last.at(-1)!.up === 0);
});
test('every step starts where the one before ended', () => {
  const steps = choreo(hachiji, start);
  for (let i = 1; i < steps.length; i++) {
    const [a, b] = [frame(steps, i - 1, 1), frame(steps, i, 0)];
    for (const f of ['l', 'r'] as const) assert.ok(Math.hypot(a[f].x - b[f].x, a[f].y - b[f].y) < 0.01);
    assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 0.01 && a.head === b.head);
  }
});
