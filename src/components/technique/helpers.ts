// Build-time data helpers shared by the technique and situation pages.
import { estilos, tipoLabel } from '../../i18n/terms';
import type { PageKey } from '../../i18n/pages';
import type { Estilo, Technique, Transition, Vital } from '../../lib/graph';
import { isJoint } from '../../lib/points';

export type Tipo = Technique['data']['tipo'];
export const tipoOrder = Object.keys(tipoLabel) as Tipo[];

/** By kind, then easiest first, then by name. */
export const sortTechniques = (list: Technique[]) =>
  [...list].sort((a, b) =>
    tipoOrder.indexOf(a.data.tipo) - tipoOrder.indexOf(b.data.tipo) || a.data.nivel - b.data.nivel || a.data.nome.localeCompare(b.data.nome));

/** Shotokan first, whatever the order in the YAML. */
export const inOrder = (list: Estilo[]) => estilos.filter((e) => list.includes(e));

/** WKF points mean nothing on a path only Kyokushin (knockdown) uses. */
export const onlyKnockdown = (tr: Transition) => tr.estilos.every((e) => e === 'kyokushin');

/** Why a strike is worth nothing in WKF kumite (Kumite Rules 2026, 9.1.1), when a rule names the reason. */
export const whyNoPoints = (tr: Transition): PageKey | undefined => {
  if (tr.alvo === 'gedan') return 'pts.whyGedan';
  if (isJoint(tr.tecnica)) return 'pts.whyJoint';
  if (tr.alvo === 'jodan') return 'pts.whyOpen';
};

/** Lists longer than `over` show `keep` items and fold the rest. */
export const FOLD = { over: 9, keep: 6 };

/**
 * Techniques that name `t` in "contras" or "encadeia", most relevant first: the higher `t` is on their list, the better;
 * then, for combinations, the ones that leave you right where `t` starts; then the easiest.
 */
export function thatName(t: Technique, field: 'contras' | 'encadeia', all: Technique[]) {
  const starts = new Set(t.data.transicoes.map((tr) => tr.de));
  const place = (o: Technique) => o.data[field].findIndex((r) => r.id === t.id);
  const gap = (o: Technique) => Number(field === 'encadeia' && !o.data.transicoes.some((tr) => tr.para && starts.has(tr.para)));
  return all.filter((o) => place(o) >= 0)
    .sort((a, b) => place(a) - place(b) || gap(a) - gap(b) || a.data.nivel - b.data.nivel || a.data.nome.localeCompare(b.data.nome));
}

/** The vital points a target reaches: jodan is head and neck, chudan the trunk, gedan the groin and legs. */
export const atTarget = (vitals: Vital[], alvo: Transition['alvo']) =>
  vitals.filter(({ id, data: { regiao } }) =>
    alvo === (id === 'virilha' || regiao === 'pernas' ? 'gedan' : regiao === 'tronco' ? 'chudan' : 'jodan'));

/** Longest piece a title can't break inside of ("Mae-geri" breaks after the hyphen); feeds .c-hero-title's --chars. */
export const longestPiece = (s: string) => Math.max(...s.split(/(?<=-)|\s+/).map((w) => w.length));
