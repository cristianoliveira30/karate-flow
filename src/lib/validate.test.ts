import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transitionsOf, validate, type Kata, type Situation, type Technique } from './validate.ts';

// Minimal fixtures: only the fields validate() reads.
const all = ['shotokan', 'goju-ryu', 'kyokushin'];
const ref = (...ids: string[]) => ids.map((id) => ({ id }));
const sit = (id: string, estilos = all) => ({ id, data: { papeis: { ataque: {}, neutro: {} }, estilos, categoria: 'distancia', ordem: id.charCodeAt(0), videos: [] } }) as unknown as Situation;
const tec = (id: string, over: object = {}, tr: object = {}) =>
  ({ id, data: { tipo: 'tsuki', estilos: all, bases: [], contras: [], encadeia: [], vitais: [], nos_estilos: {}, videos: [], wkf: true,
    transicoes: [{ id: `${id}-1`, de: 'a/neutro', para: null, alvo: 'chudan', exige: [], ...tr }], ...over } }) as unknown as Technique;
const kata = (seq: object[], movimentos: number, over: object = {}) =>
  ({ id: 'k', data: { estilo: 'shotokan', ordem: 1, videos: [], equivalentes: [], tecnicas: [], bases: [], movimentos, ...over,
    sequencia: seq.map((m) => ({ base: { id: 'b' }, dir: 'n', pos: [0, 0], ...m })) } }) as unknown as Kata;
const run = (tecnicas: Technique[], katas: Kata[] = [], situacoes = [sit('a')]) =>
  validate({ situacoes, tecnicas, katas, bases: [{ id: 'b', data: { estilos: ['shotokan'] } }] as never, condicoes: [], vitais: [] });

test('valid content has no problems', () => {
  assert.deepEqual(run([tec('t')], [kata([{ n: 1 }, { n: 1 }, { n: 2 }], 2)]), []);
});
test('broken references and states', () => {
  const p = run([tec('t', { contras: ref('x1'), encadeia: ref('x2'), bases: ref('x3') }, { de: 'zz/neutro', exige: ref('x4') })]);
  assert.equal(p.length, 5, String(p));
  assert.match(run([tec('t', {}, { de: 'a/defesa' })]).join(), /não tem o papel "defesa"/);
});
test('kyokushin: a hand to the head cannot score; a kick can', () => {
  assert.match(run([tec('t', {}, { alvo: 'jodan' })]).join(), /falta no Kyokushin/);
  assert.deepEqual(run([tec('t', {}, { alvo: 'jodan', estilos: ['shotokan'] })]), []);
  assert.deepEqual(run([tec('t', { tipo: 'keri' }, { alvo: 'jodan' })]), []);
});
test('styles must match between technique, transition and situation', () => {
  assert.match(run([tec('t', { estilos: ['shotokan'] }, { estilos: ['goju-ryu'] })]).join(), /não está nos estilos/);
  assert.match(run([tec('t')], [], [sit('a', ['goju-ryu'])]).join(), /não existe em shotokan/);
});
test('only strikes score, and need a target', () => {
  assert.match(run([tec('t', { tipo: 'uke' })]).join(), /termina em ponto/);
  assert.match(run([tec('t', {}, { alvo: undefined })]).join(), /exige "alvo"/);
});
test('kata count: no gaps, ends at the official number', () => {
  assert.match(run([], [kata([{ n: 1 }, { n: 3 }], 3)]).join(), /pula de 1 para 3/);
  assert.match(run([], [kata([{ n: 1 }], 21)]).join(), /diz 21/);
});
test('kata movements: references, turn, distance and stance', () => {
  const p = run([], [kata([{ n: 1, base: { id: 'x1' }, tecnica: { id: 'x2' } }], 1)]).join();
  assert.match(p, /"x1" não existe/);
  assert.match(p, /"x2" não existe/);
  assert.match(run([], [kata([{ n: 1, dir: 'l', giro: 180 }], 1)]).join(), /giro 180 não leva/);
  assert.deepEqual(run([], [kata([{ n: 1, dir: 'l', giro: -270 }], 1)]), []);
  assert.match(run([], [kata([{ n: 1, pos: [0, 15] }], 1)]).join(), /longe demais/);
  assert.match(run([], [kata([{ n: 1 }], 1, { estilo: 'goju-ryu' })]).join(), /a base b não é de goju-ryu/);
});
test('repeated ids and orders', () => {
  assert.match(run([tec('t'), tec('u', {}, { id: 't-1' })]).join(), /id de transição repetido/);
  assert.match(run([], [kata([], 0), kata([], 0)]).join(), /"ordem" 1 já é de k/);
  assert.match(run([], [], [sit('a'), sit('a')]).join(), /já é de a/);
});
test('nothing points at itself', () => {
  assert.match(run([tec('t', { contras: ref('t') })]).join(), /contras: aponta para si mesmo/);
  assert.match(run([tec('t', { encadeia: ref('t') })]).join(), /encadeia: aponta para si mesmo/);
  assert.match(run([tec('t', {}, { para: 'a/neutro' })]).join(), /sai e chega em "a\/neutro"/);
});
test('nos_estilos only has styles of the technique', () => {
  assert.match(run([tec('t', { estilos: ['shotokan'], nos_estilos: { 'goju-ryu': {} } })]).join(), /nos_estilos: goju-ryu/);
});
test('knees and elbows never score in WKF', () => {
  assert.match(run([tec('hiza-geri', { tipo: 'keri' })]).join(), /não pontuam na WKF/);
  assert.match(run([tec('hiji-ate', { wkf: false }, { wkf: true })]).join(), /não pontuam na WKF/);
  assert.deepEqual(run([tec('hiji-ate', { wkf: false })]), []);
});
test('a video segment ends inside the video', () => {
  assert.match(run([tec('t', { videos: [{ youtube: 'x', inicio: '0:10', fim: '2:00', duracao: '1:30' }] })]).join(), /termina depois/);
});
test('transitionsOf fills in styles and points', () => {
  const first = (over: object, tr: object = {}) => transitionsOf(tec('t', over, tr))[0];
  assert.deepEqual(first({ estilos: ['shotokan'] }).estilos, ['shotokan']);
  assert.equal(first({}).pontos, 1);
  assert.equal(first({}, { estilos: ['kyokushin'] }).pontos, 0, 'knockdown has no points');
  assert.equal(first({}, { wkf: false }).pontos, 0, 'the path overrides the technique');
  assert.equal(first({ wkf: false }, { wkf: true }).pontos, 1);
  assert.equal(first({}, { para: 'a/neutro' }).pontos, 0, 'only a landing scores');
});
// Astro only warns about these: the last one silently wins
test('no repeated ids in the single-file collections', () => {
  for (const name of ['bases', 'condicoes', 'vitais']) {
    const ids = [...readFileSync(new URL(`../content/${name}.yaml`, import.meta.url), 'utf8').matchAll(/^- (?:\{ *)?id: *([\w-]+)/gm)].map((m) => m[1]);
    assert.ok(ids.length, name);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], name);
  }
});
