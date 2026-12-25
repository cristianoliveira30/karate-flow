// Client-side filtering for /tecnicas/. Without JS the form is hidden (CSS, .has-js) and every card is listed.
// State lives in the URL so a filtered list can be shared: ?q=mae&tipo=keri,tsuki&estilo=shotokan&nivel=1,2
import { gsap, ScrollTrigger, reducedMotion } from '../motion';
import { searchMatches } from '../../components/technique/search';
import { fill } from '../../i18n/fill';

const form = document.querySelector<HTMLFormElement>('[data-filters]');
if (form) {
  const items = [...document.querySelectorAll<HTMLElement>('[data-item]')];
  const groups = [...document.querySelectorAll<HTMLElement>('[data-group]')];
  const input = form.querySelector<HTMLInputElement>('input[type="search"]')!;
  const count = form.querySelector<HTMLElement>('[data-f-count]')!;
  const reset = form.querySelector<HTMLButtonElement>('[data-f-reset]')!;
  const empty = document.querySelector<HTMLElement>('[data-f-empty]')!;
  const buttons = (name: string) => [...form.querySelectorAll<HTMLButtonElement>(`[data-f-${name}]`)];
  const tipoBtns = buttons('tipo');
  const nivelBtns = buttons('nivel');
  const estiloBtns = buttons('estilo');

  const pressed = (b: HTMLButtonElement) => b.getAttribute('aria-pressed') === 'true';
  const press = (b: HTMLButtonElement, on: boolean) => b.setAttribute('aria-pressed', String(on));
  const pressStyle = (value: string) => estiloBtns.forEach((b) => press(b, b.dataset.fEstilo === value));

  function apply() {
    const q = input.value.trim();
    const tipos = tipoBtns.filter(pressed).map((b) => b.dataset.fTipo!);
    const niveis = nivelBtns.filter(pressed).map((b) => b.dataset.fNivel!);
    const estilo = estiloBtns.find(pressed)?.dataset.fEstilo ?? '';

    const entered: HTMLElement[] = [];
    let shown = 0;
    for (const li of items) {
      const ok =
        (!tipos.length || tipos.includes(li.dataset.tipo!)) &&
        (!niveis.length || niveis.includes(li.dataset.nivel!)) &&
        (!estilo || li.dataset.estilos!.split(' ').includes(estilo)) &&
        searchMatches(li.dataset.search!, q);
      if (ok && li.hidden) entered.push(li);
      li.hidden = !ok;
      if (ok) shown++;
    }
    for (const grp of groups) grp.hidden = !grp.querySelector('[data-item]:not([hidden])');
    count.textContent = fill(count.dataset.template!, { n: shown, total: items.length });
    empty.hidden = shown > 0;
    reset.hidden = !(q || tipos.length || niveis.length || estilo);

    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (tipos.length) params.set('tipo', tipos.join(','));
    if (estilo) params.set('estilo', estilo);
    if (niveis.length) params.set('nivel', niveis.join(','));
    const query = params.toString().replaceAll('%2C', ',');
    history.replaceState(null, '', `${location.pathname}${query && `?${query}`}${location.hash}`);

    if (!reducedMotion) {
      // a card that was waiting for its scroll reveal must not stay invisible in the filtered list
      gsap.set([...items, ...document.querySelectorAll('[data-group] > [data-reveal]')], { opacity: 1, y: 0, overwrite: true });
      if (entered.length) gsap.fromTo(entered, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' });
    }
    ScrollTrigger.refresh();
  }

  for (const b of [...tipoBtns, ...nivelBtns]) b.addEventListener('click', () => { press(b, !pressed(b)); apply(); });
  for (const b of estiloBtns) b.addEventListener('click', () => { pressStyle(b.dataset.fEstilo!); apply(); });
  let timer = 0;
  input.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(apply, 120); });
  form.addEventListener('submit', (e) => { e.preventDefault(); apply(); });
  form.addEventListener('reset', (e) => {
    e.preventDefault();
    input.value = '';
    [...tipoBtns, ...nivelBtns].forEach((b) => press(b, false));
    pressStyle('');
    apply();
    input.focus();
  });

  const url = new URLSearchParams(location.search);
  const listed = (name: string) => (url.get(name) ?? '').split(',');
  input.value = url.get('q') ?? '';
  tipoBtns.forEach((b) => press(b, listed('tipo').includes(b.dataset.fTipo!)));
  nivelBtns.forEach((b) => press(b, listed('nivel').includes(b.dataset.fNivel!)));
  const estilo = url.get('estilo') ?? '';
  if (estiloBtns.some((b) => b.dataset.fEstilo === estilo)) pressStyle(estilo);
  if (location.search) apply();
}
