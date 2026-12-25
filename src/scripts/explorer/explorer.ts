// Kumite explorer: plays the graph one technique at a time. Plain DOM; GSAP only decorates state changes.
import { gsap, lenis, reducedMotion, ScrollTrigger } from '../motion';
import { fill } from '../../i18n/fill';
import type { ClientExit, ClientGraph, ClientState, StyleId } from '../../lib/client-graph';
import { modo } from '../modo';
import { AFTER_HIT, countStep, GOTO_EVENT, inStyle, matchOf, readLink, START, STYLE_EVENT, type Rules, type Side, type Step } from './match';

const ENTITY: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ENTITY[c]);
const ico = (d: string) => `<svg class="ex-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const ARROW = ico('M2 8h11M9 4l4 4-4 4');
const OUT = ico('M5 3h8v8M13 3 3 13');
const SWAP = ico('M2 5h11l-3-3M14 11H3l3 3');
/** Japanese names of the WKF values, for the big mark on the point card. */
const PONTO_KANJI = { 1: '有効', 2: '技あり', 3: '一本' };

export function initExplorer(root: HTMLElement) {
  const g: ClientGraph = JSON.parse(root.querySelector('[data-ex-graph]')!.textContent!);
  const t = g.t;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const app = $('[data-ex-app]');
  const card = $('[data-ex-card]');
  const exitsEl = $('[data-ex-exits]');
  const trail = $('[data-ex-trail]');
  const scoreEl = $('[data-ex-score]');
  const live = $('[data-ex-live]');
  const undoBtn = $<HTMLButtonElement>('.ex-actions [data-undo]');
  const startSel = $<HTMLSelectElement>('[data-ex-start]');
  const styleBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-style]')];
  const narrow = matchMedia('(max-width: 959.98px)');

  const link = readLink(location.search, g.states, g.styles.map((s) => s.id));
  let style: StyleId = link.style;
  let trad = modo() === 'tradicional';
  let steps: Step[] = [{ kind: 'start', state: link.state ?? START }];
  let anim: gsap.core.Timeline | null = null;
  let shownAdv = 0;

  const cur = () => steps[steps.length - 1];
  const rules = (): Rules => (trad ? 'tradicional' : style === 'kyokushin' ? 'queda' : 'wkf');
  const match = () => matchOf(steps, rules());
  /** Traditional, other side: the opponent acts and you take it. */
  const him = () => trad && match().side === 1;
  const sideName = (s: Side) => (s === 0 ? 'Aka' : rules() === 'queda' ? 'Shiro' : 'Ao');
  const sideColor = (s: Side) => (s === 0 ? t['ex.aka'] : rules() === 'queda' ? t['ex.shiro'] : t['ex.ao']);
  const stateText = (s: ClientState) => (s.role === 'neutro' ? s.name : `${s.name} · ${s.roleLabel}`);
  const exitsOf = (state: string) => (g.exits[state] ?? []).filter((e) => inStyle(e, style, trad));
  const otherSide = (s: ClientState) => (s.role === 'neutro' ? s.id : `${s.sit}/${s.role === 'ataque' ? 'defesa' : 'ataque'}`);
  /** "Point" only where there is one. */
  const landLabel = (e: ClientExit) => (trad ? t['ex.lands'] : rules() === 'queda' || !e.pts ? t['ex.clean'] : t['ex.point']);
  const whereOf = (e: ClientExit) => (trad && e.vit ? e.vit.join(', ') : e.alvo ?? '');
  const playing = () => (trad ? t[him() ? 'ex.actsHim' : 'ex.acts'] : fill(t['ex.playing'], { side: sideName(match().side) }));
  const points = (e: ClientExit) => fill(t[e.pts === 1 ? 'ex.pt' : 'ex.pts'], { n: e.pts, side: sideName(match().side) });

  const resultText = (e: ClientExit) => {
    if (trad) return fill(t['ex.where'], { where: whereOf(e) });
    if (rules() === 'queda') return t['ex.koTitle'];
    return e.pts ? `${g.pontos[e.pts]}: ${points(e)}` : t['ex.noScore'];
  };
  const scoreText = () => {
    const { score: [x, y], taken, winner } = match();
    if (trad) return fill(t['ex.sayTaken'], { x: taken[0], y: taken[1] });
    if (rules() === 'queda') return '';
    return fill(t['ex.sayScore'], { a: sideName(0), x, b: sideName(1), y }) + (winner === null ? '' : ` ${fill(t['ex.won'], { side: sideName(winner) })}.`);
  };

  // ---------- templates ----------
  const btn = (attr: string, text: string, cls = '') => `<button type="button" class="btn ex-btn ${cls}" ${attr}>${text}</button>`;
  const swapBtn = () => btn('data-swap', `${SWAP}${esc(t['ex.swap'])}`);
  const nextBtn = (cls = '') => btn('data-next', `${esc(t['ex.next'])}${ARROW}`, cls);
  const restartBtn = (cls = '') => btn('data-restart', esc(t['ex.restart']), cls);
  const choices = (list: [attr: string, text: string][]) =>
    `<div class="ex-choices">${list.map(([attr, text]) => `<button type="button" class="btn" ${attr}>${esc(text)}${ARROW}</button>`).join('')}</div>`;
  const msg = (title: string, body: string[], actions: string) =>
    `<div class="ex-msg"><p class="ex-msg__title display">${esc(title)}</p>${body.map((p) => `<p>${esc(p)}</p>`).join('')}${actions}</div>`;
  const row = (html: string) => `<div class="ex-card__actions">${html}</div>`;
  const nameH3 = (text: string) => `<h3 class="ex-card__name" id="ex-name" tabindex="-1">${esc(text)}</h3>`;
  const techLine = (e: ClientExit) => `<a href="${esc(g.techs[e.tec].href)}"><b>${esc(g.techs[e.tec].name)}</b></a> ${esc(g.techs[e.tec].trad)}`;

  function stateCard(s: ClientState) {
    const other = him();
    const adv = other ? 10 - s.adv : s.adv;
    // descriptions are written from the side of whoever has the initiative: shown only when that is you
    const mine = s.role === 'neutro' || (s.role === 'ataque') !== other;
    return `
      <div class="ex-card__top"><p class="eyebrow">${esc(t[other ? 'ex.situationHim' : 'ex.situation'])}</p><p class="ex-card__cat">${esc(playing())}</p></div>
      ${nameH3(s.name)}
      ${s.jp ? `<p class="ex-jp"><span class="kanji" lang="ja">${esc(s.jp.kanji)}</span> <span lang="ja-Latn">${esc(s.jp.romaji)}</span></p>` : ''}
      <p class="ex-role"><span class="ex-role__mark" aria-hidden="true"></span>${esc(s.roleLabel)}</p>
      <div class="ex-meter">
        <span class="ex-label" id="ex-adv">${esc(t['ex.advantage'])}</span>
        <span class="ex-meter__track" role="meter" aria-labelledby="ex-adv" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${adv}"><span class="ex-meter__fill" style="transform:scaleX(${adv / 10})"></span></span>
        <span class="ex-meter__val" aria-hidden="true">${adv}<small>/10</small></span>
      </div>
      <div class="ex-notes"><p><strong>${esc(t[`ex.${other ? 'him' : 'note'}.${s.role}`])}</strong></p>${mine ? `<p class="ex-text">${esc(s.text)}</p>` : ''}</div>
      <div class="ex-card__actions">${swapBtn()}<a class="btn ex-btn" href="${esc(s.href)}">${esc(t['ex.page'])}${OUT}</a></div>`;
  }

  function hitCard(e: ClientExit) {
    const from = g.states[steps[steps.length - 2].state!];
    const [eyebrow, mark, title, sub] = trad
      ? [t[him() ? 'ex.hitHim' : 'ex.hit'], '', t['ex.landed'], fill(t['ex.where'], { where: whereOf(e) })]
      : rules() === 'queda'
        ? [t['ex.end'], '', t['ex.clean'], '']
        : e.pts ? [t['ex.end'], PONTO_KANJI[e.pts], g.pontos[e.pts], points(e)] : [t['ex.end'], '', t['ex.landed'], t['ex.noScore']];
    return `
      <p class="eyebrow">${esc(eyebrow)}</p>
      ${mark && `<p class="ex-hit__mark kanji" lang="ja" aria-hidden="true">${mark}</p>`}
      ${nameH3(title)}
      ${sub && `<p class="ex-hit__sub">${esc(sub)}</p>`}
      <p class="ex-hit__tech">${techLine(e)}${!trad && e.alvo ? ` · ${esc(e.alvo)}` : ''}</p>
      <p class="ex-hit__from">${esc(fill(t['ex.from'], { state: stateText(from) }))}</p>`;
  }

  function hitPanel(e: ClientExit) {
    if (trad)
      return him()
        ? msg(t['ex.askHim'], [t['ex.askHimText']], choices([['data-hold', t['ex.heldYou']], ['data-over', t['ex.downYou']]]))
        : msg(t['ex.ask'], [t['ex.askText']], choices([['data-hold', t['ex.held']], ['data-over', t['ex.down']]]));
    if (rules() === 'queda') return countPanel(t['ex.koTitle'], true);
    const { winner } = match();
    if (winner !== null) {
      const side = sideName(winner);
      return msg(fill(t['ex.won'], { side }), [fill(t['ex.wonText'], { side }), t['ex.bow']], row(restartBtn('btn--primary')));
    }
    return `<div class="ex-msg">${e.why ? `<p>${esc(e.why)} ${esc(t['ex.goesOnZero'])}</p>` : ''}<p>${esc(t['ex.goesOn'])}</p>${row(nextBtn('btn--primary') + restartBtn())}</div>`;
  }

  /** Knockdown: the count decides. */
  const countPanel = (title: string, standing: boolean) =>
    msg(title, [t['ex.koRule']], choices([
      ...(standing ? [['data-next', t['ex.ko.stands']] as [string, string]] : []),
      ['data-fall="wazaari"', t['ex.ko.wazaari']],
      ['data-fall="ippon"', t['ex.ko.ippon']],
    ]));

  // ---- the fight is over ----
  function endCard() {
    if (!trad)
      return `<p class="eyebrow">${esc(t['ex.over'])}</p><p class="ex-hit__mark kanji" lang="ja" aria-hidden="true">一本</p>${nameH3('Ippon')}<p class="ex-hit__sub">${esc(fill(t['ex.won'], { side: sideName(match().winner!) }))}</p>`;
    const via = steps[steps.length - 2].via!;
    return `
      <p class="eyebrow">${esc(t['ex.over'])}</p>
      ${him() ? '' : '<p class="ex-hit__mark kanji" lang="ja" aria-hidden="true">残心</p>'}
      ${nameH3(t[him() ? 'ex.fell' : 'ex.standing'])}
      <p class="ex-hit__tech">${techLine(via)}${whereOf(via) ? ` · ${esc(whereOf(via))}` : ''}</p>`;
  }
  function endPanel() {
    if (trad)
      return him()
        ? `<div class="ex-msg"><p>${esc(t['ex.fellText'])}</p><p>${esc(t['ex.fellReal'])}</p>${row(restartBtn('btn--primary'))}</div>`
        : msg('Zanshin', [t['ex.zanshin'], t['ex.overReal']], row(restartBtn('btn--primary')));
    return `<div class="ex-msg"><p>${esc(t[cur().fall === 'ippon' ? 'ex.wonIppon' : 'ex.wonTwo'])}</p><p>${esc(t['ex.bow'])}</p>${row(restartBtn('btn--primary'))}</div>`;
  }

  function exitHTML(e: ClientExit) {
    const tech = g.techs[e.tec];
    const to = e.to ? g.states[e.to] : null;
    const role = to ? (to.role === 'neutro' ? '' : to.roleLabel) : whereOf(e);
    // "All three": say which styles do it, unless all of them do
    const does = g.styles.filter((s) => s.mark && inStyle(e, s.id, trad));
    const marks = style === 'todos' && does.length < g.styles.length - 1
      ? `<span class="ex-marks">${does.map((s) => `<span class="kanji" lang="ja" aria-hidden="true" title="${esc(s.name)}">${s.mark}</span><span class="visually-hidden">${esc(s.name)}</span>`).join(' ')}</span>`
      : '';
    const value = to ? '' : rules() !== 'wkf'
      ? '<span class="ex-exit__end" aria-hidden="true"></span>'
      : e.pts ? `<span class="ex-exit__pts">${e.pts}<small>${esc(g.pontos[e.pts])}</small></span>` : `<span class="ex-exit__zero">${esc(t['ex.zero'])}</span>`;
    return `
      <li class="ex-exit">
        <button type="button" class="ex-exit__go" data-exit="${esc(e.id)}">
          <span class="ex-exit__name">${esc(tech.name)} <span class="ex-exit__trad">${esc(tech.trad)}</span>${marks}</span>
          <span class="ex-exit__dest">${ARROW}<b${to ? '' : ' class="accent"'}>${esc(to ? to.name : landLabel(e))}</b>${role ? ` <span class="ex-exit__role">${esc(role)}</span>` : ''}</span>
          ${e.req.length && !him() ? `<span class="ex-exit__req"><span class="ex-label">${esc(t['ex.requires'])}</span> ${e.req.map(esc).join(' · ')}</span>` : ''}
          ${value}
        </button>
        <a class="ex-exit__link" href="${esc(tech.href)}" aria-label="${esc(fill(t['ex.techPage'], { name: tech.name }))}">${OUT}</a>
      </li>`;
  }

  function exitsHTML(s: ClientState) {
    const list = exitsOf(s.id);
    if (!list.length) {
      const queda = rules() === 'queda';
      if (queda && s.id === 'caido/ataque') {
        const { kind } = cur();
        const via = cur().via ?? steps.at(-2)?.via;
        // nobody was hit: they were swept, or their rolling kick missed and you switched to the other side
        return (kind === 'move' && g.techs[via!.tec].tipo === 'nage') || (kind === 'switch' && via)
          ? msg(t['ex.sweepTitle'], [t['ex.sweepText']], choices([['data-fall="wazaari"', t['ex.sweepYes']], ['data-next', t['ex.sweepNo']]]))
          : countPanel(t['ex.downTitle'], false);
      }
      const why = queda && s.role === 'ataque' && (s.sit === 'agarre' || s.sit === 'costas') ? (`.${s.sit}` as const) : '';
      return msg(t[`ex.none${why}`], [t[`ex.noneText${why}`]], row(nextBtn('btn--primary') + swapBtn() + (steps.length > 1 ? btn('data-undo', esc(t['ex.undo'])) : '')));
    }
    const groups = [
      { id: 'hit', label: t['ex.land'], items: list.filter((e) => e.to === null) },
      ...g.tipos.map((tp) => ({ ...tp, items: list.filter((e) => e.to !== null && g.techs[e.tec].tipo === tp.id) })),
    ].filter((gr) => gr.items.length);
    // long lists on small screens: every kind visible, one open
    const fold = narrow.matches && list.length > 8;
    return `
      <div class="ex-exits__head"><h3 class="ex-label">${esc(t[him() ? 'ex.exitsHim' : 'ex.exits'])}</h3><span class="ex-exits__count">${list.length}</span></div>
      ${groups.map((gr, i) => `
        <details class="ex-group${gr.id === 'hit' ? ' ex-group--hit' : ''}"${fold && i ? '' : ' open'}>
          <summary class="ex-group__title"><h4>${esc(gr.label)}</h4> <span>${gr.items.length}</span></summary>
          <ul class="ex-list" role="list">${gr.items.map(exitHTML).join('')}</ul>
        </details>`).join('')}`;
  }

  function trailHTML() {
    let exchange = 1;
    const viaText = (s: Step) =>
      s.kind === 'switch' ? `${SWAP}<span class="visually-hidden">${esc(t['ex.swap'])}</span>`
      : s.kind === 'hold' ? esc(t['ex.heldVia'])
      : s.via ? esc(g.techs[s.via.tec].name) + (s.via.pts && rules() === 'wkf' ? ` <b>+${s.via.pts}</b>` : '')
      : s.fall === 'wazaari' ? '<b>Waza-ari</b>'
      : s.kind === 'end' ? esc(t['ex.downVia']) : '';
    return steps
      .map((s, i) => {
        const opens = s.kind === 'start' || s.kind === 'next';
        if (s.kind === 'next') exchange++;
        const via = viaText(s);
        const name = s.state ? stateText(g.states[s.state]) : s.via ? (trad ? t['ex.landed'] : landLabel(s.via)) : trad ? t['ex.over'] : 'Ippon';
        const inner = `${opens ? `<small>${esc(trad ? t['ex.first'] : fill(t['ex.exchange'], { n: exchange }))}</small>` : ''}${esc(name)}`;
        const crumb = i === steps.length - 1
          ? `<span class="ex-step__state" aria-current="step">${inner}</span>`
          : `<button type="button" class="ex-step__state" data-goto="${i}" aria-label="${esc(fill(t['ex.goto'], { state: name }))}">${inner}</button>`;
        return `<li class="ex-step${s.state === null ? ' ex-step--hit' : ''}${s.kind === 'next' ? ' ex-step--next' : ''}">${via && `<span class="ex-step__via">${via}</span>`}${crumb}</li>`;
      })
      .join('');
  }

  function scoreHTML() {
    const { side, score, falls, taken } = match();
    const strokes = (n: number, text: string) => `<p class="ex-marks-taken"><span class="visually-hidden">${esc(text)}</span>${'<i aria-hidden="true"></i>'.repeat(n)}</p>`;
    scoreEl.setAttribute('aria-label', t[trad ? 'ex.taken' : 'ex.score']);
    if (trad) {
      const seat = (n: number, label: string) => `<div class="ex-seat"><p class="ex-seat__name">${esc(label)}</p>${strokes(n, n === 1 ? t['ex.taken1'] : fill(t['ex.takenN'], { n }))}</div>`;
      return `${seat(taken[0], t['ex.takenYou'])}${seat(taken[1], t['ex.takenHim'])}<p class="ex-score__note">${esc(t['ex.notScore'])}${style === 'kyokushin' ? ` ${esc(t['ex.noRules'])}` : ''}</p>`;
    }
    const queda = rules() === 'queda';
    const seat = (s: Side) => `
      <div class="ex-seat${s === side ? ' is-you' : ''}">
        <p class="ex-seat__name"><b lang="ja-Latn">${sideName(s)}</b> <span>${esc(sideColor(s))}</span></p>
        ${queda ? `<p>${esc(fill(t['ex.falls'], { n: falls[s] }))}</p>` : `<p class="ex-seat__n">${score[s]}</p>`}
        <p class="ex-seat__you">${s === side ? esc(t['ex.you']) : '&nbsp;'}</p>
      </div>`;
    return `${seat(0)}${seat(1)}${queda ? `<p class="ex-score__note">${esc(t['ex.noPoints'])}</p>` : ''}`;
  }

  // ---------- render + motion ----------
  function render() {
    anim?.progress(1).kill();
    const { kind, state, via } = cur();
    const over = kind === 'end';
    const hit = state === null && !(over && trad);
    const before = matchTotal();
    card.innerHTML = over ? endCard() : state === null ? hitCard(via!) : stateCard(g.states[state]);
    card.classList.toggle('is-hit', hit);
    exitsEl.innerHTML = over ? endPanel() : state === null ? hitPanel(via!) : exitsHTML(g.states[state]);
    trail.firstElementChild!.innerHTML = trailHTML();
    trail.scrollLeft = trail.scrollWidth;
    scoreEl.innerHTML = scoreHTML();
    undoBtn.disabled = steps.length < 2;
    startSel.value = steps[0].state!;

    const adv = state === null ? 10 : +card.querySelector('[role="meter"]')!.getAttribute('aria-valuenow')!;
    if (!reducedMotion) {
      const tl = (anim = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => void gsap.set([card, ...card.children], { clearProps: 'clipPath,willChange' }) }));
      const name = card.querySelector('#ex-name');
      if (hit) {
        tl.fromTo(card, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.35, ease: 'power4.in' }, 0);
        tl.from(card.querySelectorAll('.ex-hit__mark, #ex-name'), { scale: 1.5, autoAlpha: 0, duration: 0.45, stagger: 0.06 }, 0.3);
        tl.from(card.querySelectorAll('.ex-hit__sub, .ex-hit__tech, .ex-hit__from'), { autoAlpha: 0, y: 8, duration: 0.4, stagger: 0.05 }, 0.5);
      } else {
        tl.from(name, { yPercent: 40, autoAlpha: 0, duration: 0.5 }, 0);
        if (state) tl.fromTo(card.querySelector('.ex-meter__fill'), { scaleX: shownAdv / 10 }, { scaleX: adv / 10, duration: 0.7 }, 0.1);
      }
      tl.from(exitsEl.children, { autoAlpha: 0, y: 16, duration: 0.45, stagger: 0.05 }, hit ? 0.55 : 0.08);
      if (matchTotal() !== before) tl.from(scoreEl.querySelectorAll('.is-you .ex-seat__n'), { scale: 1.6, duration: 0.6 }, 0.35);
    }
    shownAdv = adv;
  }
  const matchTotal = () => [...scoreEl.querySelectorAll('.ex-seat__n')].map((n) => n.textContent).join();

  function announce(msg: string) {
    live.textContent = '';
    requestAnimationFrame(() => (live.textContent = msg));
  }

  function focusHeading() {
    card.querySelector<HTMLElement>('#ex-name')?.focus({ preventScroll: true });
    // On narrow screens the card sits above the exits: bring it back into view.
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
    const top = card.parentElement!.getBoundingClientRect().top;
    if (top < header || top > innerHeight * 0.5) {
      const y = scrollY + top - header - 12;
      if (lenis) lenis.scrollTo(y, { duration: 0.8 });
      else window.scrollTo({ top: y });
    }
  }

  // ---------- actions ----------
  /** Every change goes through here: new steps, new screen, focus on the new situation, one spoken sentence. */
  function go(next: Step[], say = (now: string) => fill(t['ex.sayNow'], { state: now }), focus = true) {
    steps = next;
    render();
    if (focus) focusHeading();
    const { state, via } = cur();
    if (state) announce(say(stateText(g.states[state])));
    else if (via) announce(fill(t['ex.sayHit'], { tech: g.techs[via.tec].name, result: resultText(via), score: scoreText() }));
    else announce(`${card.querySelector('#ex-name')!.textContent}. ${scoreText()}`);
  }

  function move(id: string) {
    const via = exitsOf(cur().state ?? '').find((e) => e.id === id);
    if (via) go([...steps, { kind: 'move', state: via.to, via }], (now) => fill(t['ex.sayMove'], { tech: g.techs[via.tec].name, state: now }));
  }
  function swap() {
    const { kind, state } = cur();
    if (!state) return;
    // switching back undoes the switch instead of piling up steps
    const next: Step[] = kind === 'switch' ? steps.slice(0, -1) : [...steps, { kind: 'switch', state: otherSide(g.states[state]) }];
    go(next, (now) => fill(t['ex.saySwap'], { who: playing(), state: now }));
  }
  /** A new fight, from the same situation if this style has it. */
  function fresh(): Step[] {
    const { state } = cur();
    return [{ kind: 'start', state: state && inStyle(g.states[state], style) ? state : START }];
  }
  function setStyle(id: StyleId): Step[] {
    const before = rules();
    style = id;
    styleBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.style === id)));
    for (const o of startSel.options) o.hidden = o.disabled = !inStyle(g.states[o.value], id);
    document.dispatchEvent(new CustomEvent(STYLE_EVENT, { detail: id }));
    // other rules, or something already played that this style doesn't have: a new fight
    const keep = before === rules() && steps.every((s) => (!s.state || inStyle(g.states[s.state], id)) && (!s.via || inStyle(s.via, id, trad)));
    return keep ? steps : fresh();
  }

  root.addEventListener('click', (ev) => {
    const el = (ev.target as Element).closest('button');
    if (!el) return;
    const d = el.dataset;
    if (d.exit) move(d.exit);
    else if (d.goto) go(steps.slice(0, +d.goto + 1));
    else if (d.style) go(setStyle(d.style as StyleId), undefined, false);
    else if (d.fall) go([...steps, countStep(steps, d.fall as 'wazaari' | 'ippon')]);
    else if ('hold' in d) go([...steps, { kind: 'hold', state: AFTER_HIT }]);
    else if ('over' in d) go([...steps, { kind: 'end', state: null }]);
    else if ('swap' in d) swap();
    else if ('next' in d) go(trad ? [{ kind: 'start', state: START }] : [...steps, { kind: 'next', state: START }]);
    else if ('restart' in d) go([{ kind: 'start', state: START }]);
    // keep focus on the toolbar button while it stays usable
    else if ('undo' in d && steps.length > 1) go(steps.slice(0, -1), undefined, el !== undoBtn || steps.length === 2);
  });
  // never pull focus out of the select while the user is choosing
  startSel.addEventListener('change', () => go([{ kind: 'start', state: startSel.value }], undefined, false));
  document.addEventListener('modochange', () => {
    trad = modo() === 'tradicional';
    go(fresh(), undefined, false);
  });

  // The map asks for a state: a new exchange from there, unless nothing was played yet or the match is over.
  document.addEventListener(GOTO_EVENT, (ev) => {
    const state = (ev as CustomEvent<string>).detail;
    if (!g.states[state]) return;
    const next = inStyle(g.states[state], style) ? steps : setStyle('todos');
    go(trad || next.length === 1 || match().winner !== null ? [{ kind: 'start', state }] : [...next, { kind: 'next', state }]);
  });

  // Playing changes the section's height; triggers further down the page must re-measure.
  // The first call is only the observer starting: the load event measures that, before the hero's intro.
  let refreshTimer = 0;
  let started = false;
  new ResizeObserver(() => {
    if (!started) return void (started = true);
    clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
  }).observe(app);

  $('[data-ex-fallback]').hidden = true;
  app.hidden = false;
  setStyle(style);
  render();

  // A link to a state should show that state, not the section's title. After load, or the browser's own jump to #explorer wins;
  // after a refresh, so the pinned scenes above already have their full height.
  if (link.state && location.hash === '#explorer') {
    const show = () => {
      ScrollTrigger.refresh();
      lenis?.resize();
      if (lenis) lenis.scrollTo(app, { immediate: true, force: true });
      else app.scrollIntoView();
    };
    if (document.readyState === 'complete') show();
    else addEventListener('load', show, { once: true });
  }
}
