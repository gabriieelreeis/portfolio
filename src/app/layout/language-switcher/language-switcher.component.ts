import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { I18nService, LOCALE_OPTIONS, localizedPath, stripLocale } from '@core';
import { filter, map } from 'rxjs';

@Component({
  selector: 'gr-language-switcher',
  standalone: false,
  templateUrl: './language-switcher.component.html',
  styleUrl: './language-switcher.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitcherComponent {
  private readonly router = inject(Router);
  protected readonly i18n = inject(I18nService);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  // Real links to the same page in each language, so search engines can follow them.
  protected readonly links = computed(() => {
    const page = stripLocale(this.url());

    return LOCALE_OPTIONS.map((option) => ({
      ...option,
      path: localizedPath(page, option.locale),
    }));
  });
}
