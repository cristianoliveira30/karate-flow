// Build tooling only (scripts/kanji-font.mjs and kanji.test.ts): every Japanese character in the sources, sorted.
import { readdirSync, readFileSync } from 'node:fs';

const src = new URL('../', import.meta.url);
export function usedKanji(): string {
  const chars = new Set<string>();
  for (const f of readdirSync(src, { recursive: true, encoding: 'utf8' })) {
    if (!/\.(ya?ml|ts|astro)$/.test(f) || f.endsWith('.test.ts')) continue;
    for (const c of readFileSync(new URL(f, src), 'utf8').match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー・々]/gu) ?? []) chars.add(c);
  }
  return [...chars].sort().join('');
}
