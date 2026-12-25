// Hero: an open hand draws itself on load, then closes into a fist as you scroll.
// Static markup is the finished fist; here we rewind every line to the open hand first.
import { gsap, lenis, SplitText, reducedMotion } from '../motion';
import { headerOffset, NO_PIN_MQ, PIN_MQ, settled } from './shared';

const root = document.querySelector<HTMLElement>('[data-hero]');
// home-anim gone = the 5s failsafe already showed the static fist: don't rewind and replay it
if (root && !reducedMotion && document.documentElement.classList.contains('home-anim')) init(root);
document.documentElement.classList.add('home-ready');

function init(root: HTMLElement) {
  const q = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, root);
  const lines = q<SVGPathElement>('.hero__ink');
  const drawn = lines.filter((l) => !l.classList.contains('hero__ink--hem')); // the stitches are dashes: they fade in
  const hem = root.querySelector('.hero__ink--hem')!;
  const [hand, map] = [root.querySelector<SVGGElement>('.hero__hand')!, root.querySelector<HTMLElement>('.hero__map')!];
  const open = q('.hero__lead-line--open, .hero__node--open');
  const fist = q('.hero__lead-line--fist, .hero__node--fist');
  const [hits, hitLines] = [q('.hero__hit'), q('.hero__edge--end')];

  const closed = lines.map((l) => l.getAttribute('d')!);
  lines.forEach((l) => l.setAttribute('d', l.dataset.open!));
  gsap.set(fist, { autoAlpha: 0 });
  gsap.set(hits, { scale: 0, transformOrigin: '50% 50%' });
  gsap.set(hitLines, { drawSVG: 0, autoAlpha: 0 });

  // ---- intro (on load) ----
  const split = SplitText.create(q('.hero__words'), { type: 'words,chars' });
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  intro
    .from(split.chars, { yPercent: 115, duration: 1.2, stagger: { each: 0.035, from: 'start' } }, 0.1)
    .from(drawn, { drawSVG: 0, duration: 2.2, ease: 'power3.inOut', stagger: 0.055 }, 0.3)
    .from(hem, { opacity: 0, duration: 1.2, ease: 'power2.out' }, 2.4)
    .from(['.hero__eyebrow', '.hero__text', '.hero__ctas', '.hero__caption'].map((s) => root.querySelector(s)), {
      autoAlpha: 0, y: 28, duration: 1.1, stagger: 0.09,
    }, 0.55)
    .from(open, { autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: 'power2.out' }, 2.9)
    .from('[data-cue-in]', { autoAlpha: 0, y: -10, duration: 0.8 }, 3.4)
    // dashes were only for drawing; the lines change length on scroll
    .add(() => { gsap.set(drawn, { clearProps: 'strokeDasharray,strokeDashoffset' }); });
  // everything is in its start state now: reveal (CSS hid it to avoid a flash)
  gsap.set(root.querySelectorAll('[data-intro]'), { visibility: 'visible' });
  // the veil (Hero.astro) covers the page until the browser can draw the intro without stuttering
  lenis?.stop();
  settled().then(() => {
    document.documentElement.classList.remove('home-wait');
    lenis?.start();
    intro.play();
  });

  // ---- scroll: the hand closes, little finger first, thumb last, and hits ----
  const mm = gsap.matchMedia();
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  mm.add({ desktop: PIN_MQ, mobile: NO_PIN_MQ }, (ctx) => {
    const held = getComputedStyle(stage).position === 'sticky'; // phones: CSS holds the drawing on screen
    const tl: gsap.core.Timeline = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onUpdate: () => {
        map.classList.toggle('is-closing', tl.progress() > 0.03); // the open hand's names leave (CSS: the intro owns their inline opacity)
        if (intro.isActive() && tl.progress() > 0) intro.timeScale(4); // scrolled before the drawing was done
      },
      scrollTrigger: ctx.conditions?.desktop
        ? { trigger: root, start: () => `top top+=${headerOffset()}`, end: '+=150%', pin: true, scrub: 1, invalidateOnRefresh: true }
        : held
          ? { trigger: stage, start: () => `top top+=${parseFloat(getComputedStyle(stage).top)}`, end: () => `+=${innerHeight * 0.9}`, scrub: 0.5, invalidateOnRefresh: true }
          : { trigger: map, start: 'top 28%', end: 'bottom 40%', scrub: 1 },
    });
    tl.to('[data-cue-out]', { autoAlpha: 0, duration: 0.15, ease: 'none' }, 0);
    const fingers = lines.filter((l) => l.classList.contains('hero__ink--hand')); // palm, four fingers, thumb
    lines.forEach((l, i) => {
      const f = fingers.indexOf(l);
      tl.to(l, { attr: { d: closed[i] }, duration: 0.5 }, f > 0 ? 0.04 + f * 0.05 : 0.12);
    });
    tl.to(hand, { scale: 0.92, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.inOut' }, 0.05)
      .to(hand, { scale: 1, duration: 0.14, ease: 'power4.in' }, 0.84) // drawn back, then the punch
      .to(hits, { scale: 1, duration: 0.12, ease: 'back.out(3)' }, 0.97)
      .set(hitLines, { autoAlpha: 1 }, 1)
      .to(hitLines, { drawSVG: '100%', duration: 0.2, ease: 'power2.out' }, 1)
      .to(fist, { autoAlpha: 1, duration: 0.2, stagger: 0.03, ease: 'power2.out' }, 1.05)
      .to({}, { duration: 0.2 }); // short hold on the fist before unpinning
  });
}
