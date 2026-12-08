export type Locale = 'pt-BR' | 'en' | 'es';

export interface LocaleOption {
  locale: Locale;
  // Short code shown on the switcher button.
  short: string;
  // Name of the language written in that language.
  name: string;
}
