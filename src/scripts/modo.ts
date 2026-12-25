// Competitive / traditional mode. The choice lives in <html data-modo> and localStorage; Base.astro applies it before paint.
// Switching shuts two dojo doors over the page, changes the room behind them, and opens them again.
// Other scripts listen to "modochange" on document and read modo().
import { reducedMotion, ScrollTrigger } from './motion';

export type Modo = 'competitivo' | 'tradicional';
const root = document.documentElement;
export const modo = (): Modo => (root.dataset.modo === 'tradicional' ? 'tradicional' : 'competitivo');

const toggle = document.querySelector<HTMLButtonElement>('.modo-toggle')!;
const sync = () => toggle.setAttribute('aria-checked', String(modo() === 'tradicional'));

function apply(next: Modo) {
  // sections above may change height: keep the one being read where it is
  const mid = innerHeight / 2;
  const reading = [...document.querySelectorAll<HTMLElement>('main section[id]')].filter((s) => {
    const r = s.getBoundingClientRect();
    return !s.closest('[data-so]') && r.height > 0 && r.top <= mid && r.bottom >= mid;
  }).at(-1);
  const before = reading?.getBoundingClientRect().top;
  if (next === 'tradicional') root.dataset.modo = next;
  else delete root.dataset.modo;
  try { localStorage.setItem('modo', next); } catch { /* storage blocked: the choice lasts for this page */ }
  sync();
  document.dispatchEvent(new CustomEvent<Modo>('modochange', { detail: next }));
  ScrollTrigger.refresh();
  if (reading && scrollY > 0) scrollBy({ top: reading.getBoundingClientRect().top - before!, behavior: 'instant' });
}

let busy = false;
export async function setModo(next: Modo) {
  if (busy || next === modo()) return;
  if (reducedMotion) return apply(next);
  busy = true;
  const doors = document.createElement('div');
  doors.className = `doors doors--${next}`;
  doors.setAttribute('aria-hidden', 'true');
  doors.innerHTML = `<i></i><i></i><p><span class="kanji" lang="ja">${next === 'tradicional' ? '武道' : '競技'}</span><span>${next === 'tradicional' ? toggle.dataset.trad : toggle.dataset.comp}</span></p>`;
  document.body.append(doors);
  const [left, right, sign] = doors.children as unknown as HTMLElement[];
  const slide = (from: string, to: string, options: KeyframeAnimationOptions) => (el: HTMLElement, side: 1 | -1) =>
    el.animate([{ transform: `translateX(calc(${side} * ${from}))` }, { transform: `translateX(calc(${side} * ${to}))` }], { fill: 'both', ...options }).finished;
  const shut = slide('100%', '0%', { duration: 380, easing: 'cubic-bezier(0.7, 0, 0.9, 0.4)' });
  await Promise.all([shut(left, -1), shut(right, 1)]); // they slam: no easing out
  doors.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(7px)' }, { transform: 'translateY(-3px)' }, { transform: 'translateY(0)' }], { duration: 160 });
  sign.animate([{ opacity: 0, transform: 'scale(1.25)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 180, fill: 'both', easing: 'cubic-bezier(0.2, 1, 0.3, 1)' });
  apply(next);
  await new Promise((ok) => setTimeout(ok, 850));
  const open = slide('0%', '100%', { duration: 620, easing: 'cubic-bezier(0.8, 0, 0.1, 1)' });
  sign.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'both' });
  await Promise.all([open(left, -1), open(right, 1)]);
  doors.remove();
  busy = false;
}

sync();
toggle.addEventListener('click', () => {
  const next = modo() === 'tradicional' ? 'competitivo' : 'tradicional';
  const home = toggle.dataset.home; // the page about traditional karate has no competitive version
  setModo(next).then(() => { if (home && next === 'competitivo') location.href = home; });
});
// links and buttons in the page that switch the mode
document.addEventListener('click', (e) => {
  const b = e.target instanceof Element && e.target.closest<HTMLElement>('[data-set-modo]');
  if (b) setModo(b.dataset.setModo as Modo);
});
