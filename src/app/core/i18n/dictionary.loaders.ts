import ptContent from '@assets/i18n/pt-BR/content.json';
import ptUi from '@assets/i18n/pt-BR/ui.json';
import { Dictionary } from './i18n.types';
import { Locale } from './locale.types';

// Portuguese ships with the app; the other languages are separate chunks fetched on demand.
export const DEFAULT_DICTIONARY: Dictionary = { ui: ptUi, content: ptContent };

export const DICTIONARY_LOADERS: Readonly<Record<Locale, () => Promise<Dictionary>>> = {
  'pt-BR': () => Promise.resolve(DEFAULT_DICTIONARY),
  en: async () => {
    const [ui, content] = await Promise.all([
      import('@assets/i18n/en/ui.json'),
      import('@assets/i18n/en/content.json'),
    ]);

    return { ui: ui.default, content: content.default };
  },
  es: async () => {
    const [ui, content] = await Promise.all([
      import('@assets/i18n/es/ui.json'),
      import('@assets/i18n/es/content.json'),
    ]);

    return { ui: ui.default, content: content.default };
  },
};
