// The ladder: on wide screens (motion allowed) the section pins and a marker climbs the rungs of the current mode
// (points, or the traditional one) while the board follows. Elsewhere it stays a plain vertical list.
import { gsap, reducedMotion } from '../motion';
import { modo } from '../modo';
import { headerOffset, PIN_MQ } from './shared';

const root = document.querySelector<HTMLElement>('[data-ladder]');
if (root && !reducedMotion) init(root);

function init(root: HTMLElement) {
  const live = root.querySelector<HTMLElement>('[data-live]')!;
  const ladders = [...root.querySelectorAll<HTMLElement>('.ladder__ladder')].map((ladder) => {
    const board = root.querySelector<HTMLElement>(`.board[data-mode="${ladder.dataset.mode}"]`)!;
    return {
      mode: ladder.dataset.mode,
      ladder,
      rungs: [...ladder.querySelectorAll<HTMLElement>('[data-rung]')],
      notes: [...board.querySelectorAll<HTMLElement>('[data-note]')],
      score: board.querySelector<HTMLElement>('[data-score]')!,
      active: -1,
    };
  });
  const current = () => ladders.find((l) => l.mode === modo())!;

  const setActive = (i: number, announce = true) => {
    const now = current();
    if (i === now.active) return;
    now.active = i;
    now.rungs.forEach((r, k) => {
      r.classList.toggle('is-active', k === i);
      r.classList.toggle('is-past', k < i);
    });
    now.notes.forEach((p, k) => p.classList.toggle('is-active', k === i));
    const { board, liveText } = now.rungs[i].dataset;
    root.classList.toggle('is-hit', now.rungs[i].classList.contains('rung--hit'));
    if (now.score.textContent !== board) {
      now.score.textContent = board!;
      gsap.fromTo(now.score, { scale: 1.35 }, { scale: 1, transformOrigin: '0% 80%', duration: 0.6, ease: 'expo.out', overwrite: true });
    }
    if (announce) live.textContent = liveText!;
  };

  const mm = gsap.matchMedia();
  mm.add(PIN_MQ, () => {
    root.classList.add('is-pinned');
    const step = gsap.parseEase('power2.inOut');
    const climb = { p: 0 };
    // one eased step per rung; the CSS turns --p into the marker/fill position
    const draw = (announce = true) => {
      const { ladder, rungs } = current();
      const last = rungs.length - 1;
      const at = climb.p * last, i = Math.min(Math.floor(at), last - 1);
      ladder.style.setProperty('--p', String((i + step(at - i)) / last));
      setActive(Math.round(at), announce);
    };
    draw(false);
    gsap.to(climb, {
      p: 1,
      ease: 'none',
      onUpdate: draw,
      onUpdateParams: [true],
      scrollTrigger: {
        trigger: root.querySelector('.ladder__stage'),
        start: () => `top top+=${headerOffset()}`,
        end: () => `+=${(current().rungs.length - 1) * 0.55 * innerHeight}`,
        pin: true,
        scrub: 0.8,
      },
    });
    // the other ladder has another length: modo.ts refreshes ScrollTrigger right after this event
    const onMode = () => draw(false);
    document.addEventListener('modochange', onMode);

    return () => {
      document.removeEventListener('modochange', onMode);
      root.classList.remove('is-pinned', 'is-hit');
      for (const l of ladders) {
        for (const el of [...l.rungs, ...l.notes]) el.classList.remove('is-active', 'is-past');
        l.active = -1;
      }
      live.textContent = '';
    };
  });
}
