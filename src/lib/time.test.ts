import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseTime } from './time.ts';

test('parseTime', () => {
  assert.equal(parseTime('0:22'), 22);
  assert.equal(parseTime('12:35'), 755);
  assert.equal(parseTime('1:02:03'), 3723);
  for (const bad of ['', '1:60', '90', '1:2', 'a:bc', '1:02:60']) assert.ok(Number.isNaN(parseTime(bad)), bad);
});
