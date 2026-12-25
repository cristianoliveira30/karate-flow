## Development

Start the dev server in background mode: `astro dev --background` (then `astro dev stop | status | logs`).

- Content lives in `src/content/` (YAML, ids and values in Portuguese), validated by `src/content.config.ts` (each file) and `src/lib/validate.ts` (rules across files). Broken content fails the build.
- Model: a situation + role is a state (`media/neutro`), a technique is a path between states, `para: null` is a point. WKF points are computed in `src/lib/points.ts`, never written in the content.
- Red only means "it lands" (point, kiai) or the primary button. Belt colors only mean belts. Styles are told apart by their kanji mark, never by color.
- After adding a Japanese character anywhere, run `pnpm kanji` (needs internet): the font only carries the characters in use, and a test fails when one is missing.
- Before finishing: `pnpm test && pnpm check && pnpm build`.

Astro docs: https://docs.astro.build
