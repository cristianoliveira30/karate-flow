import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countStep, inStyle, matchOf, readLink, type Step } from './match.ts';

const start = { kind: 'start' } as const;
const sw = { kind: 'switch' } as const;
const next = { kind: 'next' } as const;
const hit = (pts: number): { kind: Step['kind']; via: { pts: number } } => ({ kind: 'move', via: { pts } });

const land = { kind: 'move', state: null, via: { pts: 1 } } as const;
const hold = { kind: 'hold', state: 'curta/neutro' } as const;
const end = { kind: 'end', state: null } as const;

test('wkf: points stay with the fighter who scored, whoever you are playing', () => {
  assert.deepEqual(matchOf([start]), { side: 0, score: [0, 0], exchange: 1, winner: null, falls: [0, 0], taken: [0, 0] });
  assert.deepEqual(matchOf([start, hit(3)]).score, [3, 0]);
  assert.deepEqual(matchOf([start, hit(3), next, sw, hit(2)]).score, [3, 2]);
  const m = matchOf([start, hit(3), next, sw, hit(2), next, sw, hit(1)]);
  assert.deepEqual([m.side, m.score, m.exchange], [0, [4, 2], 3]);
});
test('wkf: a lead of 8 ends the match, 8 points alone do not', () => {
  assert.equal(matchOf([start, hit(3), next, hit(3), next, hit(1)]).winner, null);
  assert.equal(matchOf([start, hit(3), next, hit(3), next, hit(2)]).winner, 0);
  assert.equal(matchOf([start, sw, hit(3), next, hit(3), next, hit(3)]).winner, 1);
  assert.equal(matchOf([start, sw, hit(1), next, sw, hit(3), next, hit(3), next, hit(2)]).winner, null); // 8 x 1
});
test('queda: no points; an ippon ends it, and so do two waza-ari of the same side', () => {
  const up = { kind: 'next', fall: 'wazaari' } as const;
  assert.deepEqual(matchOf([start, hit(3), next, hit(3), next, hit(3)], 'queda').score, [0, 0]);
  assert.equal(matchOf([start, hit(0), up], 'queda').winner, null);
  assert.equal(matchOf([start, hit(0), up, sw, hit(0), up], 'queda').winner, null); // one each
  assert.equal(matchOf([start, sw, hit(0), { kind: 'end', fall: 'ippon' }], 'queda').winner, 1);
  assert.deepEqual(countStep([start, hit(0)], 'wazaari'), { kind: 'next', state: 'media/neutro', fall: 'wazaari' });
  assert.deepEqual(countStep([start, hit(0), up, hit(0)], 'wazaari'), { kind: 'end', state: null, fall: 'wazaari' });
  assert.equal(countStep([start, hit(0)], 'ippon').kind, 'end');
});
test('tradicional: a hit is taken, not scored, and does not end the fight', () => {
  const m = matchOf([start, land, hold, land], 'tradicional');
  assert.deepEqual([m.taken, m.score, m.winner], [[0, 2], [0, 0], null]);
});
test('tradicional: you can take hits, answer and still be the one standing', () => {
  const took = [start, sw, land, hold]; // the opponent hits you, you stay up
  assert.deepEqual(matchOf(took, 'tradicional').taken, [1, 0]);
  assert.equal(matchOf(took, 'tradicional').side, 0); // your turn
  const m = matchOf([...took, sw, land, hold, land, end], 'tradicional');
  assert.deepEqual([m.taken, m.winner], [[2, 1], 0]);
  assert.equal(matchOf([start, sw, land, end], 'tradicional').winner, 1); // you don't get up
});
test('readLink: style and state, invalid values ignored', () => {
  const styles = ['shotokan', 'goju-ryu', 'kyokushin', 'todos'] as const;
  const states = { 'lateral/ataque': { estilos: ['shotokan', 'goju-ryu', 'kyokushin'] }, 'kakie/neutro': { estilos: ['goju-ryu'] } };
  const read = (q: string) => readLink(q, states, styles);
  assert.deepEqual(read(''), { style: 'shotokan', state: null });
  assert.deepEqual(read('?estado=lateral/ataque&estilo=goju-ryu'), { style: 'goju-ryu', state: 'lateral/ataque' });
  assert.deepEqual(read('?estado=lateral%2Fataque'), { style: 'shotokan', state: 'lateral/ataque' });
  assert.deepEqual(read('?estado=kakie/neutro'), { style: 'goju-ryu', state: 'kakie/neutro' });
  assert.deepEqual(read('?estado=kakie/neutro&estilo=shotokan'), { style: 'shotokan', state: null });
  assert.deepEqual(read('?estado=toString&estilo=judo'), { style: 'shotokan', state: null });
});
test('inStyle: "todos" takes everything', () => {
  assert.equal(inStyle({ estilos: ['kyokushin'] }, 'todos'), true);
  assert.equal(inStyle({ estilos: ['kyokushin'] }, 'shotokan'), false);
});
test('inStyle: what only the tournament forbids comes back to Kyokushin in traditional mode', () => {
  const grab = { estilos: ['shotokan'], livre: true } as const;
  assert.equal(inStyle(grab, 'kyokushin'), false);
  assert.equal(inStyle(grab, 'kyokushin', true), true);
  assert.equal(inStyle(grab, 'goju-ryu', true), false);
});
