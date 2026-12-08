import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService, TranslationKey, TranslationParams } from '@core';

@Pipe({
  name: 't',
  standalone: false,
  // Impure so the text follows the language signal read inside the translation.
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(key: TranslationKey, params?: TranslationParams): string {
    return this.i18n.translate(key, params);
  }
}
