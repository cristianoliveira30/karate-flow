import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parseTime, TIME_RE } from './lib/time';

// Data ids and values are Portuguese (labels in i18n/terms.ts); technique and kata names are Japanese, romanized.
// strict: an unquoted comma in a YAML flow map (`{ pt: a, b, en: c }`) makes a stray key; fail instead of cutting the text
const texto = z.object({ pt: z.string().min(1), en: z.string().min(1) }).strict();
const kanji = z.string().regex(/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー・々]+$/u, 'só caracteres japoneses');

export const estilo = z.enum(['shotokan', 'goju-ryu', 'kyokushin']);
export const papel = z.enum(['ataque', 'defesa', 'neutro']);
export const alvo = z.enum(['jodan', 'chudan', 'gedan']);
const nivel = z.number().int().min(1).max(3); // 1 iniciante, 2 intermediário, 3 avançado
const tempo = z.string().regex(TIME_RE, 'use "m:ss" ou "h:mm:ss"');

// A YouTube video, whole or a segment (inicio + fim). "idioma" is the audio language.
export const video = z
  .object({
    youtube: z.string().regex(/^[\w-]{11}$/, 'id do YouTube (11 caracteres)'),
    inicio: tempo.optional(),
    fim: tempo.optional(),
    duracao: tempo, // full length of the video
    canal: z.string().min(1),
    idioma: z.enum(['pt', 'en', 'ja', 'outro', 'sem-fala']),
    estilo: estilo.optional(), // style shown, when it matters
    foco: z.enum(['ataque', 'defesa']).default('ataque'), // ataque = how to do it; defesa = how to defend it
    titulo: texto,
  })
  .strict()
  .superRefine((v, ctx) => {
    if (!v.inicio !== !v.fim) ctx.addIssue({ code: 'custom', message: `vídeo ${v.youtube}: "inicio" e "fim" andam juntos` });
    if (v.inicio && v.fim && parseTime(v.fim) <= parseTime(v.inicio)) ctx.addIssue({ code: 'custom', message: `vídeo ${v.youtube}: "fim" precisa vir depois de "inicio"` });
  });
export type Video = z.input<typeof video>;

// A foot seen from above: x to the right, y forward (in shoulder widths), ang = toes, degrees clockwise (0 = forward).
const pe = z.object({ x: z.number(), y: z.number(), ang: z.number(), ponta: z.boolean().default(false) }).strict(); // ponta: only the ball of the foot touches

const bases = defineCollection({
  loader: file('src/content/bases.yaml'),
  schema: z.object({
    id: z.string(),
    nome: z.string().min(1),
    kanji,
    traducao: texto,
    estilos: z.array(estilo).min(1),
    pes: z.object({ esq: pe, dir: pe }).strict(),
    peso: z.number().int().min(0).max(100), // % of the weight on the LEFT (front) foot
    descricao: texto,
  }).strict(),
});

// What a technique needs to exist: a moment, a contact, a condition of the opponent.
const condicoes = defineCollection({
  loader: file('src/content/condicoes.yaml'),
  schema: z.object({ id: z.string(), tipo: z.enum(['momento', 'contato', 'corpo']), nome: texto }).strict(),
});

const situacoes = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/situacoes' }),
  schema: z.object({
    nome: texto,
    japones: z.object({ romaji: z.string(), kanji }).strict().optional(),
    categoria: z.enum(['distancia', 'iniciativa', 'abertura', 'contato', 'desequilibrio']),
    ordem: z.number().int(), // order inside the category
    estilos: z.array(estilo).min(1).default(['shotokan', 'goju-ryu', 'kyokushin']),
    // vantagem: 0 (about to be hit) to 10 (about to score)
    papeis: z.partialRecord(papel, z.object({ vantagem: z.number().int().min(0).max(10) })),
    descricao: texto,
    videos: z.array(video).default([]),
  }).strict(),
});

// "situacao/papel", e.g. "media/neutro"; existence is checked in src/lib/validate.ts
const estado = z.string().regex(/^[a-z0-9-]+\/[a-z]+$/, 'use "situacao/papel"');
const passo = z.object({ texto, detalhe: texto.optional(), erro: texto.optional() }).strict();

const tecnicas = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/tecnicas' }),
  schema: z.object({
    nome: z.string().min(1), // "Gyaku-zuki"
    kanji,
    traducao: texto, // "Soco invertido" / "Reverse punch"
    tipo: z.enum(['tsuki', 'uchi', 'keri', 'uke', 'sabaki', 'nage', 'kumi']),
    estilos: z.array(estilo).min(1),
    nivel,
    apelidos: z.array(z.string()).default([]),
    superficie: texto.optional(), // striking/blocking surface: "Seiken (dois primeiros nós dos dedos)"
    wkf: z.boolean().default(true), // may score in WKF kumite (elbows, knees, low kicks don't)
    descricao: texto,
    bases: z.array(reference('bases')).default([]),
    transicoes: z.array(
      z.object({
        id: z.string(),
        estilos: z.array(estilo).min(1).optional(), // default: the technique's
        de: estado,
        para: estado.nullable(), // null = lands clean: point, the exchange ends
        alvo: alvo.optional(), // required when para is null
        wkf: z.boolean().optional(), // default: the technique's (an open hand scores to the body, never to the face)
        exige: z.array(reference('condicoes')).default([]),
        passos: z.array(passo).optional(), // overrides the technique's passos
      }).strict(),
    ).min(1),
    passos: z.array(passo).min(3),
    nos_estilos: z.partialRecord(estilo, texto).default({}), // how each style does it differently
    vitais: z.array(reference('vitais')).default([]), // where it aims in traditional karate and self-defence
    tradicional: texto.optional(), // how it is used there: contact, distance, what follows
    contras: z.array(reference('tecnicas')).default([]), // techniques that defend this one
    encadeia: z.array(reference('tecnicas')).default([]),
    videos: z.array(video).default([]),
  }).strict(),
});

// Vital points (kyusho), for the traditional mode: where a strike does the most harm, so what to protect first.
const vitais = defineCollection({
  loader: file('src/content/vitais.yaml'),
  schema: z.object({
    id: z.string(),
    nome: texto,
    japones: z.object({ romaji: z.string(), kanji }).strict().optional(), // only when a source gives it
    regiao: z.enum(['cabeca', 'pescoco', 'tronco', 'pernas']),
    vista: z.enum(['frente', 'costas']), // side of the body drawing
    x: z.number().min(0).max(100), // place on the drawing, in % of its width and height
    y: z.number().min(0).max(100),
    descricao: texto, // why it is vulnerable, and the care it asks for in training
  }).strict(),
});

// The way the body faces on the floor plan. n = where the performer faces at the start (up on the drawing).
const direcao = z.enum(['n', 'ne', 'l', 'se', 's', 'so', 'o', 'no']); // norte, nordeste, leste… (n is up, l is right)
const movimento = z.object({
  n: z.number().int().min(1), // official count; two actions inside one count repeat the number
  dir: direcao, // where the body faces at the end of the movement
  pos: z.tuple([z.number(), z.number()]), // where the body ends up, in steps from the start: [right, forward]
  base: reference('bases'),
  lado: z.enum(['esq', 'dir']), // front foot
  tecnica: reference('tecnicas').optional(),
  nome: z.string().min(1), // "Hidari gedan-barai"
  texto,
  kiai: z.boolean().default(false),
  giro: z.number().int().optional(), // degrees turned to get here, + = clockwise; only when it isn't the short way (or it is a 180)
}).strict();

// Anyone can edit or upload to these; a fact needs a federation, a dojo, a book or a named teacher behind it.
const fonte = z.url().refine((u) => !/\b(wikipedia|wikiwand|fandom|pdfcoffee|scribd|quora|reddit)\./.test(u), 'fonte não confiável: use federação, dojo, livro ou professor identificado');

const katas = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/katas' }),
  schema: z.object({
    nome: z.string().min(1),
    kanji: kanji.optional(),
    estilo,
    significado: texto,
    ordem: z.number().int(), // teaching order inside the style
    nivel,
    movimentos: z.number().int().optional(), // official count, when there is one
    apelidos: z.array(z.string()).default([]),
    descricao: texto,
    origem: texto.optional(),
    observe: z.array(texto).default([]), // what to look for
    bunkai: texto.optional(), // what the movements are for, against a partner
    equivalentes: z.array(reference('katas')).default([]), // same root kata in another style
    tecnicas: z.array(reference('tecnicas')).default([]),
    bases: z.array(reference('bases')).default([]),
    sequencia: z.array(movimento).default([]),
    fontes: z.array(fonte).min(1), // where the facts were checked
    videos: z.array(video).default([]),
  }).strict(),
});

export const collections = { bases, condicoes, situacoes, vitais, tecnicas, katas };
