import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  let service: I18nService;

  beforeEach(() => {
    service = TestBed.inject(I18nService);
  });

  it('translates a nested key', () => {
    expect(service.translate('nav.about')).toBe('Sobre');
  });

  it('replaces named parameters', () => {
    expect(service.translate('seo.projectTitle', { name: 'MEI Fácil' })).toBe(
      'MEI Fácil | Gabriel Reis',
    );
  });
});
