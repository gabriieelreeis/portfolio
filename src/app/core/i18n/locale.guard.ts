import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { I18nService } from './i18n.service';
import { localeFromUrl } from './locale-path';

// The address decides the language: it is loaded before the page is shown.
export const localeGuard: CanActivateFn = async (_route, state) => {
  await inject(I18nService).use(localeFromUrl(state.url));
  return true;
};
