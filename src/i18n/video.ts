import type { Lang } from './ui';
import { fill } from './fill';

// Strings of the video facade, used by every page with videos.
const strings = {
  en: {
    'vid.play': 'Play video: {title} ({dur})', 'vid.defense': 'Defense', 'vid.channel': 'Channel',
    'vid.lang.pt': 'Portuguese audio', 'vid.lang.en': 'English audio', 'vid.lang.ja': 'Japanese audio', 'vid.lang.outro': 'Other language', 'vid.lang.sem-fala': 'No speech',
  },
  pt: {
    'vid.play': 'Ver vídeo: {title} ({dur})', 'vid.defense': 'Defesa', 'vid.channel': 'Canal',
    'vid.lang.pt': 'Áudio em português', 'vid.lang.en': 'Áudio em inglês', 'vid.lang.ja': 'Áudio em japonês', 'vid.lang.outro': 'Outro idioma', 'vid.lang.sem-fala': 'Sem fala',
  },
} satisfies Record<Lang, Record<string, string>>;
export const vi = (lang: Lang) => (key: keyof (typeof strings)['en'], vars: Record<string, string | number> = {}) => fill(strings[lang][key], vars);
