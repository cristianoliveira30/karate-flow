import { test } from 'node:test';
import assert from 'node:assert/strict';
import { legalInKnockdown, wkfPoints } from './points.ts';

test('wkfPoints: yuko, waza-ari, ippon', () => {
  assert.equal(wkfPoints('tsuki', 'chudan', 'media/neutro', true), 1);
  assert.equal(wkfPoints('uchi', 'jodan', 'media/neutro', true), 1);
  assert.equal(wkfPoints('keri', 'chudan', 'media/neutro', true), 2);
  assert.equal(wkfPoints('keri', 'jodan', 'media/neutro', true), 3);
  assert.equal(wkfPoints('tsuki', 'chudan', 'caido/ataque', true), 3);
});
test('wkfPoints: low kicks, elbows, sweeps score nothing', () => {
  assert.equal(wkfPoints('keri', 'gedan', 'curta/neutro', true), 0);
  assert.equal(wkfPoints('uchi', 'chudan', 'curta/neutro', false), 0);
  assert.equal(wkfPoints('nage', undefined, 'media/neutro', true), 0);
});
test('knockdown: no hands to the head, kicks allowed', () => {
  assert.equal(legalInKnockdown('tsuki', 'jodan'), false);
  assert.equal(legalInKnockdown('uchi', 'jodan'), false);
  assert.equal(legalInKnockdown('tsuki', 'chudan'), true);
  assert.equal(legalInKnockdown('keri', 'jodan'), true);
});
