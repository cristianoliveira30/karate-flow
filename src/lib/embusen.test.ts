import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bounds, turn } from './embusen.ts';

test('turn: short way round', () => {
  assert.equal(turn('n', 'l'), 90);
  assert.equal(turn('n', 'o'), -90);
  assert.equal(turn('no', 'ne'), 90);
  assert.equal(Math.abs(turn('n', 's')), 180);
  assert.equal(turn('s', 's'), 0);
});
test('bounds include the start', () => {
  assert.deepEqual(bounds([{ pos: [-2, 0] }, { pos: [1, 4] }]), { minX: -2, maxX: 1, minY: 0, maxY: 4 });
});
