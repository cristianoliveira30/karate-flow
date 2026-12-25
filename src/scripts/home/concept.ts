// The three Ks: each drawing plays along with the scroll. Stats count up when they appear.
// Static markup is every drawing finished; here we rewind them.
import { gsap, ScrollTrigger, reducedMotion } from '../motion';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin); // home only, so not in motion.ts

const root = document.querySelector<HTMLElement>('[data-concept]');
if (root && !reducedMotion) init(root);

function init(root: HTMLElement) {
  for (const el of root.querySelectorAll<HTMLElement>('[data-count]')) {
    const end = Number(el.textContent);
    const o = { v: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 2, ease: 'expo.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); } }),
    });
  }

  const part = (k: string) => {
    const box = root.querySelector<HTMLElement>(`[data-k="${k}"]`)!;
    const all = <T extends Element = SVGPathElement>(sel: string) => [...box.querySelectorAll<T>(sel)];
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: box.querySelector('.diagram'), start: 'top 72%', end: 'center 48%', scrub: 0.8 },
    });
    return { all, tl, one: <T extends Element = SVGPathElement>(sel: string) => all<T>(sel)[0], caption: box.querySelector<HTMLElement>('.k__caption')! };
  };

  // kihon: attempt after attempt, each closer to the clean line; then the force runs from the floor to the fist
  {
    const { all, one, tl, caption } = part('kihon');
    const [line, dot, nodes, labels] = [one('[data-trace]'), one('[data-dot]'), all('[data-node]'), all('[data-label]')];
    const text = caption.dataset.countText!;
    const reps = { n: 1 };
    gsap.set(dot, { x: 70, y: 600, visibility: 'visible' });
    tl.from(all('[data-attempt]'), { drawSVG: 0, duration: 0.8, stagger: 0.07 }, 0)
      .to(reps, { n: 1000, duration: 1.7, ease: 'power2.in', onUpdate: () => { caption.textContent = text.replace('{n}', Math.round(reps.n).toLocaleString(document.documentElement.lang)); } }, 0)
      .from(line, { drawSVG: 0, duration: 1, ease: 'power2.in' }, 1.7)
      .to(dot, { motionPath: { path: line, start: 0, end: 1 }, duration: 1, ease: 'power2.in' }, 1.7);
    labels.forEach((l, i) => tl.from(l, { opacity: 0.25, duration: 0.12 }, 1.7 + Math.sqrt(i / 3) * 0.95));
    tl.from(nodes[3], { scale: 0, transformOrigin: '50% 50%', duration: 0.15, ease: 'back.out(3)' }, 2.65);
  }

  // kata: a dot walks the 21 movements and says which one it is on
  {
    const { all, one, tl, caption } = part('kata');
    const [line, dot] = [one('[data-trace]'), one('[data-dot]')];
    const moves: { n: number; nome: string; kiai: boolean; end: number }[] = JSON.parse(caption.dataset.moves!);
    const done = caption.textContent;
    const walk = { p: 0 };
    const length = line.getTotalLength();
    gsap.set(dot, { visibility: 'visible' });
    const show = () => {
      const { x, y } = line.getPointAtLength(length * walk.p);
      gsap.set(dot, { x, y });
      const m = moves.find((k) => k.end >= walk.p - 0.001)!;
      caption.textContent = walk.p > 0.999 ? done : `${m.n} · ${m.nome}${m.kiai ? ' · kiai' : ''}`;
    };
    show();
    tl.fromTo(line, { drawSVG: 0 }, { drawSVG: '100%', duration: 3 }, 0).to(walk, { p: 1, duration: 3, onUpdate: show }, 0);
    for (const m of moves.filter((k) => k.kiai))
      tl.from(all(`[data-kiai="${m.n}"]`), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.12 }, m.end * 3);
  }

  // kumite: they kick, you sweep, you punch
  {
    const { all, one, tl } = part('kumite');
    const [hit, a3, a2, a1] = all('[data-label]');
    tl.from(one('[data-attack]'), { drawSVG: 0, duration: 1, ease: 'power2.in' }, 0.2)
      .from(a1, { opacity: 0.2, duration: 0.2 }, 0.2)
      .from(one('[data-block]'), { drawSVG: 0, autoAlpha: 0, duration: 0.25 }, 0.8)
      .from(a2, { opacity: 0.2, duration: 0.2 }, 0.8)
      .from(one('[data-punch]'), { drawSVG: 0, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, 1.3)
      .from(a3, { opacity: 0.2, duration: 0.2 }, 1.3)
      .from(one('[data-hit]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, 1.98)
      .from(hit, { opacity: 0.2, duration: 0.2 }, 1.98)
      .to({}, { duration: 0.3 });
  }
}
