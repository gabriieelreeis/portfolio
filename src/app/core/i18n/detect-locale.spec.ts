import { detectLocale } from './detect-locale';

describe('detectLocale', () => {
  it('maps regional variants to the available languages', () => {
    expect(detectLocale(['pt-PT'])).toBe('pt-BR');
    expect(detectLocale(['pt-BR'])).toBe('pt-BR');
    expect(detectLocale(['en-GB'])).toBe('en');
    expect(detectLocale(['es-MX'])).toBe('es');
    expect(detectLocale(['EN'])).toBe('en');
  });

  it('uses the first language of the browser list that the site has', () => {
    expect(detectLocale(['fr', 'es', 'en'])).toBe('es');
  });

  it('defaults to Portuguese when nothing matches', () => {
    expect(detectLocale([])).toBe('pt-BR');
    expect(detectLocale(['de-DE', 'ja'])).toBe('pt-BR');
  });
});
