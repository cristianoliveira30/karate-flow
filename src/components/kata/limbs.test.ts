import { test } from 'node:test';
import assert from 'node:assert/strict';
import { limbs, type Stance } from './limbs.ts';

const front: Stance = { deep: true, wide: false, front: 'l' };
const kiba: Stance = { deep: false, wide: true, front: 'l' };
const none = { twist: 0, look: 0 };

test('a punch: the arm in the name, straight ahead', () => {
  const { l, r } = limbs('Migi chudan oi-zuki', front);
  assert.equal(l, undefined);
  assert.ok(r!.h[1] < -70 && !r!.open && !r!.over);
  assert.deepEqual(limbs('Hidari chudan oi-zuki', front).l!.h, [-r!.h[0], r!.h[1]]);
});
test('blocks: the shoulder of the blocking arm leads; the rising one is over the head', () => {
  assert.ok(limbs('Hidari gedan-barai', front).twist > 0 && limbs('Migi gedan-barai', front).twist < 0);
  assert.equal(limbs('Migi jodan age-uke', front).r!.over, true);
  assert.equal(limbs('Hidari chudan shuto-uke', front).l!.open, true);
});
test('two actions: each with its own side, or the second with the first one’s', () => {
  const two = limbs('Hidari osae-uke + Migi tate-nukite', front);
  assert.ok(two.l && two.r!.open && two.r!.h[1] < two.l.h[1]);
  const kick = limbs('Migi yoko-geri keage + uraken-uchi', { ...front, deep: false });
  assert.equal(kick.kick!.side, 'r');
  assert.ok(kick.kick!.at[0] > 90 && kick.r!.h[0] > 60 && !kick.l);
  assert.deepEqual(Object.keys(limbs('Hidari sukui-uke, migi gedan-barai', front)).includes('l'), false);
});
test('both arms at once', () => {
  for (const name of ['Morote-zuki', 'Gedan juji-uke', 'Jodan juji-uke', 'Mawashi-uke', 'Ryoken kakiwake-uke']) {
    const { l, r } = limbs(name, front);
    assert.deepEqual(l!.h, [-r!.h[0], r!.h[1]], name);
  }
  assert.ok(limbs('Migi chudan morote-uke', front).l);
});
test('kicks go out from the side in the name', () => {
  assert.deepEqual(limbs('Hidari mae-geri', front).kick, { side: 'l', at: [-8, -104] });
  assert.equal(limbs('Migi hiza-geri', front).kick!.knee, true);
});
test('feet side by side: the technique goes to its own side, and so do the eyes', () => {
  const s = limbs('Hidari gedan-barai', kiba);
  assert.ok(s.l!.h[0] < -60 && s.look < 0);
  assert.equal(limbs('Kao muki', { ...kiba, front: 'r' }).look, 80);
});
test('the technique settles a name with one action that says less', () => {
  assert.ok(limbs('Migi jodan', front, 'age-uke').r!.over);
});
test('nothing is drawn when the name doesn’t tell', () => {
  for (const name of ['Yoko sashi-ashi', 'Ryoken koshi-gamae', 'Hazushi-waza', 'Oi-zuki', 'Migi koho tsuki-age', 'Mizu-nagare no kamae'])
    assert.deepEqual(limbs(name, front), none, name);
  const nami = limbs('Migi nami-gaeshi + sokumen-uke', kiba); // here the block is the other arm's
  assert.ok(nami.kick && !nami.l && !nami.r);
});
