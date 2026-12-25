// Pure logic of the explorer. No runtime imports: shared by the browser, the build and node --test (match.test.ts).
import type { ClientExit, StyleId } from '../../lib/client-graph';

/** wkf = points; queda = Kyokushin knockdown; tradicional = no points, it ends when someone can't go on. */
export type Rules = 'wkf' | 'queda' | 'tradicional';
/** wkf and queda: 0 = aka, 1 = ao or shiro, and you are whoever acts. tradicional: 0 = you, 1 = the opponent, always. */
export type Side = 0 | 1;
export interface Step {
  kind: 'start' | 'move' | 'switch' | 'next' | 'hold' | 'end'; // next = a new exchange; hold = took the hit and goes on; end = the fight is over
  state: string | null; // null = it landed, or it is over
  via?: ClientExit;
  fall?: 'wazaari' | 'ippon'; // queda: what the count said, for the side that acts
}
export const START = 'media/neutro';
/** Traditional: whoever took a hit and stayed up is this close. */
export const AFTER_HIT = 'curta/neutro';
/** WKF Kumite Rules 2026, 7.7 and 12.2.1: the bout ends at a clear lead of 8 points. */
const LEAD = 8;

type Played = Pick<Step, 'kind' | 'fall'> & { state?: string | null; via?: { pts: number } };

/**
 * The fight so far, replayed from its steps. Switching sides changes who acts next and leaves everything else alone.
 * score: WKF points. falls: waza-ari. taken: clean hits each side has taken (traditional).
 */
export function matchOf(steps: readonly Played[], rules: Rules = 'wkf') {
  let side: Side = 0;
  let exchange = 1;
  let winner: Side | null = null;
  const score: [number, number] = [0, 0];
  const falls: [number, number] = [0, 0];
  const taken: [number, number] = [0, 0];
  for (const s of steps) {
    if (s.kind === 'switch') side = side ? 0 : 1;
    if (s.kind === 'next') exchange++;
    if (rules === 'wkf') {
      score[side] += s.via?.pts ?? 0;
      if (Math.abs(score[0] - score[1]) >= LEAD) winner = score[0] > score[1] ? 0 : 1;
    }
    if (rules === 'queda' && s.fall) {
      if (s.fall === 'wazaari') falls[side]++;
      if (s.fall === 'ippon' || falls[side] === 2) winner = side;
    }
    if (rules === 'tradicional') {
      if (s.via && s.state === null) taken[side ? 0 : 1]++;
      if (s.kind === 'end') winner = side;
      if (s.kind === 'hold') side = 0; // whoever took it, the next move is yours
    }
  }
  return { side, score, exchange, winner, falls, taken };
}

/** After a knockdown the count decides: up again is a waza-ari and a new exchange, unless it is the second one. */
export function countStep(steps: readonly Played[], fall: 'wazaari' | 'ippon'): Step {
  const over = matchOf([...steps, { kind: 'next', fall }], 'queda').winner !== null;
  return over ? { kind: 'end', state: null, fall } : { kind: 'next', state: START, fall };
}

/** `trad`: outside its tournament, Kyokushin also has what only the tournament forbids. */
export const inStyle = (x: { estilos: readonly string[]; livre?: true }, style: StyleId, trad = false) =>
  style === 'todos' || x.estilos.includes(style) || (trad && style === 'kyokushin' && !!x.livre);

/**
 * "?estado=lateral/ataque&estilo=goju-ryu". Unknown values are ignored, and so is a state the asked style doesn't have.
 * Without "estilo", a state that the default style lacks opens in the first style that has it.
 */
export function readLink(search: string, states: Record<string, { estilos: readonly string[] }>, styles: readonly StyleId[]): { style: StyleId; state: string | null } {
  const q = new URLSearchParams(search);
  const asked = styles.find((s) => s === q.get('estilo'));
  const id = q.get('estado') ?? '';
  const state = Object.hasOwn(states, id) && (!asked || inStyle(states[id], asked)) ? id : null;
  const style = asked ?? (state ? styles.find((s) => inStyle(states[state], s)) : undefined) ?? styles[0];
  return { style, state };
}

// Explorer and map are separate components: they talk through these events on `document`.
export const STYLE_EVENT = 'flow:style'; // detail: StyleId
export const GOTO_EVENT = 'flow:goto'; // detail: state id
