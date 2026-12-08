import { Injectable } from '@angular/core';
import ptBR from '@assets/i18n/pt-BR.json';
import { TranslationKey, TranslationParams, Translations } from './i18n.types';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly locale = 'pt-BR';

  private readonly dictionary: Translations = ptBR;

  translate(key: TranslationKey, params?: TranslationParams): string {
    const value = key
      .split('.')
      .reduce<unknown>(
        (node, part) =>
          node !== null && typeof node === 'object'
            ? (node as Record<string, unknown>)[part]
            : undefined,
        this.dictionary,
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
}
