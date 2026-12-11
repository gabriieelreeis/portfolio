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
    expect(service.translate('project.install.meta', { version: '1.0', size: '2 kB' })).toBe(
      'Versão 1.0 · 2 kB · Chrome 111 ou mais novo',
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
});
