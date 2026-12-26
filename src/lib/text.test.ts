import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clip, howTo } from './text.ts';

test('clip: short stays, long ends at a sentence or a word, never above the limit', () => {
  assert.equal(clip('Curto.', 20), 'Curto.');
  assert.equal(clip('Uma frase. Outra frase longa.', 16), 'Uma frase.');
  assert.equal(clip('Oi. Uma frase bem comprida, sem fim', 28), 'Oi. Uma frase bem comprida…');
  for (let n = 12; n < 60; n++) assert.ok(clip('Um soco, um passo, um chute. E mais um golpe que chega? Sim, chega ao fim.', n).length <= n);
});

test('howTo: the search phrase in both languages', () => {
  assert.equal(howTo('Mae-geri', 'pt'), 'Como fazer mae-geri');
  assert.equal(howTo('Mae-geri', 'en'), 'How to do mae-geri');
});
