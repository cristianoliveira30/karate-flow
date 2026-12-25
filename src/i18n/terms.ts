import type { CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

// Display labels for the enum values used in the content YAML.
// Typed by the schema enums: a new enum value without a label fails `pnpm check`.
type Labels<K extends string = string> = Record<K, Record<Lang, string>>;
type Tech = CollectionEntry<'tecnicas'>['data'];
type Sit = CollectionEntry<'situacoes'>['data'];

/** The three styles, main one first. `kanji` doubles as the style's mark next to its name. */
export const estilos = ['shotokan', 'goju-ryu', 'kyokushin'] as const satisfies readonly Tech['estilos'][number][];
export const estiloInfo: Record<Tech['estilos'][number], { nome: string; kanji: string; mark: string }> = {
  shotokan: { nome: 'Shotokan', kanji: '松濤館', mark: '松' },
  'goju-ryu': { nome: 'Goju-ryu', kanji: '剛柔流', mark: '剛' },
  kyokushin: { nome: 'Kyokushin', kanji: '極真', mark: '極' },
};

export const papelLabel: Labels<keyof Sit['papeis']> = {
  ataque: { pt: 'Com a iniciativa', en: 'With the initiative' },
  defesa: { pt: 'Na defesa', en: 'Defending' },
  neutro: { pt: 'Neutro', en: 'Neutral' },
};

export const tipoLabel: Labels<Tech['tipo']> = {
  tsuki: { pt: 'Soco', en: 'Punch' },
  uchi: { pt: 'Golpe de mão', en: 'Strike' },
  keri: { pt: 'Chute', en: 'Kick' },
  uke: { pt: 'Defesa', en: 'Block' },
  sabaki: { pt: 'Deslocamento', en: 'Footwork' },
  nage: { pt: 'Varredura e projeção', en: 'Sweep & throw' },
  kumi: { pt: 'Controle', en: 'Control' },
};
export const tipoPlural: Labels<Tech['tipo']> = {
  tsuki: { pt: 'Socos', en: 'Punches' },
  uchi: { pt: 'Golpes de mão', en: 'Strikes' },
  keri: { pt: 'Chutes', en: 'Kicks' },
  uke: { pt: 'Defesas', en: 'Blocks' },
  sabaki: { pt: 'Deslocamentos', en: 'Footwork' },
  nage: { pt: 'Varreduras e projeções', en: 'Sweeps & throws' },
  kumi: { pt: 'Controles', en: 'Controls' },
};
/** Japanese name of each kind. */
export const tipoJapones: Record<Tech['tipo'], { romaji: string; kanji: string }> = {
  tsuki: { romaji: 'Tsuki-waza', kanji: '突き技' },
  uchi: { romaji: 'Uchi-waza', kanji: '打ち技' },
  keri: { romaji: 'Keri-waza', kanji: '蹴り技' },
  uke: { romaji: 'Uke-waza', kanji: '受け技' },
  sabaki: { romaji: 'Sabaki', kanji: '捌き' },
  nage: { romaji: 'Nage-waza', kanji: '投げ技' },
  kumi: { romaji: 'Kakie', kanji: 'カキエ' },
};

export const alvoLabel: Labels<NonNullable<Tech['transicoes'][number]['alvo']>> = {
  jodan: { pt: 'Jodan (cabeça)', en: 'Jodan (head)' },
  chudan: { pt: 'Chudan (tronco)', en: 'Chudan (torso)' },
  gedan: { pt: 'Gedan (pernas)', en: 'Gedan (legs)' },
};

export const categoriaLabel: Labels<Sit['categoria']> = {
  distancia: { pt: 'Distância', en: 'Distance' },
  iniciativa: { pt: 'Iniciativa', en: 'Initiative' },
  contato: { pt: 'Contato', en: 'Contact' },
  abertura: { pt: 'Abertura', en: 'Opening' },
  desequilibrio: { pt: 'Desequilíbrio', en: 'Off-balance' },
};
/** Left → right on the map: from far apart to about to score. */
export const categoriaOrder = ['distancia', 'iniciativa', 'contato', 'abertura', 'desequilibrio'] as const satisfies readonly Sit['categoria'][];

export const nivelLabel: Record<number, Record<Lang, string>> = {
  1: { pt: 'Iniciante', en: 'Beginner' },
  2: { pt: 'Intermediário', en: 'Intermediate' },
  3: { pt: 'Avançado', en: 'Advanced' },
};

export const condicaoTipoLabel: Labels<CollectionEntry<'condicoes'>['data']['tipo']> = {
  momento: { pt: 'Momento', en: 'Timing' },
  contato: { pt: 'Contato', en: 'Contact' },
  corpo: { pt: 'Corpo', en: 'Body' },
};

/** WKF names of the point values. */
export const pontoLabel: Record<1 | 2 | 3, string> = { 1: 'Yuko', 2: 'Waza-ari', 3: 'Ippon' };

export const label = (map: Labels, key: string, lang: Lang) => map[key]?.[lang] ?? key;
