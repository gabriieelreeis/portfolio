import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { DEFAULT_DICTIONARY, DICTIONARY_LOADERS } from './dictionary.loaders';
import { detectLocale } from './detect-locale';
import { Content } from './content.types';
import { Dictionary, TranslationKey, TranslationParams } from './i18n.types';
import { DEFAULT_LOCALE } from './locale.constants';
import { Locale } from './locale.types';

interface LanguageState {
  locale: Locale;
  dictionary: Dictionary;
}

// The language is never stored: each visit starts from the browser language.
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly state = signal<LanguageState>({
    locale: DEFAULT_LOCALE,
    dictionary: DEFAULT_DICTIONARY,
  });
  private readonly cache = new Map<Locale, Dictionary>([[DEFAULT_LOCALE, DEFAULT_DICTIONARY]]);
  private latestRequest: Locale = DEFAULT_LOCALE;

  readonly locale = computed(() => this.state().locale);
  readonly content = computed<Content>(() => this.state().dictionary.content);

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.locale();
    });
  }

  // Runs before the first render, so the page never flashes in the wrong language.
  async init(): Promise<void> {
    await this.use(detectLocale(this.document.defaultView?.navigator.languages ?? []));
  }

  async use(locale: Locale): Promise<void> {
    this.latestRequest = locale;

    try {
      const dictionary = await this.load(locale);

      // A newer choice made while this one was loading wins.
      if (this.latestRequest === locale) {
        this.state.set({ locale, dictionary });
      }
    } catch {
      // The language file could not be fetched: keep the current language.
    }
  }

  translate(key: TranslationKey, params?: TranslationParams): string {
    const value = key
      .split('.')
      .reduce<unknown>(
        (node, part) =>
          node !== null && typeof node === 'object'
            ? (node as Record<string, unknown>)[part]
            : undefined,
        this.state().dictionary.ui,
      );

    if (typeof value !== 'string') {
      return key;
    }

    if (!params) {
      return value;
    }

    return value.replace(/\{(\w+)\}/g, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  }

  private async load(locale: Locale): Promise<Dictionary> {
    const cached = this.cache.get(locale);

    if (cached) {
      return cached;
    }

    const dictionary = await DICTIONARY_LOADERS[locale]();
    this.cache.set(locale, dictionary);

    return dictionary;
  }
}
