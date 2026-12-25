// What the arms and legs do in a movement, read from its Japanese name ("Migi chudan oi-zuki", "Hidari osae-uke + Migi tate-nukite").
// Seen from above, facing up, in floor units (100 = one step) around the body. What the name doesn't say is not drawn.
export type Side = 'l' | 'r';
type Pt = [number, number];
/** Elbow and hand; `open` hand instead of fist, `over` = above the head. */
export type Arm = { e: Pt; h: Pt; open?: boolean; over?: boolean };
/** Where the foot gets to, from the standing foot. `knee`: only the knee goes out. */
export type Kick = { side: Side; at: Pt; knee?: boolean };
export type Limbs = { l?: Arm; r?: Arm; kick?: Kick; /** shoulders against the hips, clockwise */ twist: number; look: number };

// written for the right arm; the left one is the mirror
const FRONT: [RegExp, Arm][] = [
  [/gedan (shuto|tettsui)-uchi/, { e: [20, -30], h: [6, -52] }],
  [/gedan-(barai|uke)/, { e: [23, -28], h: [25, -62] }],
  [/age-uke|jodan uke/, { e: [33, -10], h: [-13, -17], over: true }],
  [/morote-uke|(uchi|soto|haiwan)-uke/, { e: [26, -25], h: [17, -52] }],
  [/(shuto|kake|haishu)(-| mawashi-)uke/, { e: [27, -26], h: [15, -58], open: true }],
  [/nagashi-uke/, { e: [30, -22], h: [-6, -24], open: true }],
  [/osae-uke/, { e: [30, -14], h: [-14, -34], open: true }],
  [/hiji-uke/, { e: [44, -10], h: [21, 6] }],
  [/kagi-zuki/, { e: [28, -27], h: [-26, -27] }],
  [/ura-zuki/, { e: [20, -20], h: [5, -46] }],
  [/nukite/, { e: [14, -40], h: [2, -78], open: true }],
  [/zuki/, { e: [14, -40], h: [2, -78] }],
  [/(uraken|tettsui)-uchi/, { e: [21, -34], h: [6, -62] }],
  [/(shuto|haito)-uchi/, { e: [30, -34], h: [2, -64], open: true }],
  [/ushiro-enpi/, { e: [27, 36], h: [21, 4] }],
  [/enpi|hiji-ate/, { e: [6, -44], h: [-18, -22] }],
];
// feet side by side: these go out to the arm's own side
const SIDE: [RegExp, Arm][] = [
  [/gedan-barai/, { e: [46, -10], h: [68, -14] }],
  [/(uraken|tettsui)-uchi|sokumen-zuki/, { e: [50, -6], h: [78, -3] }],
  [/(shuto|kake|haishu)-uke|shuto-uchi/, { e: [50, -8], h: [76, -5], open: true }],
];
const BOTH: [RegExp, Arm][] = [
  [/jodan juji-uke/, { e: [28, -14], h: [-7, -24], open: true, over: true }],
  [/juji/, { e: [22, -28], h: [-8, -56] }],
  [/kakiwake-uke/, { e: [29, -24], h: [30, -52] }],
  [/mawashi-uke/, { e: [24, -30], h: [12, -58], open: true }],
  [/morote-zuki/, { e: [18, -40], h: [12, -76] }],
];
const KICK: [RegExp, Pt, boolean?][] = [
  [/nami-gaeshi/, [14, -12]],
  [/ashi-barai/, [-16, -58]],
  [/hiza-geri/, [12, -36], true],
  [/yoko-geri/, [104, 0]],
  [/mikazuki-geri/, [-8, -84]],
  [/mae-geri/, [8, -104]],
];

const find = <T extends [RegExp, ...unknown[]]>(table: T[], name: string) => table.find(([re]) => re.test(name));
const mirror = ([x, y]: Pt, side: Side): Pt => [side === 'r' ? x : -x || 0, y];
const arm = (a: Arm, side: Side): Arm => ({ ...a, e: mirror(a.e, side), h: mirror(a.h, side) });

export type Stance = { /** feet next to each other, apart */ wide: boolean; /** one foot clearly ahead */ deep: boolean; front: Side };

/** `tecnica` (its id) settles a name with one action that the tables don't know. */
export function limbs(nome: string, stance: Stance, tecnica = ''): Limbs {
  const out: Limbs = { twist: 0, look: 0 };
  // in this pair the blocking hand ends above the forehead
  const name = nome.toLowerCase().replace(/shuto-uke(?= \+ \w+ jodan shuto-uchi)/, 'age-uke');
  const { wide, deep, front } = stance;
  if (name === 'kao muki') return { ...out, look: front === 'r' ? 80 : -80 };

  let side: Side | undefined;
  const parts = name.split(/\s*[+,]\s*/);
  for (const part of parts) {
    const own: Side | undefined = /\bmigi\b/.test(part) ? 'r' : /\bhidari\b/.test(part) ? 'l' : undefined;
    side = own ?? side;
    const both = !own && find(BOTH, part);
    if (both) { out.l = arm(both[1], 'l'); out.r = arm(both[1], 'r'); continue; }
    if (!side) continue;
    const other: Side = side === 'r' ? 'l' : 'r';

    const kick = find(KICK, part);
    if (kick) { out.kick = { side, at: mirror(kick[1], side), ...(kick[2] && { knee: true }) }; continue; }
    if (/manji-uke/.test(part)) { // one arm low in front, the other high behind
      out[side] = arm({ e: [23, -28], h: [25, -62] }, side);
      out[other] = arm({ e: [34, 12], h: [30, 40] }, other);
      continue;
    }
    const yoko = out.kick && /yoko-geri/.test(name); // hand and foot go out together, to the same side
    const beside = (wide || yoko) && find(SIDE, part);
    if (beside) { out[side] = arm(yoko ? { e: [48, -20], h: [74, -20] } : beside[1], side); out.look = side === 'r' ? 80 : -80; continue; }
    // a short punch from the far arm in a square stance goes to a side the name doesn't give
    if (wide && !/jodan/.test(part) && /ura-zuki/.test(part)) continue;
    const known = find(FRONT, part) ?? (parts.length === 1 ? find(FRONT, tecnica) : undefined);
    if (!known) continue;
    out[side] = arm(known[1], side);
    if (/morote-uke/.test(part)) out[other] = arm({ e: [27, -10], h: [-12, -29] }, other); // the fist that backs the forearm
    const s = side === 'r' ? 1 : -1;
    if (/ushiro-enpi/.test(part) && out[other]) out[other] = arm({ e: [8, -26], h: [-34, 2] }, other); // that punch goes over the shoulder
    else if (/(enpi|hiji-ate)$/.test(part)) out.twist = -40 * s;
    else if (deep && /(-barai|-uke| uke)$/.test(part)) out.twist = -38 * s; // hanmi: the blocking shoulder leads
    else if (deep && /zuki|nukite|-uchi/.test(part)) out.twist = -8 * s;
  }
  if (parts.length > 1) out.twist = 0;
  return out;
}
