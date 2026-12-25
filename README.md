# The Karate Flow 空手

**[Português](#português) · [English](#english)**

![The Karate Flow](public/og.png)

---

## Português

**Karatê quer dizer mão vazia.** Nenhuma arma além do corpo, e anos repetindo o mesmo golpe até um só bastar. O Karate Flow é um guia de estudo gratuito, em português e inglês, para quem treina, quer começar ou parou e sente falta do dojo.

Ele cobre três estilos, **Shotokan** (o principal), **Goju-ryu** e **Kyokushin**, e segue os três K do treino.

### O que tem no site

- **Kihon:** 57 técnicas com passo a passo, erros comuns, o que muda em cada estilo, como defender e vídeos.
- **Kata:** 59 katas, com significado, origem e o que observar. Em 12 deles, uma animação mostra os pés no chão, movimento por movimento.
- **Kumite:** 13 situações de luta e um explorador em que você lê a distância, decide e entra.
- **Fundamentos:** bases, regras, faixas, etiqueta do dojo e história.

### Competitivo ou tradicional

O botão 武 no topo troca o site inteiro de modo.

| Competitivo | Tradicional |
| --- | --- |
| ![Modo competitivo](docs/competitivo.jpg) | ![Modo tradicional](docs/tradicional.jpg) |
| Kumite com regras e os pontos da WKF. No Kyokushin vale o knockdown. | Sem placar. Levar um golpe não é perder: você aguenta, continua e ainda pode vencer. Mostra os pontos vitais e o cuidado que eles pedem. |

### Contribua

Você treina e viu um movimento errado? Sua escola faz diferente? Conhece um vídeo melhor? **[Abra uma issue](https://github.com/cristianoliveira30/karate-flow/issues/new)** e conte. Não precisa saber programar. Ajuda muito dizer:

- o nome da técnica ou do kata e **o número do movimento**;
- o seu estilo ou escola, porque a mesma técnica muda de uma para outra;
- de onde vem a informação, se tiver.

**Fontes que valem:** federações e associações, livros e manuais com autor, universidades e professores identificados. Wikis, fóruns e textos sem autor não valem. Quando as fontes discordam, o site diz isso.

Quem programa pode mandar um pull request. O conteúdo fica em arquivos YAML, um por técnica e por kata; veja [Desenvolvimento](#desenvolvimento--development).

### Apoie

O projeto é gratuito e sem anúncios. Uma ⭐ no repositório já ajuda. Se quiser ir além, dá para apoiar pelo [GitHub Sponsors](https://github.com/sponsors/cristianoliveira30) ou pelo [Ko-fi](https://ko-fi.com/cristianoliveira30).

> Este site ajuda a estudar, mas não substitui um professor. Treine contato e pontos vitais só com supervisão.

---

## English

**Karate means empty hand.** No weapon but the body, and years repeating the same strike until one is enough. The Karate Flow is a free study guide, in English and Portuguese, for people who train, want to start, or stopped and miss the dojo.

It covers three styles, **Shotokan** (the main one), **Goju-ryu** and **Kyokushin**, and follows the three K of training.

### What's on the site

- **Kihon:** 57 techniques with step-by-step instructions, common mistakes, what changes in each style, how to defend, and videos.
- **Kata:** 59 kata, with meaning, origin and what to look for. For 12 of them, an animation shows the feet on the floor, move by move.
- **Kumite:** 13 fighting situations and an explorer where you read the distance, decide and go in.
- **Fundamentals:** stances, rules, belts, dojo etiquette and history.

### Competitive or traditional

The 武 button at the top switches the whole site (pictures [above](#competitivo-ou-tradicional)).

- **Competitive:** kumite with rules and WKF points. Kyokushin follows knockdown rules.
- **Traditional:** no score. Taking a hit isn't losing: you absorb it, go on and can still win. It shows the vital points and the care they ask for.

### Contribute

Do you train and spotted a wrong move? Does your school do it differently? Know a better video? **[Open an issue](https://github.com/cristianoliveira30/karate-flow/issues/new)** and tell us. No coding needed. It helps a lot to say:

- the name of the technique or kata and **the number of the move**;
- your style or school, since the same technique changes from one to another;
- where the information comes from, if you have it.

**Accepted sources:** federations and associations, books and manuals with a named author, universities, and named teachers. Wikis, forums and unsigned texts are not accepted. When sources disagree, the site says so.

Developers can send a pull request. Content lives in YAML files, one per technique and per kata; see [Development](#desenvolvimento--development).

### Support

The project is free and has no ads. A ⭐ on the repository already helps. To go further, you can support it through [GitHub Sponsors](https://github.com/sponsors/cristianoliveira30) or [Ko-fi](https://ko-fi.com/cristianoliveira30).

> This site helps you study, but it doesn't replace a teacher. Train contact and vital points only under supervision.

---

## Desenvolvimento / Development

Astro (static), TypeScript, GSAP + Lenis. Node 22.23.4+ and pnpm. Content ids and URLs are in Portuguese; code is in English.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm test     # unit tests
pnpm check    # types
pnpm build    # static site in dist/ (fails on invalid content)
pnpm kanji    # rebuilds the kanji font; run it after adding a new Japanese character (needs internet)
```

**Where things are**

| Path | What |
| --- | --- |
| `src/content/tecnicas/` | One technique per file. `transicoes` says which situation it starts from (`de`) and where it leads (`para`); `para: null` means it lands clean |
| `src/content/katas/` | The kata, their sources and, where there is one, the sequence of moves |
| `src/content/situacoes/` | The moments of kumite, with the possible roles |
| `src/content/*.yaml` | Stances, conditions and vital points |
| `src/content.config.ts`, `src/lib/validate.ts` | The content rules. Broken content fails the build, and so do links to wikis |
| `src/lib/points.ts` | Works out the WKF points; they are never typed in the content |
| `src/i18n/` | Interface texts. Every text exists in both languages: `{ pt: "…", en: "…" }` |
| `src/config.ts` | Repository address and donation channels |

In the pages, `data-so="competitivo"` or `data-so="tradicional"` marks what exists in one mode only.

**Deploy**

- **Docker:** `docker compose up -d --build`, then open http://localhost:8080. It only listens on `127.0.0.1`; put a proxy with HTTPS in front to go public.
- **Cloudflare Workers** (`wrangler.jsonc`): build command `pnpm test && pnpm check && pnpm build`, deploy command `npx wrangler deploy`. The worker only answers `/`, choosing the language.

The public address used by canonical links, the sitemap and link previews is in `astro.config.mjs`. For a copy on another domain, set `SITE_URL` in the build.

## Licença / License

[MIT](LICENSE) © Cristian Oliveira. Pode usar, mudar e distribuir, mantendo o aviso de autoria. / Use it, change it and share it, keeping the copyright notice.

`src/assets/kanji.woff2` é um recorte da fonte / is a subset of the font Shippori Mincho B1, [SIL Open Font License 1.1](https://openfontlicense.org).
