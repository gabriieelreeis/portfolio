import type ptBR from '@assets/i18n/pt-BR/ui.json';
import type { Content } from './content.types';

export type Translations = typeof ptBR;

type Leaves<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${Leaves<T[K]>}`;
}[keyof T & string];

export type TranslationKey = Leaves<Translations>;

export type TranslationParams = Readonly<Record<string, string | number>>;

export interface Dictionary {
  ui: Translations;
  content: Content;
}
