// The map: follows the explorer's style and the mode, traces a situation's paths on hover/focus, sends clicks to the
// explorer, and draws the lines in on scroll, column by column.
import { gsap, reducedMotion, ScrollTrigger } from '../motion';
import { fill } from '../../i18n/fill';
import { modo } from '../modo';
import { GOTO_EVENT, STYLE_EVENT, type Rules } from './match';

interface Text { stats: string[]; names: string[]; change: string; hint: string; out: string; in: string; none: string; finish: Record<Rules, string>; end: Record<Rules, string> }

export function initMap(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>('[data-map]')!;
  const caption = root.querySelector<HTMLElement>('[data-map-caption]')!;
  const styleLink = root.querySelector<HTMLElement>('[data-map-style]')!;
  const statsEl = root.querySelector<HTMLElement>('[data-map-stats]')!;
  const text: Text = JSON.parse(root.querySelector('[data-map-text]')!.textContent!);
  const styles = root.dataset.styles!.split(' ');
  const counted = [...root.querySelectorAll<HTMLElement | SVGElement>('[data-n]')];
  const nodes = [...svg.querySelectorAll<SVGGElement>('.map-node')];
  const byId = new Map(nodes.map((n) => [n.dataset.id!, n]));
  const end = nodes.at(-1)!;
  const edges = [...svg.querySelectorAll<SVGPathElement>('path[data-from]')].map((el) => ({
    el, from: el.dataset.from!, to: el.dataset.to!, hit: el.dataset.to === end.dataset.id,
    paths: el.dataset.paths!.split(' ').map((p) => ({ from: p[0], to: p[1], views: +p.slice(2) })),
    n: 0,
  }));
  let style = 'todos';
  const rules = (): Rules => (modo() === 'tradicional' ? 'tradicional' : style === 'kyokushin' ? 'queda' : 'wkf');
  /** One view per style, and one more: Kyokushin outside its tournament. */
  const view = () => (rules() === 'tradicional' && style === 'kyokushin' ? styles.length : styles.indexOf(style));

  // ---- one style at a time ----
  function show() {
    const v = view();
    for (const el of counted) el.classList.toggle('is-off', el.dataset.n!.split(' ')[v] === '0');
    for (const e of edges) {
      e.n = e.paths.filter((p) => p.views & (1 << v)).length;
      e.el.classList.toggle('is-off', !e.n);
    }
    // clear at rest: paths with several techniques, and the busiest way out of each situation
    const best = new Map<string, (typeof edges)[number]>();
    for (const e of edges) if (!e.hit && e.n > (best.get(e.from)?.n ?? 0)) best.set(e.from, e);
    for (const e of edges) e.el.classList.toggle('is-faint', e.hit ? e.n < 4 : e.n < 3 && best.get(e.from) !== e);
    root.querySelectorAll('[data-map-finish]').forEach((l) => (l.textContent = text.finish[rules()]));
    statsEl.textContent = text.stats[v];
    styleLink.textContent = fill(text.change, { style: text.names[styles.indexOf(style)] });
    trace(null);
  }

  // ---- tracing: a situation, or one side of it ----
  function trace(el: SVGElement | null) {
    const node = el?.closest<SVGGElement>('.map-node');
    svg.classList.toggle('is-tracing', !!node);
    nodes.forEach((n) => n.classList.remove('is-on'));
    edges.forEach((e) => e.el.classList.remove('is-on'));
    if (!node) return void (caption.textContent = text.hint);
    const id = node.dataset.id!;
    const link = el!.closest('a');
    const role = link?.dataset.role;
    const v = view();
    const has = (e: (typeof edges)[number], key: 'from' | 'to') =>
      e.n > 0 && e[key] === id && e.paths.some((p) => p.views & (1 << v) && (!role || p[key] === role));
    const own = edges.filter((e) => has(e, 'from') || has(e, 'to'));
    node.classList.add('is-on');
    for (const e of own) {
      e.el.classList.add('is-on');
      byId.get(e.from)!.classList.add('is-on');
      byId.get(e.to)!.classList.add('is-on');
    }
    if (node === end) return void (caption.textContent = text.end[rules()]);
    const nameOf = (x: string) => byId.get(x)!.querySelector('a')?.dataset.label ?? text.finish[rules()];
    const list = (key: 'from' | 'to', other: 'from' | 'to') => [...new Set(own.filter((e) => has(e, key)).map((e) => nameOf(e[other])))].join(', ');
    const [out, into] = [list('from', 'to'), list('to', 'from')];
    caption.textContent = [out && `${fill(text.out, { state: link?.dataset.label ?? nameOf(id) })} ${out}.`, into && `${text.in} ${into}.`].filter(Boolean).join(' ') || text.none;
  }
  const focused = () => (svg.contains(document.activeElement) ? (document.activeElement as SVGElement) : null);
  for (const el of [...svg.querySelectorAll<SVGElement>('.map-node a'), end]) {
    el.addEventListener('pointerenter', () => trace(el));
    el.addEventListener('focus', () => trace(el));
    el.addEventListener('blur', () => trace(null));
  }
  for (const n of nodes) n.addEventListener('pointerleave', () => trace(focused()));

  // ---- train from here (the links work as links without the explorer, and with a modifier key) ----
  const explorer = document.getElementById('explorer');
  if (explorer)
    root.addEventListener('click', (ev) => {
      const id = (ev.target as Element).closest<HTMLElement | SVGElement>('a[data-goto]')?.dataset.goto;
      if (!id || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      document.dispatchEvent(new CustomEvent(GOTO_EVENT, { detail: id }));
    });

  caption.hidden = false;
  styleLink.hidden = !explorer;
  document.addEventListener(STYLE_EVENT, (ev) => { style = (ev as CustomEvent<string>).detail; show(); });
  document.addEventListener('modochange', show);
  style = explorer?.querySelector<HTMLElement>('[data-style][aria-pressed="true"]')?.dataset.style ?? style;
  show();

  // ---- draw-in ----
  if (reducedMotion || !matchMedia('(min-width: 900px)').matches) return;
  const solid = (e: SVGElement) => e.matches('.map-edge--strike, .map-edge--hit');
  const lines = edges.map((e) => e.el);
  const dots = svg.querySelectorAll('.map-node__dot, .map-node__ring');
  const labels = svg.querySelectorAll('.map-node text, .map-roles');
  const cols = Math.max(...nodes.map((n) => +n.dataset.col!));
  // DrawSVG owns the dash pattern while it draws, so only solid lines are drawn; dashed ones fade in
  gsap.set(lines.filter(solid), { drawSVG: '0%' });
  gsap.set(lines.filter((l) => !solid(l)), { autoAlpha: 0 });
  gsap.set(dots, { scale: 0, transformOrigin: '50% 50%' });
  gsap.set(labels, { autoAlpha: 0, x: -6 });
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power2.out' },
    onComplete: () => {
      gsap.set(lines, { clearProps: 'strokeDasharray,strokeDashoffset,opacity,visibility' });
      gsap.set([...dots, ...labels], { clearProps: 'all' });
    },
  });
  const add = (targets: Element[], vars: gsap.TweenVars, at: number) => targets.length && tl.to(targets, vars, at);
  for (let c = 0; c <= cols; c++) {
    const at = c * 0.16;
    const col = nodes.filter((n) => +n.dataset.col! === c);
    const own = lines.filter((l) => +l.dataset.col! === c);
    add(col.flatMap((n) => [...n.querySelectorAll('.map-node__dot, .map-node__ring')]), { scale: 1, duration: 0.5, stagger: 0.04, ease: 'back.out(2.5)' }, at);
    add(col.flatMap((n) => [...n.querySelectorAll('text, .map-roles')]), { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.03 }, at + 0.05);
    add(own.filter(solid), { drawSVG: '100%', duration: 1.1, stagger: 0.015, ease: 'power2.inOut' }, at + 0.15);
    add(own.filter((l) => !solid(l)), { autoAlpha: 1, duration: 0.8, stagger: 0.015 }, at + 0.5);
  }
  ScrollTrigger.create({ trigger: svg, start: 'top 80%', once: true, onEnter: () => void tl.play() });
}
