import { DEFAULT_LOCALE, LOCALES } from './locale.constants';
import { Locale } from './locale.types';

const languageOf = (tag: string): string => tag.toLowerCase().split('-')[0];

// Picks the first language of the browser list that the site has; Portuguese otherwise.
export function detectLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const match = LOCALES.find((locale) => languageOf(locale) === languageOf(language));

    if (match) {
      return match;
    }
  }

  return DEFAULT_LOCALE;
}
