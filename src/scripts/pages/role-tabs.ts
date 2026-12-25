// Situation page: role tabs + style filter. Without JS every role panel is shown stacked; with JS they become
// ARIA tabs. The hash (#ataque, #defesa) selects a role, so StateLink opens the right side.
import { gsap, lenis, reducedMotion, ScrollTrigger } from '../motion';

const list = document.querySelector<HTMLElement>('[data-tablist]');
if (list) {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')!)!);
  const section = list.closest('section')!;

  const select = (i: number, { focus = false, animate = true, updateHash = true } = {}) => {
    tabs.forEach((tab, j) => {
      const on = i === j;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    if (updateHash) history.replaceState(null, '', `#${panels[i].id}`);
    if (animate && !reducedMotion) {
      const parts = panels[i].querySelectorAll('.role-cols > *');
      gsap.killTweensOf(parts);
      gsap.fromTo(parts, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', stagger: 0.06, clearProps: 'transform' });
    }
    ScrollTrigger.refresh(); // the panels have different heights
  };

  section.classList.add('is-tabbed'); // ends the CSS pre-hide; `hidden` takes over
  panels.forEach((panel, j) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[j].id);
  });

  const fromHash = () => panels.findIndex((panel) => `#${panel.id}` === location.hash);
  const initial = fromHash();
  select(Math.max(initial, 0), { animate: false, updateHash: false });
  // Arrived on a role link: bring the tabs into view (layout changed after hiding panels).
  if (initial >= 0) requestAnimationFrame(() => (lenis ? lenis.scrollTo(section, { immediate: true }) : section.scrollIntoView()));

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
    const next = keys[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select((next + tabs.length) % tabs.length, { focus: true });
  });
  window.addEventListener('hashchange', () => {
    const i = fromHash();
    if (i >= 0) select(i, { updateHash: false });
  });
}

// Style filter, kept in the URL (?estilo=shotokan) like on /tecnicas/.
const styleBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-f-estilo]')];
const filterByStyle = (estilo: string) => {
  styleBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fEstilo === estilo)));
  for (const way of document.querySelectorAll<HTMLElement>('[data-way]')) {
    let shown = 0;
    for (const move of way.querySelectorAll<HTMLElement>('[data-move]')) {
      move.hidden = !!estilo && !move.dataset.estilos!.split(' ').includes(estilo);
      if (!move.hidden) shown++;
    }
    for (const grp of way.querySelectorAll<HTMLElement>('[data-move-group]')) grp.hidden = !grp.querySelector('[data-move]:not([hidden])');
    way.querySelector<HTMLElement>('[data-way-empty]')!.hidden = shown > 0;
    for (const n of document.querySelectorAll(`[data-n="${way.dataset.way}"]`)) n.textContent = String(shown);
  }
  ScrollTrigger.refresh();
};
for (const b of styleBtns)
  b.addEventListener('click', () => {
    const estilo = b.dataset.fEstilo!;
    filterByStyle(estilo);
    history.replaceState(null, '', `${location.pathname}${estilo && `?estilo=${estilo}`}${location.hash}`);
  });
const wanted = new URLSearchParams(location.search).get('estilo');
if (wanted && styleBtns.some((b) => b.dataset.fEstilo === wanted)) filterByStyle(wanted);
