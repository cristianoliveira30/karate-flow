// Technique search, shared by the build (index) and the browser (query). No framework imports, so node --test can load it.
import { normalize } from '../../lib/text.ts';

const split = (s: string) => normalize(s).split(/[\s-]+/).filter(Boolean);

/** Accent-free index: each term spaced ("gyaku zuki") and glued ("gyakuzuki"), so hyphens never matter. */
export const searchIndex = (terms: string[]) =>
  [...new Set(terms.flatMap((t) => [split(t).join(' '), split(t).join('')]))].join(' ');

/** Every word of the query must be somewhere in the index. */
export const searchMatches = (index: string, query: string) => split(query).every((w) => index.includes(w));
