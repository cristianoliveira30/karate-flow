# The Karate Flow

[Português](#português) · [English](#english)

## Português

Um guia de estudo de karatê, gratuito e em dois idiomas (português e inglês). 空手, a mão vazia: nenhuma arma além do corpo, forjada pela repetição. O site cobre três estilos, Shotokan (o principal), Goju-ryu e Kyokushin, e segue os três K:

- **Kihon** (`/tecnicas/`): cada técnica com base, passo a passo, erros comuns, diferenças entre os estilos, como defender e vídeos.
- **Kata** (`/katas/`): o significado, a origem e o que observar em cada kata. Nos que têm a sequência completa, um player mostra cada movimento sobre o embusen, a linha no chão.
- **Kumite** (`/situacoes/` e o explorador da página inicial): distância, iniciativa e aberturas, e o que dá para fazer em cada momento.

### Os dois modos

O botão 武 do cabeçalho troca o modo do site inteiro.

- **Competitivo**: o kumite com regras, com os pontos da WKF. O Kyokushin aparece à parte, porque é knockdown e não conta pontos.
- **Tradicional**: sem placar. Um golpe que entra não encerra nada. Mostra os pontos vitais, por que são vulneráveis e o cuidado que pedem no treino. A página `/tradicional/` está sempre neste modo, e `?modo=tradicional` em qualquer link também o abre.

No código, `data-so="competitivo"` ou `data-so="tradicional"` marca o que só existe em um dos modos.

### Conteúdo

Fica em `src/content/`, em YAML. Ids e valores em português; textos sempre nos dois idiomas: `{ pt: "…", en: "…" }`.

| Onde | O que é |
| --- | --- |
| `tecnicas/` | Uma técnica por arquivo. `transicoes` diz de que situação ela sai (`de`) e aonde chega (`para`); `para: null` quer dizer que o golpe entrou limpo |
| `situacoes/` | Os momentos do kumite, com os papéis possíveis (`ataque`, `defesa`, `neutro`). `media/neutro` é uma situação mais um papel |
| `katas/` | Os katas, com fontes e, quando há, a sequência de movimentos |
| `bases.yaml`, `condicoes.yaml`, `vitais.yaml` | Bases (posições dos pés), condições para uma técnica funcionar e pontos vitais |

O formato de cada arquivo está em `src/content.config.ts`; as regras entre arquivos, em `src/lib/validate.ts`. Conteúdo quebrado derruba o build. Os pontos da WKF nunca são escritos à mão: `src/lib/points.ts` calcula.

### Fontes

- Valem: federações e associações, livros e manuais com autor, universidades e professores identificados, com linhagem conhecida.
- Não valem: wikis, fóruns, sites de compartilhamento de documentos, textos sem autor e lojas. O build recusa os endereços mais comuns.
- Um fato sem fonte confiável sai da página. Quando as fontes discordam, o texto diz isso.

### Comandos

Precisa de Node 22.23.4 ou mais novo e pnpm.

| Comando | O que faz |
| --- | --- |
| `pnpm install` | Instala as dependências |
| `pnpm dev` | Servidor local em `http://localhost:4321` |
| `pnpm test` | Testes |
| `pnpm check` | Tipos |
| `pnpm build` | Gera o site estático em `dist/` |
| `pnpm kanji` | Refaz a fonte com os caracteres japoneses em uso (precisa de internet). Rode depois de adicionar um caractere novo |

### Publicar com Docker

```sh
docker compose up -d --build                                  # http://localhost:8080
SITE_URL=https://seu-dominio.example docker compose up -d --build   # para a internet
```

`SITE_URL` é o endereço público, usado nos links canônicos, no sitemap e nas prévias de link. Ele entra no build: sem ele, tudo isso aponta para `http://localhost:8080`. `PORT` muda a porta. O compose só escuta em `127.0.0.1`; ponha um proxy com HTTPS na frente.

As chaves de doação e o endereço do repositório ficam em `src/config.ts`. Campo vazio, link escondido.

## English

A free karate study guide in two languages (Portuguese and English). 空手, the empty hand: no weapon but the body, forged by repetition. It covers three styles, Shotokan (the main one), Goju-ryu and Kyokushin, and follows the three K:

- **Kihon** (`/tecnicas/`): each technique with its stance, steps, common mistakes, differences between styles, how to defend it, and videos.
- **Kata** (`/katas/`): the meaning, the origin and what to look for in each kata. Where the full sequence is there, a player shows every movement on the embusen, the line on the floor.
- **Kumite** (`/situacoes/` and the explorer on the home page): distance, initiative and openings, and what you can do at each moment.

URLs and content ids are in Portuguese in both languages.

### The two modes

The 武 button in the header switches the whole site.

- **Competitive**: kumite with rules and WKF points. Kyokushin is shown apart, because it is knockdown and counts no points.
- **Traditional**: no score. A hit that lands ends nothing. It shows the vital points, why they are vulnerable and the care they ask for in training. The `/tradicional/` page is always in this mode, and `?modo=tradicional` on any link opens it too.

In the code, `data-so="competitivo"` or `data-so="tradicional"` marks what exists in one mode only.

### Content

It lives in `src/content/`, as YAML. Ids and values are in Portuguese; texts are always in both languages: `{ pt: "…", en: "…" }`.

| Where | What |
| --- | --- |
| `tecnicas/` | One technique per file. `transicoes` says which situation it starts from (`de`) and where it leads (`para`); `para: null` means it lands clean |
| `situacoes/` | The moments of kumite, with the possible roles (`ataque`, `defesa`, `neutro`). `media/neutro` is a situation plus a role |
| `katas/` | The kata, with sources and, where there is one, the sequence of movements |
| `bases.yaml`, `condicoes.yaml`, `vitais.yaml` | Stances (foot positions), the conditions a technique needs, and vital points |

The shape of each file is in `src/content.config.ts`; the rules across files are in `src/lib/validate.ts`. Broken content fails the build. WKF points are never typed: `src/lib/points.ts` works them out.

### Sources

- Accepted: federations and associations, books and manuals with a named author, universities, and named teachers with a known lineage.
- Not accepted: wikis, forums, document-sharing sites, texts with no author, and shops. The build refuses the most common addresses.
- A fact without a reliable source leaves the page. When sources disagree, the text says so.

### Commands

You need Node 22.23.4 or newer, and pnpm.

| Command | What it does |
| --- | --- |
| `pnpm install` | Installs the dependencies |
| `pnpm dev` | Local server at `http://localhost:4321` |
| `pnpm test` | Tests |
| `pnpm check` | Types |
| `pnpm build` | Builds the static site into `dist/` |
| `pnpm kanji` | Rebuilds the font with the Japanese characters in use (needs internet). Run it after adding a new character |

### Deploying with Docker

```sh
docker compose up -d --build                                  # http://localhost:8080
SITE_URL=https://your-domain.example docker compose up -d --build   # for the internet
```

`SITE_URL` is the public address, used by the canonical links, the sitemap and the link previews. It goes into the build: without it they all point to `http://localhost:8080`. `PORT` changes the port. Compose only listens on `127.0.0.1`; put a proxy with HTTPS in front.

The donation keys and the repository address are in `src/config.ts`. Empty field, hidden link.
