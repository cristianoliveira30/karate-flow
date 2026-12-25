import { getCollection } from 'astro:content';
import { transitionsOf, validate, type Situation, type Transition } from './validate';

export { parseState, transitionsOf, type Condition, type Estilo, type Kata, type Papel, type Situation, type Stance, type Technique, type Transition, type Vital } from './validate';

export type Graph = Awaited<ReturnType<typeof build>>;

const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]));

async function build() {
  const [situacoes, tecnicas, katas, bases, condicoes, vitais] = await Promise.all([
    getCollection('situacoes'), getCollection('tecnicas'), getCollection('katas'), getCollection('bases'), getCollection('condicoes'),
    getCollection('vitais'),
  ]);
  const problems = validate({ situacoes, tecnicas, katas, bases, condicoes, vitais });
  if (problems.length) throw new Error(`Conteúdo inválido:\n- ${problems.join('\n- ')}`);
  return {
    situacoes, tecnicas, katas, bases, condicoes, vitais,
    transitions: tecnicas.flatMap(transitionsOf),
    situacao: byId(situacoes), tecnica: byId(tecnicas), kata: byId(katas), base: byId(bases), condicao: byId(condicoes), vital: byId(vitais),
  };
}

let cache: Promise<Graph> | undefined;
/** Loads all content once per build; throws (failing the build) on any broken rule. */
export const loadGraph = () => (cache ??= build());

/** Edges leaving / arriving at a state, e.g. outgoing(g.transitions, "media/neutro"). */
export const outgoing = (transitions: Transition[], state: string) => transitions.filter((t) => t.de === state);
export const incoming = (transitions: Transition[], state: string) => transitions.filter((t) => t.para === state);
/** All states ("situacao/papel") that exist. */
export const allStates = (situacoes: Situation[]) => situacoes.flatMap((s) => Object.keys(s.data.papeis).map((p) => `${s.id}/${p}`));
/** The other side of the same situation: "curta/ataque" -> "curta/defesa"; neutral faces itself. */
export const opponentState = (state: string) => state.replace(/ataque$|defesa$/, (p) => (p === 'ataque' ? 'defesa' : 'ataque'));
