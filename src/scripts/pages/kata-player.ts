// The kata player (KataPlayer.astro). Step 0 is yoi, before the first movement; step i is the i-th item of the list.
import { gsap, reducedMotion } from '../motion';
import { frame, type Step } from '../../components/kata/motion';

// Still, sudden, still. In seconds: `move` is the longest move (turning on the spot or using only the arms takes less), `hold` is
// the time to look at where it ended.
const SPEED = { normal: { move: 1.3, hold: 1.7 }, slow: { move: 3.4, hold: 2.8 } };
const SVG = (p: { x: number; y: number }) => `${p.x} ${p.y}`;
const turned = ([x, y]: [number, number], deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) };
};

const root = document.querySelector<HTMLElement>('[data-player]');
if (root) {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const all = <T extends Element = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)];
  const pair = (name: string) => ({ l: $<SVGGElement>(`[data-${name}="l"]`), r: $<SVGGElement>(`[data-${name}="r"]`) });
  const steps: Step[] = JSON.parse(root.dataset.steps!);
  const last = steps.length - 1;
  const kiais = root.dataset.kiai!.split(' ').map(Number);
  const floor = $('[data-floor]'), ring = $<SVGElement>('[data-ring]'), person = $<SVGGElement>('[data-person]');
  const feet = pair('foot'), shins = pair('shin'), arms = pair('arm'), chest = $<SVGElement>('[data-chest]'), head = $<SVGElement>('[data-head]');
  const before = [...$('[data-before]').children], traces = all<SVGPathElement>('[data-trace]'), legs = all<SVGPathElement>('[data-leg]');
  const items = all<HTMLLIElement>('[data-mv]'), box = $('[data-box]');
  const now = $('[data-now]'), slots = all('[data-to]'), at = $('[data-at]'), live = $('[data-live]');
  const scrub = $<HTMLInputElement>('[data-scrub]'), toggle = $<HTMLButtonElement>('[data-toggle]'), toggleLabel = $('[data-toggle-label]');
  const yoi = { slots: slots.map((s) => s.innerHTML), at: at.textContent! };

  let cur = 0;
  let speed: keyof typeof SPEED = 'normal';
  let playing = false;
  let beat: gsap.core.Tween | undefined, tween: gsap.core.Tween | undefined;
  const sides = ['l', 'r'] as const;

  /** What changes at once, not gradually: the weight on each foot, open hands, the arm that goes over the head. */
  let dressed: Step | undefined;
  function dress(s: Step) {
    if (s === dressed) return;
    dressed = s;
    for (const f of sides) {
      feet[f].style.setProperty('--w', String(s[f].w));
      feet[f].classList.toggle('is-tip', s[f].tip && !s[f].out);
      if (s.arms[f]) arms[f].classList.toggle('is-open', !!s.arms[f].open);
    }
    if (s.arms.l?.over || s.arms.r?.over) arms.l.before(head); else person.append(head);
  }

  /** Draws the way into step i at instant t (0…1). */
  function draw(i: number, t: number) {
    const s = steps[i], p = steps[i - 1] ?? s;
    const f = frame(steps, i, t);
    dress(t < 0.45 ? p : s);
    const on = (pt: [number, number], deg: number) => { const q = turned(pt, deg); return { x: +(f.x + q.x).toFixed(1), y: +(f.y + q.y).toFixed(1) }; };
    for (const side of sides) {
      const m = side === 'l' ? -1 : 1;
      const foot = f[side];
      feet[side].setAttribute('transform', `translate(${SVG(foot)}) rotate(${foot.a}) scale(${1 + 0.16 * foot.up})`);
      const kick = s.kick?.side === side && (s.kick.stays ? t > 0.4 : t > 0.3 && t < 0.72);
      const knee = kick && s.kick!.knee ? turned([0, -28], f.hips) : { x: 0, y: 0 };
      shins[side].classList.toggle('is-kick', kick);
      shins[side].setAttribute('d', `M${SVG(on([11 * m, 2], f.hips))}L${SVG({ x: foot.x + knee.x, y: foot.y + knee.y })}`);
      const arm = f.arms[side];
      arms[side].style.opacity = String(arm?.on ?? 0);
      if (!arm) continue;
      const elbow = on(arm.e, f.hips), hand = on(arm.h, f.hips);
      arms[side].firstElementChild!.setAttribute('d', `M${SVG(on([22 * m, 0], f.chest))}L${SVG(elbow)}L${SVG(hand)}`);
      arms[side].lastElementChild!.setAttribute('transform', `translate(${SVG(hand)}) rotate(${(Math.atan2(hand.x - elbow.x, elbow.y - hand.y) * 180) / Math.PI})`);
    }
    chest.setAttribute('transform', `translate(${SVG(f)}) rotate(${f.chest})`);
    head.setAttribute('transform', `translate(${SVG(f)}) rotate(${f.head})`);
  }

  const lasts = (i: number) => {
    const s = steps[i], p = steps[i - 1];
    const turn = Math.abs(s.h - p.h);
    return SPEED[speed].move * (s.kick || turn > 150 ? 1 : s.move ? 0.85 : 0.6);
  };

  /** Goes to step `to`; only between neighbours is there a way to show, forwards or back. */
  function moveBody(from: number, to: number) {
    tween?.progress(1); // a new step in the middle of a move starts from where that one ends
    tween = undefined;
    if (reducedMotion || Math.abs(to - from) !== 1) return draw(to, 1);
    const i = Math.max(from, to), way = { t: to > from ? 0 : 1 };
    tween = gsap.to(way, { t: 1 - way.t, duration: lasts(i), ease: 'none', onUpdate: () => draw(i, way.t), onComplete: () => draw(to, 1) });
  }

  /** The step before, left on the floor: its footprints and the way the foot took. */
  function leaveMarks(i: number) {
    if (!i) return;
    const s = steps[i], p = steps[i - 1];
    sides.forEach((f, k) => {
      before[k].setAttribute('transform', `translate(${SVG(p[f])}) rotate(${p[f].a})`);
      const v = s.via[f], to = s[f];
      const bend = v && `Q${2 * v[0] - (p[f].x + to.x) / 2} ${2 * v[1] - (p[f].y + to.y) / 2}`;
      const kick = s.kick?.side === f && !s.kick.stays && `L${s.kick.at.join(' ')}`;
      traces[k].setAttribute('d', kick ? `M${SVG(p[f])}${kick}L${SVG(to)}` : bend ? `M${SVG(p[f])}${bend} ${SVG(to)}` : '');
    });
  }

  function kiai(i: number, moving: boolean) {
    const on = kiais.includes(i);
    gsap.killTweensOf(ring);
    person.parentElement!.classList.toggle('is-kiai', on);
    if (!on) return;
    const s = steps[i], f = frame(steps, i, 1);
    const hands = sides.filter((x) => s.arms[x]);
    // it bursts where it lands: the kick or the one hand; with both hands or a block over the head, the body
    const one = hands.length === 1 && !s.arms[hands[0]]!.over && s.arms[hands[0]];
    const hand = one ? turned(one.h, f.hips) : { x: 0, y: 0 };
    const [x, y] = s.kick?.stays ? s.kick.at : [f.x + hand.x, f.y + hand.y];
    const r = one || s.kick ? 26 : hands.length === 1 ? 48 : 62;
    gsap.set(ring, { attr: { cx: x, cy: y, r }, opacity: 1 });
    if (moving && !reducedMotion) gsap.fromTo(ring, { attr: { r: 6 }, opacity: 0 }, { attr: { r }, opacity: 1, duration: 0.3, ease: 'expo.out', delay: lasts(i) * 0.72 });
  }

  /** Fills the panel with a step's texts, copied from its list item (or the ready position for 0). */
  function fillPanel(i: number) {
    slots.forEach((slot, k) => { slot.innerHTML = i ? (items[i - 1].querySelector(`[data-of="${slot.dataset.to}"]`)?.innerHTML ?? '') : yoi.slots[k]; });
  }

  function keepInView(li: HTMLElement | undefined) {
    const top = li ? li.offsetTop - (box.clientHeight - li.offsetHeight) / 2 : 0;
    box.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function go(to: number, announce = true) {
    const i = Math.max(0, Math.min(last, to));
    const from = cur;
    cur = i;
    keepInView(items[i - 1]); // it measures: before anything changes, so the browser lays the page out only once
    floor.style.setProperty('--move', `${i ? lasts(i) : 0}s`);
    root!.classList.toggle('is-on', i > 0);
    legs.forEach((l, k) => { l.classList.toggle('is-done', k < i - 1); l.classList.toggle('is-now', k === i - 1); });
    moveBody(from, i);
    leaveMarks(i);
    kiai(i, i === from + 1);
    fillPanel(i);

    items[from - 1]?.classList.remove('is-now');
    items[from - 1]?.querySelector('a')!.removeAttribute('aria-current');
    items[i - 1]?.classList.add('is-now');
    items[i - 1]?.querySelector('a')!.setAttribute('aria-current', 'step');

    const where = i ? items[i - 1].dataset.at! : yoi.at;
    const name = i ? items[i - 1].querySelector('[data-of="name"]')!.textContent : '';
    at.textContent = where;
    scrub.value = String(i);
    scrub.style.setProperty('--p', String(i / last));
    scrub.setAttribute('aria-valuetext', name ? `${where}: ${name}` : where);
    if (announce) say();
  }

  /** Read out where we are: only on a step the user asked for, never on each beat while playing. */
  function say() {
    const text = (key: string) => items[cur - 1]?.querySelector(`[data-of="${key}"]`)?.textContent ?? '';
    live.textContent = cur ? `${items[cur - 1].dataset.at}: ${text('name')}. ${text('text')}. ${text('kiai')}` : yoi.at;
  }

  function schedule(wait: number) {
    beat = gsap.delayedCall(wait, () => {
      go(cur + 1, false);
      if (cur === last) return stop();
      schedule(lasts(cur) + SPEED[speed].hold);
    });
  }
  function play() {
    playing = true;
    if (cur === last) go(0, false);
    live.textContent = '';
    toggleLabel.textContent = root!.dataset.pause!;
    root!.classList.add('is-playing');
    schedule(0.5);
  }
  function stop() {
    playing = false;
    beat?.kill();
    toggleLabel.textContent = root!.dataset.play!;
    root!.classList.remove('is-playing');
  }
  /** A step chosen by hand: playing stops, so the student can look at it. */
  const pick = (i: number, announce = true) => { stop(); go(i, announce); };

  toggle.addEventListener('click', () => { if (playing) { stop(); say(); } else play(); });
  $('[data-prev]').addEventListener('click', () => pick(cur - 1));
  $('[data-next]').addEventListener('click', () => pick(cur + 1));
  $('[data-restart]').addEventListener('click', () => pick(0));
  scrub.addEventListener('input', () => pick(Number(scrub.value), false)); // the slider already speaks its value
  items.forEach((li, k) =>
    li.querySelector('[data-of="name"]')!.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation(); // Lenis would scroll the page to the anchor
      pick(k + 1);
    }),
  );
  root.addEventListener('keydown', (e) => {
    if (e.target === scrub || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return; // the slider has its own arrows
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    pick(cur + by);
  });

  const choose = (group: HTMLElement[], chosen: HTMLElement) => group.forEach((b) => b.setAttribute('aria-pressed', String(b === chosen)));
  const speeds = all('[data-speed]'), views = all('[data-view]');
  speeds.forEach((b) => b.addEventListener('click', () => { speed = b.dataset.speed as keyof typeof SPEED; choose(speeds, b); }));
  views.forEach((b) => b.addEventListener('click', () => { floor.classList.toggle('is-front', b.dataset.view === 'front'); choose(views, b); }));

  // The panel keeps the height of its longest movement, so the controls never jump.
  function reserveHeight() {
    now.style.minHeight = '';
    let tallest = 0;
    for (let i = 0; i <= last; i++) { fillPanel(i); tallest = Math.max(tallest, now.offsetHeight); }
    now.style.minHeight = `${tallest}px`;
    fillPanel(cur);
  }
  let width = 0;
  new ResizeObserver(([entry]) => {
    if (entry.contentRect.width === width) return; // our own change of height
    width = entry.contentRect.width;
    reserveHeight();
  }).observe(now);
  document.fonts.ready.then(reserveHeight);

  draw(0, 1);
  root.classList.add('is-ready');
  const linked = items.findIndex((li) => `#${li.id}` === location.hash);
  if (linked >= 0) go(linked + 1, false);
}
