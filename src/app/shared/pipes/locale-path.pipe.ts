import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService, localizedPath } from '@core';

// Turns a page path into the address of that page in the current language.
@Pipe({
  name: 'localePath',
  standalone: false,
  pure: false,
})
export class LocalePathPipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(path: string): string {
    return localizedPath(path, this.i18n.locale());
  }
}
