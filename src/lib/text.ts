// No imports: shared by build code and browser scripts.
/** Accent- and case-insensitive form used by the technique search (build index and browser query). */
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Shortens a text for search results: whole sentences while they fit in `max`, else whole words and "…". */
export function clip(s: string, max: number) {
  if (s.length <= max) return s;
  const end = Math.max(...['. ', '? ', '! '].map((p) => s.lastIndexOf(p, max - 1)));
  if (end >= max / 2) return s.slice(0, end + 1);
  return `${s.slice(0, s.lastIndexOf(' ', max - 1)).replace(/[\s,;:.]+$/, '')}…`;
}

/** "Como fazer mae-geri" / "How to do mae-geri": the words people type when they search for a technique. */
export const howTo = (name: string, lang: 'pt' | 'en') =>
  `${lang === 'pt' ? 'Como fazer' : 'How to do'} ${name[0].toLowerCase()}${name.slice(1)}`;
