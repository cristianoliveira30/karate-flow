import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { usedKanji } from './kanji.ts';

test('the kanji font has every Japanese character the site uses', () => {
  const inFont = new Set(readFileSync(new URL('../assets/kanji.txt', import.meta.url), 'utf8').trim());
  const missing = [...usedKanji()].filter((c) => !inFont.has(c));
  assert.deepEqual(missing, [], 'run `pnpm kanji` to add them to the font');
});
