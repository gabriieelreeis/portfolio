import { Locale, LocaleOption } from './locale.types';

export const DEFAULT_LOCALE: Locale = 'pt-BR';

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { locale: 'pt-BR', short: 'PT', name: 'Português', segment: '', ogLocale: 'pt_BR' },
  { locale: 'en', short: 'EN', name: 'English', segment: 'en', ogLocale: 'en_US' },
  { locale: 'es', short: 'ES', name: 'Español', segment: 'es', ogLocale: 'es_ES' },
];

export const LOCALES: readonly Locale[] = LOCALE_OPTIONS.map((option) => option.locale);
