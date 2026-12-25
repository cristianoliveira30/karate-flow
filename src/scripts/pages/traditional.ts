// /tradicional/: hard cuts, never fades. The scene switches frames as you scroll, big type appears at once when it
// comes into view, and the vital points show one note at a time. Without this script everything is simply on the page.
import { reducedMotion } from '../motion';

if (!reducedMotion) {
  // The scene is a tall section with a pinned stage: how far you are in it picks the frame.
  const stage = document.querySelector<HTMLElement>('[data-scene]')!;
  const frames = [...stage.querySelectorAll('p')];
  let on = 0;
  const cut = () => {
    const room = stage.offsetHeight - innerHeight;
    const next = Math.min(frames.length - 1, Math.max(0, Math.floor((-stage.getBoundingClientRect().top / room) * frames.length)));
    if (next === on) return;
    frames[on].classList.remove('is-on');
    frames[(on = next)].classList.add('is-on');
  };
  addEventListener('scroll', cut, { passive: true });
  cut();

  // Only what is still below the fold waits, so nothing on screen disappears.
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove('is-waiting');
    seen.unobserve(e.target);
  }), { rootMargin: '0px 0px -30% 0px' });
  document.querySelectorAll('[data-cut]').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('is-waiting');
    seen.observe(el);
  });
}

const map = document.querySelector<HTMLElement>('[data-vitals]')!;
const notes = [...map.querySelectorAll<HTMLElement>('.vm-note')];
const labels = [...map.querySelectorAll<HTMLAnchorElement>('[data-vital]')];
const views = [...map.querySelectorAll<HTMLButtonElement>('[data-view-set]')];

function show(view: string) {
  map.dataset.view = view;
  views.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.viewSet === view)));
}
function select(id: string) {
  const note = notes.find((n) => n.id === id);
  if (!note) return;
  notes.forEach((n) => n.classList.toggle('is-on', n === note));
  map.querySelectorAll<HTMLElement>('[data-mark]').forEach((m) => m.classList.toggle('is-on', m.dataset.mark === id));
  labels.forEach((l) => (l.dataset.vital === id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
  show(note.dataset.vista!);
  return note;
}
function go(id: string, bring = true) {
  const note = select(id);
  if (!note) return;
  history.replaceState(history.state, '', `#${id}`);
  // on a phone the note sits below the body: cut to it
  const top = note.getBoundingClientRect().top;
  if (bring && (top < 0 || top > innerHeight * 0.7)) note.scrollIntoView({ behavior: 'instant' });
}

labels.forEach((l) => l.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); go(l.dataset.vital!); }));
map.querySelectorAll<HTMLButtonElement>('[data-vital-step]').forEach((b) => b.addEventListener('click', () => {
  const at = notes.findIndex((n) => n.classList.contains('is-on'));
  go(notes[(at + Number(b.dataset.vitalStep) + notes.length) % notes.length].id);
}));
views.forEach((b) => b.addEventListener('click', () => {
  // the other side of the body starts at its first point
  if (map.dataset.view !== b.dataset.viewSet) go(notes.find((n) => n.dataset.vista === b.dataset.viewSet)!.id, false);
}));

// technique pages link straight to a point
const linked = () => select(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
linked();
addEventListener('hashchange', linked);
