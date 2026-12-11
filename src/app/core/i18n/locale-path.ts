import { DEFAULT_LOCALE, LOCALE_OPTIONS } from './locale.constants';
import { Locale } from './locale.types';

function parse(url: string): { locale: Locale; path: string } {
  const segments = url.split(/[?#]/)[0].split('/').filter(Boolean);
  const match = LOCALE_OPTIONS.find((option) => option.segment === segments[0]);
  const rest = match ? segments.slice(1) : segments;

  return { locale: match?.locale ?? DEFAULT_LOCALE, path: `/${rest.join('/')}` };
}

export function localeFromUrl(url: string): Locale {
  return parse(url).locale;
}

// "/en/trabalhos/mei-facil?x#y" -> "/trabalhos/mei-facil"
export function stripLocale(url: string): string {
  return parse(url).path;
}

// "/trabalhos/mei-facil" in English -> "/en/trabalhos/mei-facil"
export function localizedPath(path: string, locale: Locale): string {
  const segment = LOCALE_OPTIONS.find((option) => option.locale === locale)?.segment;

  if (!segment) {
    return path;
  }

  return path === '/' ? `/${segment}` : `/${segment}${path}`;
}

// The address published for the page: the home of a language is a folder, so it ends in "/".
export function publicPath(path: string, locale: Locale): string {
  const localized = localizedPath(path, locale);

  return path === '/' && localized !== '/' ? `${localized}/` : localized;
}
