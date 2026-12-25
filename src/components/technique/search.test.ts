import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchIndex, searchMatches } from './search.ts';

test('technique search ignores accents, case and hyphens, and needs every word', () => {
  const index = searchIndex(['Mae-geri', '前蹴り', 'Chute frontal', 'Defesa média', 'Keri-waza']);
  for (const q of ['mae-geri', 'MAE GERI', 'maegeri', 'mae keri', 'media', 'média', 'frontal chute', '前蹴り', '  ', 'mae-']) assert.ok(searchMatches(index, q), q);
  assert.equal(searchMatches(index, 'mae zuki'), false);
});
