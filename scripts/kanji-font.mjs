// Regenerates src/assets/kanji.woff2: Shippori Mincho B1 ExtraBold (SIL OFL 1.1) with only the Japanese characters the site uses.
// Run it (`pnpm kanji`) when content or labels gain a new character; src/lib/kanji.test.ts tells you when.
import { writeFileSync } from 'node:fs';
import { usedKanji } from '../src/lib/kanji.ts';

const chars = usedKanji();
const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@800&text=${encodeURIComponent(chars)}`, {
  headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' }, // or Google answers with TTF
})).text();
const url = css.match(/url\((https:[^)]+)\) format\('woff2'\)/)?.[1];
if (!url || css.split('@font-face').length !== 2) throw new Error(`Unexpected answer from Google Fonts:\n${css}`);
const font = Buffer.from(await (await fetch(url)).arrayBuffer());
if (font.toString('latin1', 0, 4) !== 'wOF2') throw new Error('Not a woff2 file');
writeFileSync(new URL('../src/assets/kanji.woff2', import.meta.url), font);
writeFileSync(new URL('../src/assets/kanji.txt', import.meta.url), chars + '\n');
console.log(`${[...chars].length} characters, ${(font.length / 1024).toFixed(1)} KB`);
