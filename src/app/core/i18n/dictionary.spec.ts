import { DICTIONARY_LOADERS } from './dictionary.loaders';
import { LOCALES } from './locale.constants';

// Describes the shape of a value: object keys, array lengths and the placeholders of strings.
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) {
    return [
      `${path}[${value.length}]`,
      ...value.flatMap((item, i) => shape(item, `${path}[${i}]`)),
    ];
  }

  if (value !== null && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>)
      .sort(([a], [b]) => a.localeCompare(b))
      .flatMap(([key, child]) => shape(child, path ? `${path}.${key}` : key));
  }

  const placeholders = String(value).match(/\{\w+\}/g) ?? [];

  return [`${path}:${typeof value}:${placeholders.sort().join('')}`];
}

function leaves(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap(leaves);
  }

  if (value !== null && typeof value === 'object') {
    return Object.values(value as Record<string, unknown>).flatMap(leaves);
  }

  return [String(value)];
}

describe('dictionaries', () => {
  it('have the same keys, list sizes and placeholders in every language', async () => {
    const [base, ...others] = await Promise.all(
      LOCALES.map((locale) => DICTIONARY_LOADERS[locale]()),
    );

    for (const other of others) {
      expect(shape(other.ui)).toEqual(shape(base.ui));
      expect(shape(other.content)).toEqual(shape(base.content));
    }
  });

  it('have no empty text', async () => {
    for (const locale of LOCALES) {
      const { ui, content } = await DICTIONARY_LOADERS[locale]();

      [...leaves(ui), ...leaves(content)].forEach((text) => expect(text.trim()).not.toBe(''));
    }
  });
});
