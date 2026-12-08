import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService, LOCALE_OPTIONS, Locale } from '@core';

@Component({
  selector: 'gr-language-switcher',
  standalone: false,
  templateUrl: './language-switcher.component.html',
  styleUrl: './language-switcher.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitcherComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly options = LOCALE_OPTIONS;

  protected select(locale: Locale): void {
    void this.i18n.use(locale);
  }
}
