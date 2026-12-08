import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  let service: I18nService;

  beforeEach(() => {
    service = TestBed.inject(I18nService);
  });

  it('starts in Portuguese', () => {
    expect(service.locale()).toBe('pt-BR');
  });

  it('translates a nested key', () => {
    expect(service.translate('nav.about')).toBe('Sobre');
  });

  it('replaces named parameters', () => {
    expect(service.translate('seo.projectTitle', { name: 'MEI Fácil' })).toBe(
      'MEI Fácil | Gabriel Reis',
    );
  });

  it('switches the UI texts, the content and the document language', async () => {
    await service.use('en');
    TestBed.tick();

    expect(service.locale()).toBe('en');
    expect(service.translate('nav.about')).toBe('About');
    expect(service.content().about.snapshotCaption).toBe('BH, Brazil');
    expect(document.documentElement.lang).toBe('en');

    await service.use('es');
    TestBed.tick();

    expect(service.translate('nav.about')).toBe('Sobre mí');
    expect(document.documentElement.lang).toBe('es');
  });

  it('applies the browser language on init and falls back to Portuguese', async () => {
    const languages = vi.spyOn(window.navigator, 'languages', 'get');

    languages.mockReturnValue(['fr-FR', 'es-AR', 'en']);
    await service.init();
    expect(service.locale()).toBe('es');

    languages.mockReturnValue(['de', 'ja']);
    await service.init();
    expect(service.locale()).toBe('pt-BR');

    languages.mockRestore();
  });
});
