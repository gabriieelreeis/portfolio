import { Locale, LocaleOption } from './locale.types';

export const DEFAULT_LOCALE: Locale = 'pt-BR';

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { locale: 'pt-BR', short: 'PT', name: 'Português' },
  { locale: 'en', short: 'EN', name: 'English' },
  { locale: 'es', short: 'ES', name: 'Español' },
];

export const LOCALES: readonly Locale[] = LOCALE_OPTIONS.map((option) => option.locale);
