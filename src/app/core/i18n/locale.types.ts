export type Locale = 'pt-BR' | 'en' | 'es';

export interface LocaleOption {
  locale: Locale;
  // Short code shown on the switcher.
  short: string;
  // Name of the language written in that language.
  name: string;
  // First segment of the URLs in this language; empty for the default one.
  segment: '' | 'en' | 'es';
  // Value of og:locale.
  ogLocale: string;
}
