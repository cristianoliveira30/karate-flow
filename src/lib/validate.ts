// No runtime imports, so node --test can load it (validate.test.ts).
import type { CollectionEntry } from 'astro:content';
import { DIRS, type Dir } from './embusen.ts';
import { isJoint, legalInKnockdown, wkfPoints } from './points.ts';
import { parseTime } from './time.ts';

export type Situation = CollectionEntry<'situacoes'>;
export type Technique = CollectionEntry<'tecnicas'>;
export type Kata = CollectionEntry<'katas'>;
export type Stance = CollectionEntry<'bases'>;
export type Condition = CollectionEntry<'condicoes'>;
export type Vital = CollectionEntry<'vitais'>;
export type Estilo = Technique['data']['estilos'][number];
export type Papel = 'ataque' | 'defesa' | 'neutro';

/** "media/neutro" -> { situacao: "media", papel: "neutro" } */
export const parseState = (state: string) => {
  const [situacao, papel] = state.split('/');
  return { situacao, papel: papel as Papel };
};

/** Longest jump between two kata movements, in steps; more is a typo (15 for 1.5) that would shrink the whole drawing. */
const MAX_STEPS = 3;

/** A technique's path with everything resolved: estilos filled in, WKF points computed. */
export type Transition = Omit<Technique['data']['transicoes'][number], 'estilos'> & { tecnica: string; estilos: Estilo[]; pontos: 0 | 1 | 2 | 3 };

export const transitionsOf = (t: Technique): Transition[] =>
  t.data.transicoes.map((tr) => {
    const estilos = tr.estilos ?? t.data.estilos;
    const scores = tr.para === null && estilos.some((e) => e !== 'kyokushin'); // knockdown has no points
    return { ...tr, tecnica: t.id, estilos, pontos: scores ? wkfPoints(t.data.tipo, tr.alvo, tr.de, tr.wkf ?? t.data.wkf) : 0 };
  });

/** Checks what Zod can't: rules that cross collections. Returns the problems found. */
export function validate(c: { situacoes: Situation[]; tecnicas: Technique[]; katas: Kata[]; bases: Stance[]; condicoes: Condition[]; vitais: Vital[] }): string[] {
  const problems: string[] = [];
  const sit = new Map(c.situacoes.map((s) => [s.id, s]));
  const ids = (list: { id: string }[]) => new Set(list.map((x) => x.id));
  const base = new Map(c.bases.map((b) => [b.id, b]));
  const tec = ids(c.tecnicas), kata = ids(c.katas), cond = ids(c.condicoes), vital = ids(c.vitais);
  // Astro's reference() doesn't check that the target exists; a typo would silently drop the item from the page
  const checkRefs = (refs: { id: string }[], known: { has(id: string): boolean }, where: string) => {
    for (const r of refs) if (!known.has(r.id)) problems.push(`${where}: "${r.id}" não existe`);
  };
  const checkSelf = (refs: { id: string }[], id: string, where: string) => {
    if (refs.some((r) => r.id === id)) problems.push(`${where}: aponta para si mesmo`);
  };
  // two items with the same order make "previous" and "next" arbitrary
  const checkOrder = (list: { id: string; data: { ordem: number } }[], group: (x: never) => string) => {
    const taken = new Map<string, string>();
    for (const x of list) {
      const key = `${group(x as never)} ${x.data.ordem}`;
      if (taken.has(key)) problems.push(`${x.id}: "ordem" ${x.data.ordem} já é de ${taken.get(key)}`);
      taken.set(key, x.id);
    }
  };
  for (const { id, data } of [...c.situacoes, ...c.tecnicas, ...c.katas])
    for (const v of data.videos) if (v.fim && parseTime(v.fim) > parseTime(v.duracao)) problems.push(`${id}: vídeo ${v.youtube} termina depois do próprio fim (${v.fim} > ${v.duracao})`);
  checkOrder(c.situacoes, (s: Situation) => s.data.categoria);
  checkOrder(c.katas, (k: Kata) => k.data.estilo);
  const checkState = (state: string, estilos: Estilo[], where: string) => {
    const { situacao, papel } = parseState(state);
    const s = sit.get(situacao);
    if (!s) problems.push(`${where}: situação "${situacao}" não existe`);
    else {
      if (!(papel in s.data.papeis)) problems.push(`${where}: "${situacao}" não tem o papel "${papel}"`);
      for (const e of estilos) if (!s.data.estilos.includes(e)) problems.push(`${where}: "${situacao}" não existe em ${e}`);
    }
  };

  const seen = new Set<string>();
  for (const t of c.tecnicas) {
    const d = t.data;
    checkRefs(d.bases, base, `${t.id} › bases`);
    checkRefs(d.contras, tec, `${t.id} › contras`);
    checkRefs(d.encadeia, tec, `${t.id} › encadeia`);
    checkRefs(d.vitais, vital, `${t.id} › vitais`);
    checkSelf(d.contras, t.id, `${t.id} › contras`);
    checkSelf(d.encadeia, t.id, `${t.id} › encadeia`);
    for (const e of Object.keys(d.nos_estilos) as Estilo[]) if (!d.estilos.includes(e)) problems.push(`${t.id} › nos_estilos: ${e} não está em "estilos"`);
    for (const tr of d.transicoes) {
      const where = `${t.id} › ${tr.id}`;
      const estilos = tr.estilos ?? d.estilos;
      if (seen.has(tr.id)) problems.push(`${where}: id de transição repetido`);
      seen.add(tr.id);
      for (const e of estilos) if (!d.estilos.includes(e)) problems.push(`${where}: ${e} não está nos estilos da técnica`);
      checkState(tr.de, estilos, where);
      if (tr.para) checkState(tr.para, estilos, where);
      if (tr.para === tr.de) problems.push(`${where}: sai e chega em "${tr.de}"`);
      if (isJoint(t.id) && (tr.wkf ?? d.wkf)) problems.push(`${where}: cotovelo e joelho não pontuam na WKF; falta "wkf: false"`);
      checkRefs(tr.exige, cond, `${where} › exige`);
      if (tr.para === null) {
        if (!['tsuki', 'uchi', 'keri'].includes(d.tipo)) problems.push(`${where}: só soco, golpe de mão ou chute termina em ponto`);
        if (!tr.alvo) problems.push(`${where}: "para: null" exige "alvo"`);
        if (estilos.includes('kyokushin') && !legalInKnockdown(d.tipo, tr.alvo)) problems.push(`${where}: mão ou cotovelo no rosto é falta no Kyokushin; tire o estilo desta transição`);
      }
    }
  }
  for (const k of c.katas) {
    const d = k.data;
    checkRefs(d.equivalentes, kata, `${k.id} › equivalentes`);
    checkSelf(d.equivalentes, k.id, `${k.id} › equivalentes`);
    checkRefs(d.tecnicas, tec, `${k.id} › tecnicas`);
    checkRefs(d.bases, base, `${k.id} › bases`);
    let prev = 0;
    let facing: Dir = 'n';
    let at = [0, 0];
    for (const m of d.sequencia) {
      const where = `${k.id} › movimento ${m.n}`;
      checkRefs([m.base], base, where);
      if (m.tecnica) checkRefs([m.tecnica], tec, where);
      if (m.n !== prev && m.n !== prev + 1) problems.push(`${where}: contagem pula de ${prev} para ${m.n}`);
      if (m.giro !== undefined && (DIRS[facing] + m.giro - DIRS[m.dir]) % 360 !== 0) problems.push(`${where}: giro ${m.giro} não leva de "${facing}" a "${m.dir}"`);
      if (Math.hypot(m.pos[0] - at[0], m.pos[1] - at[1]) > MAX_STEPS) problems.push(`${where}: ${m.pos} fica longe demais de ${at}`);
      if (!base.get(m.base.id)?.data.estilos.includes(d.estilo)) problems.push(`${where}: a base ${m.base.id} não é de ${d.estilo}`);
      facing = m.dir;
      at = m.pos;
      prev = m.n;
    }
    if (d.sequencia.length && d.movimentos !== prev) problems.push(`${k.id}: a sequência vai até ${prev}, mas "movimentos" diz ${d.movimentos}`);
  }
  return problems;
}
