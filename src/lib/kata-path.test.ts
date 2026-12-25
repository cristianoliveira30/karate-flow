import { test } from 'node:test';
import assert from 'node:assert/strict';
import { legs, parts, plan, stanceFeet, stations, tidy, type Move } from './kata-path.ts';

const leg = (from: Move, to: Move) => legs([from, to])[1];

test('legs: straight steps, and no leg when the body stays', () => {
  assert.deepEqual(legs([{ pos: [-1, 0], dir: 'o' }])[0], [[0, 0], [-1, 0]]);
  assert.deepEqual(leg({ pos: [-2, 0], dir: 'o' }, { pos: [0, 0], dir: 'l' }), [[-2, 0], [0, 0]]);
  assert.deepEqual(leg({ pos: [0, 0], dir: 'l' }, { pos: [0, 0], dir: 'n' }), []);
});
test('legs: a turn onto another line goes through the corner', () => {
  assert.deepEqual(leg({ pos: [1, 0], dir: 'l' }, { pos: [0, 1], dir: 'n' }), [[1, 0], [0, 0], [0, 1]]);
  assert.deepEqual(leg({ pos: [-1.7, 0.7], dir: 'no' }, { pos: [0, 0], dir: 'l' }), [[-1.7, 0.7], [-1, 0], [0, 0]]);
});
test('legs: sideways steps (Tekki, Saifa) and corners outside the way stay straight', () => {
  assert.deepEqual(leg({ pos: [1, 0], dir: 'n' }, { pos: [2, 0], dir: 'n' }), [[1, 0], [2, 0]]);
  assert.deepEqual(leg({ pos: [0, 0], dir: 'n' }, { pos: [1, 1], dir: 'no' }), [[0, 0], [1, 1]]);
  assert.deepEqual(legs([{ pos: [0.7, 0.7], dir: 'o' }])[0], [[0, 0], [0.7, 0.7]]); // aside, facing the other way
});
test('plan: forward is up and the margin surrounds everything', () => {
  const p = plan([{ pos: [2, 1], dir: 'n' }], 1);
  assert.deepEqual([p.w, p.h, p.at([0, 0]), p.at([2, 1])], [400, 300, [100, 200], [300, 100]]);
  assert.deepEqual([plan([], 1, 3).w, plan([], 1, 3).at([0, 0])], [300, [150, 150]]);
});
test('stanceFeet: mirrored by the front foot; the planted foot of a long step does not move', () => {
  const pes = { esq: { x: -0.5, y: 2, ang: 5, ponta: false }, dir: { x: 0.5, y: 0, ang: 30, ponta: false } };
  const left = stanceFeet(pes, 60, 'esq'), right = stanceFeet(pes, 60, 'dir');
  assert.deepEqual([left.l, left.r], [{ x: -25, y: -50, a: 5, w: 60, tip: false }, { x: 25, y: 50, a: 30, w: 40, tip: false }]);
  assert.deepEqual([right.l.x, right.l.y, right.l.a, right.r.x, right.r.y], [-25, 50, -30, 25, -50]);
  assert.equal(right.l.y - 100, left.l.y); // one step further on, the left foot is where it was
});
test('parts: several actions in one count', () => {
  assert.deepEqual(parts([{ n: 1 }, { n: 2 }, { n: 2 }]), [{ part: 1, of: 1 }, { part: 1, of: 2 }, { part: 2, of: 2 }]);
});
test('stations: kiai first, then ends and corners, never one on top of another', () => {
  const line = (pos: [number, number], kiai = false) => ({ pos, dir: 'n' as const, kiai });
  assert.deepEqual(stations([line([0, 1]), line([0, 2]), line([0, 3], true), line([1, 3]), line([1.3, 3]), line([0, 3])]), [2, 4]);
});
test('tidy: the body wanders a little, the line on the floor doesn’t; diagonals stay', () => {
  const seq: Move[] = [{ pos: [-1.3, 0], dir: 'o' }, { pos: [0.7, -0.25], dir: 'l' }, { pos: [-0.1, 1.2], dir: 'n' }, { pos: [1.5, 3.85], dir: 'l' }, { pos: [-0.5, 4.1], dir: 'o' }, { pos: [0.1, 2.7], dir: 's' }, { pos: [0.3, 0.3], dir: 'ne' }];
  assert.deepEqual(tidy(seq).map((m) => m.pos), [[-1.3, 0], [0.7, 0], [0, 1.2], [1.5, 4.1], [-0.5, 4.1], [0, 2.7], [0.3, 0.3]]);
});
