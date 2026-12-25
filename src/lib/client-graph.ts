// Build-time: turns the content graph into a small, already-localized JSON for the browser (explorer and map).
import { allStates, loadGraph, parseState, type Estilo, type Graph, type Papel, type Technique, type Transition } from './graph';
import { isJoint, legalInKnockdown } from './points';
import { href, tx, type Lang } from '../i18n/ui';
import { alvoLabel, categoriaLabel, categoriaOrder, estiloInfo, estilos, label, papelLabel, pontoLabel, tipoPlural } from '../i18n/terms';
import { explorerStrings, type ExplorerStrings } from '../i18n/explorer';

export type StyleId = Estilo | 'todos';

export interface ClientState {
  id: string; // "media/neutro"
  sit: string;
  name: string;
  jp?: { romaji: string; kanji: string };
  role: Papel;
  roleLabel: string;
  cat: string;
  adv: number; // 0-10
  text: string;
  estilos: Estilo[];
  href: string;
}

export interface ClientTech { name: string; trad: string; tipo: string; href: string }

export interface ClientExit {
  id: string;
  tec: string;
  to: string | null; // null = lands clean, the exchange ends
  pts: 0 | 1 | 2 | 3; // WKF
  why?: string; // lands, but scores 0: the reason
  alvo?: string;
  vit?: string[]; // vital points this strike reaches (traditional mode)
  estilos: Estilo[];
  livre?: true; // Kyokushin has it too, but only outside its tournament (inStyle in match.ts)
  req: string[];
}

export interface ClientGraph {
  states: Record<string, ClientState>;
  techs: Record<string, ClientTech>;
  exits: Record<string, ClientExit[]>; // by origin state
  tipos: { id: string; label: string }[]; // group order
  cats: { id: string; label: string }[]; // map columns
  styles: { id: StyleId; name: string; mark?: string }[];
  pontos: typeof pontoLabel;
  t: ExplorerStrings;
}

/** Why a clean hit scores 0 (WKF Kumite Rules 2026: 8.4, 8.5 and 9.1.1). */
function zeroReason(tr: Transition, tipo: string, t: ExplorerStrings) {
  if (tr.estilos.every((e) => e === 'kyokushin')) return t['ex.why.knockdown'];
  if (tr.alvo === 'gedan') return t['ex.why.gedan'];
  if (isJoint(tr.tecnica)) return t['ex.why.joint'];
  if (tipo === 'keri') return tr.de.startsWith('caido/') ? t['ex.why.down'] : t['ex.why.fall']; // the other kick with wkf: false is do-mawashi-kaiten-geri
  return t['ex.why.face'];
}

/** What the Kyokushin tournament forbids (IKO/WKO rules: hands to the head, holding, hitting someone down or from behind). */
const FOUL = /^(agarre|caido|costas)\//;
const onlyByRule = (tr: Transition, t: Technique['data']) =>
  t.estilos.filter((e) => !tr.estilos.includes(e)).join() === 'kyokushin' &&
  (!legalInKnockdown(t.tipo, tr.alvo) || FOUL.test(tr.de) || FOUL.test(tr.para ?? ''));

/** The technique's vital points at the height of this strike. */
function vitalsOf(tr: Transition, ids: { id: string }[], g: Graph) {
  const at = { jodan: ['cabeca', 'pescoco'], chudan: ['tronco'], gedan: ['pernas'] };
  return ids.map((v) => g.vital.get(v.id)!).filter(({ id, data }) => tr.alvo && (id === 'virilha' ? tr.alvo === 'gedan' : at[tr.alvo].includes(data.regiao)));
}

export function toClientGraph(g: Graph, lang: Lang): ClientGraph {
  const t = explorerStrings(lang);
  const catRank = (id: string) => categoriaOrder.indexOf(g.situacao.get(id)!.data.categoria) * 100 + g.situacao.get(id)!.data.ordem;

  const states = Object.fromEntries(
    allStates([...g.situacoes].sort((a, b) => catRank(a.id) - catRank(b.id))).map((id): [string, ClientState] => {
      const { situacao, papel } = parseState(id);
      const d = g.situacao.get(situacao)!.data;
      return [id, {
        id, sit: situacao, name: tx(d.nome, lang), jp: d.japones, role: papel, roleLabel: label(papelLabel, papel, lang),
        cat: d.categoria, adv: d.papeis[papel]!.vantagem, text: tx(d.descricao, lang), estilos: d.estilos,
        href: `${href.situation(lang, situacao)}#${papel}`,
      }];
    }),
  );

  const techs = Object.fromEntries(g.tecnicas.map(({ id, data: d }: Technique): [string, ClientTech] =>
    [id, { name: d.nome, trad: tx(d.traducao, lang), tipo: d.tipo, href: href.technique(lang, id) }]));

  const exits: ClientGraph['exits'] = {};
  for (const tr of g.transitions) {
    const tec = g.tecnica.get(tr.tecnica)!.data;
    const vit = tr.para === null ? vitalsOf(tr, tec.vitais, g).map((v) => tx(v.data.nome, lang)) : [];
    (exits[tr.de] ??= []).push({
      id: tr.id, tec: tr.tecnica, to: tr.para, pts: tr.pontos,
      ...(tr.para === null && !tr.pontos && { why: zeroReason(tr, tec.tipo, t) }),
      ...(tr.alvo && { alvo: label(alvoLabel, tr.alvo, lang) }),
      ...(vit.length && { vit }),
      estilos: tr.estilos,
      ...(onlyByRule(tr, tec) && { livre: true as const }),
      req: tr.exige.map((r) => tx(g.condicao.get(r.id)!.data.nome, lang)),
    });
  }
  // hits first (best value on top), then by name
  for (const list of Object.values(exits))
    list.sort((a, b) => Number(a.to !== null) - Number(b.to !== null) || b.pts - a.pts || techs[a.tec].name.localeCompare(techs[b.tec].name, lang));

  return {
    states, techs, exits,
    tipos: Object.keys(tipoPlural).map((id) => ({ id, label: label(tipoPlural, id, lang) })),
    cats: categoriaOrder.map((id) => ({ id, label: label(categoriaLabel, id, lang) })),
    styles: [...estilos.map((id) => ({ id, name: estiloInfo[id].nome, mark: estiloInfo[id].mark })), { id: 'todos', name: t['ex.all'] }],
    pontos: pontoLabel,
    t,
  };
}

export const loadClientGraph = async (lang: Lang) => toClientGraph(await loadGraph(), lang);
