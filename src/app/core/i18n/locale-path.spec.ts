import { localeFromUrl, localizedPath, publicPath, stripLocale } from './locale-path';

describe('locale paths', () => {
  it('reads the language from the first segment', () => {
    expect(localeFromUrl('/')).toBe('pt-BR');
    expect(localeFromUrl('/trabalhos/mei-facil')).toBe('pt-BR');
    expect(localeFromUrl('/en')).toBe('en');
    expect(localeFromUrl('/es/trabalhos/mei-facil#x')).toBe('es');
    expect(localeFromUrl('/english')).toBe('pt-BR');
  });

  it('removes the language prefix, query and fragment', () => {
    expect(stripLocale('/en')).toBe('/');
    expect(stripLocale('/en/#contato')).toBe('/');
    expect(stripLocale('/es/trabalhos/mei-facil?a=1')).toBe('/trabalhos/mei-facil');
  });

  it('adds the prefix of the language', () => {
    expect(localizedPath('/', 'pt-BR')).toBe('/');
    expect(localizedPath('/', 'en')).toBe('/en');
    expect(localizedPath('/trabalhos/mei-facil', 'es')).toBe('/es/trabalhos/mei-facil');
  });

  it('publishes the home of each language as a folder', () => {
    expect(publicPath('/', 'pt-BR')).toBe('/');
    expect(publicPath('/', 'en')).toBe('/en/');
    expect(publicPath('/trabalhos/mei-facil', 'en')).toBe('/en/trabalhos/mei-facil');
  });
});
