// How the body gets from one movement of a kata to the next, on the floor: x to the right, y down (forward is up), 100 = one
// step, the start at 0,0. The build works out every step (choreo); the browser asks for the instants between two (frame).
import { DIRS, turn, type Dir } from '../../lib/embusen.ts';
import { STEP, stanceFeet, type Move } from '../../lib/kata-path.ts';
import type { Arm, Limbs, Side } from './limbs.ts';

type Pt = [number, number];
type Pes = Parameters<typeof stanceFeet>[0];
export type Foot = { x: number; y: number; a: number; w: number; tip: boolean; /** held out in a kick */ out?: boolean };
/** Angles run on (never wrapped), so halfway between two steps is always on the way the body really turns. */
export type Step = {
  l: Foot; r: Foot; h: number; twist: number; look: number; arms: { l?: Arm; r?: Arm };
  /** the foot that moves (the other one is the pivot); both = a slide or a jump, with the leading foot first */
  move: Side | 'both' | ''; lead?: Side; jump?: boolean;
  via: { l?: Pt; r?: Pt }; // where a moving foot passes halfway
  kick?: { side: Side; at: Pt; knee?: boolean; stays: boolean };
};
export type Input = Move & { giro?: number; pes: Pes; peso: number; lado: 'esq' | 'dir'; limbs: Limbs; jump?: boolean };

const STAY = 0.12 * STEP; // below this a foot hasn't moved
const SLIDE = 0.55 * STEP; // when even the quieter foot goes this far, there is no pivot (a standing leg gets more: it can't hop)
const CLEAR = 0.24 * STEP; // how close a foot passes to the standing one
const sides = ['l', 'r'] as const;
const other = (s: Side): Side => (s === 'l' ? 'r' : 'l');
const rot = ([x, y]: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
const round = (n: number) => Math.round(n * 10) / 10 || 0;

/** The foot that stays: the one that moves least, or the back one. A foot in the air or about to kick can't be it. */
export function pivotOf(from: { l: Foot; r: Foot }, to: { l: Foot; r: Foot }, front: Side, kicks?: Side): Side | undefined {
  const free = (s: Side) => s !== kicks && from[s].w > 0 && to[s].w > 0;
  const way = (s: Side) => dist(from[s], to[s]) + Number(s === front);
  const best = sides.filter(free).sort((a, b) => way(a) - way(b))[0];
  const limit = sides.every(free) ? SLIDE : 0.6 * STEP;
  return best && way(best) <= limit ? best : undefined;
}

/**
 * Halfway point of the moving foot. Seen from the body, each foot stays on its own side of the other one (or in front of it,
 * when it crosses), so the way it swings round the pivot follows from the turn. The closer it goes past, the more it is drawn in.
 */
export function halfway(side: Side, a: Pt, b: Pt, pivot: Pt, from: number, by: number): Pt {
  const [u, v]: Pt[] = [[a[0] - pivot[0], a[1] - pivot[1]], [b[0] - pivot[0], b[1] - pivot[1]]];
  if (Math.hypot(a[0] - b[0], a[1] - b[1]) < STAY) return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const compass = (p: Pt) => (Math.atan2(p[0], -p[1]) * 180) / Math.PI;
  const mid = side === 'l' ? -90 : 90;
  const own = (deg: number) => ((((deg - mid + 180) % 360) + 360) % 360) - 180 + mid;
  const sweep = by + own(compass(v) - from - by) - own(compass(u) - from);
  const far = (Math.hypot(...u) + Math.hypot(...v)) / 2;
  const near = Math.abs(sweep) < 180 ? far * Math.cos((sweep * Math.PI) / 360) ** 2 : 0;
  const p = rot([0, -Math.max(near, Math.min(CLEAR, far))], compass(u) + sweep / 2);
  return [pivot[0] + p[0], pivot[1] + p[1]];
}

/** Step 0 is the ready position (`yoi`), step i the i-th movement. */
export function choreo(yoi: { pes: Pes; peso: number }, seq: Input[]): Step[] {
  const all: Input[] = [{ ...yoi, pos: [0, 0], dir: 'n' as Dir, lado: 'esq', limbs: { twist: 0, look: 0 } }, ...seq];
  let h = 0;
  const steps: Step[] = all.map((m, i) => {
    const by = i ? (m.giro ?? turn(all[i - 1].dir, m.dir)) : 0;
    h += by;
    const f = stanceFeet(m.pes, m.peso, m.lado);
    // on one leg, pos is the standing foot, not the middle
    const stand = f.l.w === 0 ? f.r : f.r.w === 0 ? f.l : { x: 0, y: 0 };
    const put = (foot: Foot): Foot => {
      const [x, y] = rot([foot.x - stand.x, foot.y - stand.y], h);
      return { ...foot, x: x + m.pos[0] * STEP, y: y - m.pos[1] * STEP, a: foot.a + h };
    };
    const { l, r, kick, twist, look } = m.limbs;
    const stays = !!kick && f[kick.side].w === 0; // still on one leg at the end: the kick is the picture
    return { l: put(f.l), r: put(f.r), h, twist, look, arms: { l, r }, move: '', via: {}, jump: m.jump, kick: kick && { ...kick, stays } };
  });

  // who moves
  steps.slice(1).forEach((s, i) => {
    const p = steps[i];
    const kicks = s.kick?.side;
    if (!kicks && sides.every((f) => dist(p[f], s[f]) < STAY && !p[f].w === !s[f].w)) return;
    // the same stance, further on
    const slid = !kicks && dist(p.l, s.l) > 0.4 * STEP && dist({ x: s.l.x - p.l.x, y: s.l.y - p.l.y }, { x: s.r.x - p.r.x, y: s.r.y - p.r.y }) < STAY;
    const pivot = slid ? undefined : pivotOf(p, s, seq[i].lado === 'dir' ? 'r' : 'l', kicks);
    s.move = pivot ? other(pivot) : 'both';
    if (pivot) return;
    const down = sides.find((f) => s[other(f)].w === 0); // to one leg: the leg it stands on lands first
    const [gx, gy] = [s.l.x + s.r.x - p.l.x - p.r.x, s.l.y + s.r.y - p.l.y - p.r.y];
    s.lead = down ?? (p.l.x * gx + p.l.y * gy > p.r.x * gx + p.r.y * gy ? 'l' : 'r');
  });

  // The content gives the middle of the feet on a tidy line; a foot that really stays put makes the line wander a little. So each
  // spot where a foot rests is one unknown, and the stances (firmly) and the line (loosely) pull on it until it settles.
  const spot = { l: [0], r: [0] };
  steps.slice(1).forEach((s, i) => sides.forEach((f) => { spot[f][i + 1] = spot[f][i] + Number(s.move === f || s.move === 'both'); }));
  const want = steps.map((s) => ({ l: { ...s.l }, r: { ...s.r } }));
  const line = (i: number) => (i ? 0.12 : 4); // yoi is on the start, whatever comes next
  for (let n = 0; n < 200; n++) {
    for (const f of sides) {
      const o = other(f);
      const sum: [number, number, number][] = [];
      steps.forEach((s, i) => {
        const [x, y, k] = (sum[spot[f][i]] ??= [0, 0, 0]);
        const w = want[i], L = line(i);
        sum[spot[f][i]] = [x + s[o].x + w[f].x - w[o].x + L * w[f].x, y + s[o].y + w[f].y - w[o].y + L * w[f].y, k + 1 + L];
      });
      steps.forEach((s, i) => { const [x, y, k] = sum[spot[f][i]]; s[f].x = x / k; s[f].y = y / k; });
    }
  }

  steps.forEach((s, i) => {
    for (const f of sides) {
      const foot = s[f], stand = s[other(f)];
      const p = steps[i - 1];
      if (s.kick?.side === f) {
        const [x, y] = rot(s.kick.at, s.h);
        s.kick.at = [round(stand.x + x), round(stand.y + y)];
        if (s.kick.stays) Object.assign(foot, { x: s.kick.at[0], y: s.kick.at[1], out: !s.kick.knee });
      }
      foot.x = round(foot.x); foot.y = round(foot.y); foot.a = round(foot.a);
      if (p && (s.move === f || s.move === 'both')) {
        // with no pivot, the feet travel round the point between them
        const c = s.move === 'both' ? { x: (p[f].x + foot.x) / 2, y: (p[f].y + foot.y) / 2 } : undefined;
        s.via[f] = c ? [round(c.x), round(c.y)] : halfway(f, [p[f].x, p[f].y], [foot.x, foot.y], [stand.x, stand.y], p.h, s.h - p.h).map(round) as Pt;
      }
    }
  });
  return steps;
}

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const snap = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3); // still, sudden, still
const part = (t: number, a: number, b: number) => snap(clamp((t - a) / (b - a)));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixPt = (a: Pt, b: Pt, t: number): Pt => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
/** The curve from a to b that is at `via` halfway. */
const curve = (a: Pt, via: Pt, b: Pt, t: number): Pt => {
  const u = 1 - t;
  return [0, 1].map((i) => u * u * a[i] + 2 * u * t * (2 * via[i] - (a[i] + b[i]) / 2) + t * t * b[i]) as Pt;
};

export type Frame = {
  l: { x: number; y: number; a: number; /** 0 on the floor … 1 up */ up: number }; r: Frame['l'];
  x: number; y: number; hips: number; chest: number; head: number;
  arms: { l?: { e: Pt; h: Pt; on: number }; r?: { e: Pt; h: Pt; on: number } };
};
const HIP: Record<Side, { e: Pt; h: Pt }> = { l: { e: [-29, 16], h: [-21, -4] }, r: { e: [29, 16], h: [21, -4] } };

/** Step i at instant t: 0 is the step before it at rest, 1 is this one at rest. The eyes go first, then the hips, the arm last. */
export function frame(steps: Step[], i: number, t: number): Frame {
  const s = steps[i], p = steps[i - 1] ?? s;
  const go = part(t, 0, 0.92);
  const foot = (f: Side, t: number) => {
    const a: Pt = [p[f].x, p[f].y], b: Pt = [s[f].x, s[f].y];
    const turned = mix(p[f].a, s[f].a, part(t, 0, 0.8));
    const kick = s.kick?.side === f ? s.kick : undefined;
    let at: Pt, up = 0;
    if (kick) {
      if (s.move === 'both') t = clamp((t - 0.4) / 0.6); // the other foot lands first
      const chamber: Pt = s.via[f] ?? b; // knee up beside the standing leg, out, back in, down
      const out = kick.stays ? part(t, 0.4, 0.95) : part(t, 0.3, 0.58);
      const lift = part(t, 0, kick.stays ? 0.5 : 0.35);
      at = mixPt(mixPt(a, chamber, lift), kick.at, out);
      up = p[f].w ? lift : 1;
      if (!kick.stays) { const down = part(t, 0.62, 1); at = mixPt(at, b, down); up *= 1 - down; }
    } else {
      const k = s.move === 'both' && !s.jump ? (s.lead === f ? part(t, 0, 0.66) : part(t, 0.3, 0.96)) : go;
      at = s.via[f] ? curve(a, s.via[f]!, b, k) : mixPt(a, b, k);
      up = Math.max(s.via[f] ? Math.sin(Math.PI * k) * (s.jump ? 1 : 0.5) : 0, p[f].w ? 0 : 1 - k, s[f].w ? 0 : k);
    }
    return { x: at[0], y: at[1], a: turned, up };
  };
  const feet = { l: foot('l', t), r: foot('r', t) };

  // the body sits over the feet, by weight, and goes over the pivot on the way
  const share = (q: Step) => (q.l.w === 0 || q.r.w === 0 ? q.l.w / 100 : mix(0.5, q.l.w / 100, 0.6));
  let onL = mix(share(p), share(s), go);
  if (s.move === 'l' || s.move === 'r') onL = mix(onL, s.move === 'l' ? 0 : 1, Math.sin(Math.PI * go) * 0.55);
  const hips = mix(p.h, s.h, part(t, 0, 0.8));
  const arms: Frame['arms'] = {};
  for (const f of sides) {
    const a = p.arms[f], b = s.arms[f];
    if (!a && !b) continue;
    const back = part(t, 0, 0.6), hit = part(t, 0.42, 1);
    const pose = (k: 'e' | 'h') => mixPt(mixPt((a ?? HIP[f])[k], HIP[f][k], back), (b ?? HIP[f])[k], hit);
    arms[f] = { e: pose('e'), h: pose('h'), on: Math.max(a ? 1 - back : 0, b ? hit : 0) };
  }
  return {
    ...feet, arms, hips,
    x: mix(feet.r.x, feet.l.x, onL), y: mix(feet.r.y, feet.l.y, onL),
    chest: hips + mix(p.twist, s.twist, part(t, 0.15, 0.95)),
    head: mix(p.h + p.look, s.h + s.look, part(t, 0, 0.6)),
  };
}
